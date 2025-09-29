import {
    defineStep
} from 'cypress-cucumber-preprocessor/steps';
import {
    picklistIdMapper,
    picklistColIdMapper,
    picklistApiMapper
} from '../../support/picklistConst';
import { picklistPageRowCount } from '../../support/constants';
import {POM_PICKLIST as POM} from '../../support/pom/picklist.pom';
import POMS from '../../support/pom/all.pom';

let fullPicklistItemEntries = {};
let currentPicklistItem;

const pageIndexByRowIndex = (rowIndex) => { return parseInt(rowIndex / picklistPageRowCount) + 1; };

const loadPicklistItems = (picklist) => {
    currentPicklistItem = picklist;
    cy.log(`loadPicklistItems(${picklist})`);
    let endpoint = picklistApiMapper[picklist];
    cy.request(POMS.API.PICKLIST.GET + endpoint)
        .should(resp => {
            fullPicklistItemEntries = resp.body.response;
            //cy.log(JSON.stringify(fullPicklistItemEntries, null, 2));
        });
};

const getIndex = (key, val) => {
    cy.log(`getIndex(${key}, ${val})`);
    let found = fullPicklistItemEntries.find(item => {
        return item[key] === val;
    });
    //expect(found).not.to.be.undefined;
    if (found === undefined) return -1;
    return fullPicklistItemEntries.indexOf(found);
};

defineStep(`user select {string} from picklist dropdown`, (item) => {
    cy.get(POM.DROPDOWN).click();
    cy.get(`[data-value=${picklistIdMapper[item]}]`).click();
    cy.get('.loader_overlay').should('not.exist');

    loadPicklistItems(item);
});

defineStep(`verify an entry {string} is {string} under the column {string}`, (name, visibility, col) => {
    let arr = ['shown', 'exist', 'visible', 'listed', 'available'];
    let assertPresence = arr.includes(visibility.trim().toLowerCase());
    expect(picklistColIdMapper.hasOwnProperty(col)).to.be.true;
    let colId = picklistColIdMapper[col];
    if (colId === 'picklistId') {
        cy.log(`riskCategory [${name}] conversion in progress..`)
            .then(()=>{
                cy.request(POMS.API.PICKLIST.GET + picklistApiMapper["Risk Category"])
                    .should(resp => {
                        let index = resp.body.response.find(item => {
                            return item.name === name;
                        }).id;
                        if (assertPresence) {
                            assert.isAtLeast( getIndex(colId, index), 0, `assert ${name}[${index}] to be found.`);
                        } else {
                            assert.equal( getIndex(colId, index), -1, `assert ${name}[${index}] not to be found.`);
                        }
                    });
            });
    } else {
        if (assertPresence) {
            assert.isAtLeast(getIndex(colId, name), 0, `assert ${name} to be found.`);
        } else {
            assert.equal(getIndex(colId, name), -1, `assert ${name} not to be found.`);
        }
    }
});

defineStep(`user click row item with value {string} under column {string} and verify row is {word}lected`, async (name, col, selection) => {
    let assertion = (selection.toLowerCase() === 'se') ? 'have.class' : 'not.have.class';
    let colId = picklistColIdMapper[col];
    let rowIndex = getIndex(colId, name);
    expect(rowIndex).to.be.gt(0);
    let page = pageIndexByRowIndex(rowIndex);
    await POM.$_scrollToPageAsync(page);
    cy.log(`Item ${name} is at the index of ${rowIndex} on page ${page}`)
        .then(async () => {
            cy.get(POM.$rowAtIndex(rowIndex) + POM.$cellAtColId(0))
                .within(() => {
                    cy.get(POM.CHECKBOX).click();
                })
                .then(() => {
                    cy.get(POM.$rowAtIndex(rowIndex))
                        .should(assertion, 'ag-row-selected');
                });
        });
});

defineStep(`verify {word} button is {word}abled`, (name, status) => {
    let assertion = (status.toLowerCase() === 'en') ? 'be.enabled' : 'be.disabled';
    cy.get(`button`).contains(name)
        .should('have.text', name).parent()
        .should(assertion);
});

defineStep(`user click on {word} button on the picklist page`, (name) => {
    cy.get(`button`).contains(name).parent().click();
});


defineStep(`type value {string} in field {string} on the {word} picklist pop-up`, (val, col, action) => {
    let colId = picklistColIdMapper[col];
    cy.get(`input#${colId}`).clear().type(val);
});

defineStep(`click on {word} button on the {word} picklist pop-up`, (name, action) => {
    let head = POM.$modelItem(currentPicklistItem, action, 'Head');
    let foot = POM.$modelItem(currentPicklistItem, action, 'Foot');
    cy.getCy(head).should('be.visible');
    cy.getCy(foot)
        .within(() => {
            cy.get(`button`).contains(name).parent().click();
        });
});

defineStep(`verify {word} model {string}`, (action, visibility) => {
    let assertion = (visibility.toLowerCase() === 'shown') ? 'be.visible' : 'not.be.visible';
    let head = POM.$modelItem(currentPicklistItem, action, 'Head');
    let foot = POM.$modelItem(currentPicklistItem, action, 'Foot');
    cy.getCy(head).should(assertion);
    cy.getCy(foot).should(assertion);
    if (assertion === 'not.be.visible') {
        cy.get('.loader_overlay').should(assertion);
        loadPicklistItems(currentPicklistItem);
    }
});

defineStep(`verify the item is associated with some funds`, (fundCSV) => {
    let grid = POM.$modelItem(currentPicklistItem, 'delete', 'Grid');
    cy.getCy(grid).should('exist');
});

defineStep(`verify the item is associated with funds {string}`, (fundCSV) => {
    let grid = POM.$modelItem(currentPicklistItem, 'delete', 'Grid');
    cy.getCy(grid)
        .should('exist')
        .within(()=>{
            let funds = fundCSV.split(",");
            // cy.get(`div[role=gridcell][col-id=threeAlphaCodeInvestmentIdUsa]`)
            //     .should('have.length', funds.length);
            for (let fund of funds) {
                cy.contains(fund.trim()).should('be.visible');
            }
        });
});

defineStep(`verify the item is not associated with funds`, (association) => {
    let grid = POM.$modelItem(currentPicklistItem, 'delete', 'Grid');
    
    // !!!!!!!!!!!!!!!!!!
    // there appears to be a delay before the grid appears; hence wait for an orbitrary 3 seconds
    // eslint-disable-next-line cypress/no-unnecessary-waiting
    //cy.wait(3000);
    // !!!!!!!!!!!!!!!!!!

    cy.getCy(grid).should('not.exist');
});
