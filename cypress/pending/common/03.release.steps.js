import {
    defineStep 
} from 'cypress-cucumber-preprocessor/steps';
import helpers from '../../support/helpers';
// import {
//     POM_RELEASES as POM
// } from '../../support/pom/releases.pom';
import POMS from '../../support/pom/all.pom';
import { releaseViewColIdMapper } from '../../support/releaseConst';
let POM = POMS.RELEASES;
let ACTIVE_GRID = 0;
let fullReleaseViewEntries = [];

//TODO: Identify no.of rows in the grid and enable pagination; for now, assuming only one page.
//const pageIndexByRowIndex = (rowIndex) => { return parseInt(rowIndex / picklistPageRowCount) + 1; };

const loadScheduledItems = (release) => {         
    cy.request(POMS.API.RELEASE.SCHEDULE.$getExisting(release))
    .should(resp=>{
        fullReleaseViewEntries = resp.body.response;
        cy.log('fullReleaseViewEntries:' + JSON.stringify(fullReleaseViewEntries));
        //[
        //    {"id":"ABV","releaseId":"2020-12-30","attribute":"fund_manager_id","alias":"Sub-Adviser/Fund Manager","oldValue":"AllianceBernstein L.P.","newValue":"AllianceBernstein L.P.","scheduledBy":"Local User","email":"test@testerson.com","scheduleType":"U","createdBy":"Local User","updatedBy":"Local User","createdAt":"2020-02-05 15:44:02.22","updatedAt":"2020-02-05 17:31:37.18"},
        //    {"id":"ABV","releaseId":"2020-12-30","attribute":"passive_options","alias":"Passive Options","oldValue":null,"newValue":"N","scheduledBy":"Local User","email":"test@testerson.com","scheduleType":"U","createdBy":"Local User","updatedBy":"Local User","createdAt":"2020-02-05 15:44:02.77","updatedAt":"2020-02-05 15:44:02.77"}
        //]
    });
};

const sanatizeDate = (dateText) => {
    return helpers.myDate(dateText, 'YYYY-MM-DD');
};

const getIndexMulti = (conditions) => {
    let filtered = fullReleaseViewEntries;
    for (let [key, val] of Object.entries(conditions)) {
        filtered = filtered.filter(item => {
            return item[key] === val;
        });
    }
    //TODO: Do not assert on this function; instead append it into the test with a valid message
    expect(filtered).not.to.be.undefined;
    expect(filtered.length).to.eq(1);
    return fullReleaseViewEntries.indexOf(filtered[0]);
};

defineStep(`check if release {string} already exists and delete if so`, (dateText) => {
    let dVal = sanatizeDate(dateText);
    let requestUrl = `api/release/date/available?release=${dVal}`;
    cy.request(requestUrl)
        .should((resp) => {
            // response=false means release exists
            if (!resp.body.response) {
                POM.ACTIONS.$deleteRelease(dVal).click();
                POM.DELETE.$grid().should('be.visible');
                POM.DELETE.$submit().click();
                POM.DELETE.$grid().should('not.be.visible');
                POMS.COMMON.$isReady();
            }
        });
});

defineStep(`in releases page, user click on the {string} button`, (button) => {
    switch (button) {
        case 'PROMOTED RELEASES':
            POM.ACTIONS.$promotedRel().click();
            ACTIVE_GRID = POM.PROMOTED.INDEX;
            break;
        case 'CREATE NEW RELEASE':
            POM.ACTIONS.$createNewRel().click();
            ACTIVE_GRID = POM.CREATE.INDEX;
            break;
        default: 
            POMS.COMMON.$getBtnTitled(button).click();
    }
});

defineStep(`user click {word} button on release {string} card`, (action, release) => {
    switch (action.toLowerCase()) {
        case 'edit':
            POM.ACTIONS.$editRelease(release).click();
            ACTIVE_GRID = POM.UPDATE.INDEX;
            break;
        case 'delete':
            POM.ACTIONS.$deleteRelease(release).click();
            ACTIVE_GRID = POM.DELETE.INDEX;
            break;
        case 'view':
            POM.ACTIONS.$viewRelease(release).click();
            POMS.COMMON.$isReady();
            loadScheduledItems(release);
            break;
        case 'approve':
        case 'unapprove':
            POM.ACTIONS.$approveRelease(release).click();
            POM.ACTIONS.$progressBar(release).should('not.exist');
            break;
        default:
            throw new Error("invalid action supplied");
    }
});

defineStep(`{string} pop-up window {word}`, (popup, condition) => {
    let assert = (condition === 'hidden') ? 'not.be.visible' : 'be.visible';
    switch (popup.toLowerCase()) {
        case 'create new release':
            POM.CREATE.$progressBar().should('not.exist');
            POM.CREATE.$grid().should(assert);
            break;
        case 'update release':
            POM.UPDATE.$progressBar().should('not.exist');
            POM.UPDATE.$grid().should(assert);
            break;
        case 'delete release':
            POM.DELETE.$progressBar().should('not.exist');
            POM.DELETE.$grid().should(assert);
            break;
        case 'promoted releases':
            if (assert === 'not.be.visible') assert = "not.exist";
            POM.PROMOTED.$grid().should(assert);
            break;
        default:
    }
});

defineStep(`{string} field should be empty`, (field) => {
    switch (field) {
        case 'Release Name':
            POM.$titleByGridIndex(ACTIVE_GRID).should('be.empty');
            break;
        default:
    }
});

defineStep(`{string} field should have value equal to {string}`, (field, valExp) => {
    switch (field) {
        case 'Release Name':
            POM.$titleByGridIndex(ACTIVE_GRID)
                .should(($el) => {
                    expect($el).to.have.value(valExp);
                });
            break;
        default:
    }
});

defineStep(`{string} field should have date equal to {string}`, (field, dateExp) => {
    // convert the expected string literal to accepted date qualifier (today, tomorrow etc.,)
    let dVal = sanatizeDate(dateExp);
    switch (field) {
        case 'Release Date':
            POM.$dateByGridIndex(ACTIVE_GRID)
                .should(($el) => {
                    expect($el).to.have.value(dVal);
                });
            break;
        default:
    }
});

defineStep(`user click the {string} pop-up button`, (button) => {
    switch (button.toLowerCase()) {
        case 'submit':
        case 'okay':
            POM.$submitByGridIndex(ACTIVE_GRID).click();
            break;
        case 'cancel':
        default:
            POM.$cancelByGridIndex(ACTIVE_GRID).click();
            ACTIVE_GRID = 0;
            break;
    }
});

defineStep(`user type {word} {string} in field {string}`, (type, str, field) => {
    // convert is supplied is a date
    if (type === 'date') {
        str = sanatizeDate(str);
    }
    switch (field) {
        case 'Release Date':
            POM.$dateByGridIndex(ACTIVE_GRID).type(str);
            break;
        case 'Release Name':
            POM.$titleByGridIndex(ACTIVE_GRID).clear().type(str);
            break;
        default:
    }
});

defineStep(`release {string} should exist`, (release) => {
    let requestUrl = `api/release/date/available?release=${release}`;
    cy.request(requestUrl)
        .should((resp) => {
            expect(resp.body.response).to.be.false;
        });
});

defineStep(`release {string} should not exist`, (release) => {
    let requestUrl = `api/release/date/available?release=${release}`;
    cy.request(requestUrl)
        .should((resp) => {
            expect(resp.body.response).to.be.true;
        });
});


defineStep(`field {string} should display error message {string}`, (field, msg) => {
    switch (field) {
        case 'Release Date':
            POM.$dateTipByGridIndex(ACTIVE_GRID)
                .should('be.visible')
                .should('have.text', msg);
            break;
        case 'Release Name':
            POM.$titleTipByGridIndex(ACTIVE_GRID)
                .should('be.visible')
                .should('have.text', msg);
            break;
        default:
    }
});

defineStep(`field {string} should not display any error message`, (field) => {
    switch (field) {
        case 'Release Date':
            POM.$dateTipByGridIndex(ACTIVE_GRID)
                .should('not.be.visible');
            break;
        case 'Release Name':
            POM.$titleTipByGridIndex(ACTIVE_GRID)
                .should('not.be.visible');
            break;
        default:
    }
});

defineStep(`verify release {string} is shown in approved state`, (release)=>{
    POM.ACTIONS.$_checkReleaseApproved(release);
});
defineStep(`verify release {string} is shown in un-approved state`, (release)=>{
    POM.ACTIONS.$_checkReleaseUnApproved(release);
});


defineStep(`in release view, user click row item with fund {string} and attribute {string} and verify row is {word}lected`, async (fund, attr, selection) => {
    let assertion = (selection.toLowerCase() === 'se') ? 'have.class' : 'not.have.class';
    let rowIndex = getIndexMulti({"id": fund, "alias": attr});
    expect(rowIndex).to.be.at.least(0); 
    /* let page = pageIndexByRowIndex(rowIndex);
    await POM.$_scrollToPageAsync(page); */
    cy.log(`Item ${fund}/${attr} is at the index of ${rowIndex}`)/* on page ${page}`)*/
        .then(async () => {
            cy.get(POM.VIEW.$rowAtIndex(rowIndex) + POM.VIEW.$cellAtColId(0))
                .within(() => {
                    cy.get(POM.VIEW.CHECKBOX).click();
                })
                .then(() => {
                    cy.get(POM.VIEW.$rowAtIndex(rowIndex))
                        .should(assertion, 'ag-row-selected');
                });
        });
});

defineStep(`in release view, verify no scheduled rows are populated`, ()=>{
    assert.equal(fullReleaseViewEntries.length, 0, 'no records should existing in the fetched repsonse');
});

defineStep(`in release view, verify only {int} no.of rows are populated`, (cnt)=>{
    assert.equal(fullReleaseViewEntries.length, cnt, `${cnt} records should existing in the fetched repsonse`);
});

defineStep(`in release view, user click row item with following values and verify reject dialog appears`, (params) => {
    // convert data table to valid url
    let initial = '';
    let values = {};
    params.rawTable.reduce( (total, item) => {
        let alias = item[0];
        let value = item[1];
        let col = releaseViewColIdMapper[alias];
        if (col === 'scheduleType') value = value.charAt(0).toUpperCase();
        return values[ col ] = value;
    }, initial);
    cy.log('values:' + JSON.stringify(values, null, 2))
        .then(()=>{
            let rowIndex = getIndexMulti(values);
            assert.isAtLeast(rowIndex, 0, 'Matching row presence in fetched records');
            /* let page = pageIndexByRowIndex(rowIndex);
            await POM.$_scrollToPageAsync(page); */
            cy.get(POM.VIEW.$rowAtIndex(rowIndex) + POM.VIEW.$cellAtColId(0))
                .within(() => {
                    cy.get(POM.VIEW.CHECKBOX).click();
                });
            cy.getCy(`modalRejectSchedule`).should('exist');
                // .then(() => {
                //     cy.get(POM.VIEW.$rowAtIndex(rowIndex))
                //         .should('have.class', 'ag-row-selected');
                // });
            
        });
    
});

defineStep(`in release view, user click on {string} button`, (button)=>{
    // let title = '';
    let title = helpers.toCamelCaseString(button);
    if ( !['go back', 'export', 'restore columns', 'cancel', 'proceed' ]
                .includes(title.toLowerCase()) ) {
        throw new Error("Invalid button title supplied");
    }
    POMS.COMMON.$getBtnTitled(title).click();
    POMS.RELEASES.VIEW.$progressBar()
        .should('not.exist')
        //Since a proceed would delete a record and api data is not refreshed; let's go back.
        .then(()=>{
            if (title === 'Proceed') {
                POMS.COMMON.$getBtnTitled('Go Back').click();
            }
        });
});


defineStep(`in releases page, verify a warning appears with message {string}`, (msg) => {
    POMS.COMMON.$modalDialog().contains(msg).should('be.visible');
});