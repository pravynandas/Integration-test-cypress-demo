export const newReleaseDate = '2020-12-25';
export const updateReleaseDate = '2020-12-23';

// -- load all elements to help create new release
export const loadNewReleaseElements = () => {
    //capture 'Create New Release' button
    cy.goto('releases');
    cy.getCy('btnAddNewRelease').as('newRel');

    //capture all elements of create new release model
    cy.get('@newRel').click();
    cy.getCy('mdlCreateNewReleaseGrid').as('gridNew');
    cy.get('@gridNew').find('input[name=title]').first().as('titleNew');
    cy.get('[data-cy=mdlCreateNewReleaseGrid]>div>div').eq(0).as('titleMsg');
    cy.get('@gridNew').find('input[name=dateOfRelease]').first().as('dateNew');
    cy.get('[data-cy=mdlCreateNewReleaseGrid]>div>div').eq(1).as('dateMsg');
    cy.get('[data-cy=mdlCreateNewReleaseGrid]>div>span').as('gridMsg');
    cy.getCy('mdlCreateNewReleaseActionCancel').as('cancelNew');
    cy.getCy('mdlCreateNewReleaseActionSubmit').as('submitNew');
    cy.get('@cancelNew').click();
};

// -- load all elements to help update a given release
export const loadUpdateReleaseElements = (date, customTimeout = 4000) => {
    //capture selected release's primary buttons
    cy.goto('releases');
    cy.getCy('Release_' + date, customTimeout).as('releaseUpdate');
    cy.get('@releaseUpdate').find('div>button[aria-label="edit Release"]').as('updateRel');

    //capture all elements of update release model
    cy.get('@updateRel').click();
    cy.getCy('mdlUpdateReleaseGrid').as('gridUpdate');
    cy.get('@gridUpdate').find('input[name=title]').first().as('titleUpdate');
    cy.get('@gridUpdate').find('input[name=dateOfRelease]').first().as('dateUpdate');
    cy.getCy('mdlUpdateReleaseActionCancel').as('cancelUpdate');
    cy.getCy('mdlUpdateReleaseActionUpdate').as('submitUpdate');
    cy.get('@cancelUpdate').click();
};

// -- load all elements to help delete a given release    
export const loadDeleteReleaseElements = (date, customTimeout = 4000) => {
    //capture selected release's primary buttons
    cy.goto('releases');
    cy.getCy('Release_' + date, customTimeout).as('releaseDelete');
    cy.get('@releaseDelete').find('div>button[aria-label="delete Release"]').as('deleteRel');

    //capture all elements of update release model
    cy.get('@deleteRel').click();
    cy.getCy('mdlDeleteReleaseGrid').as('gridDelete');
    cy.getCy('mdlDeleteReleaseActionCancel').as('cancelDelete');
    cy.getCy('mdlDeleteReleaseActionDelete').as('submitDelete');
    cy.get('@cancelDelete').click();
};

export const checkReleaseMustNotExists = (date) => {
    cy.log('checkReleaseMustNotExists(' + date + ')');
    let requestUrl = `api/release/date/available?release=${date}`;
    cy.request(requestUrl)
        .should((resp) => {
            expect(resp.body.response).to.be.true;
        });
};

export const checkReleaseMustExists = (date) => {
    cy.log('checkReleaseMustExists(' + date + ')');
    let requestUrl = `api/release/date/available?release=${date}`;
    cy.request(requestUrl)
        .should((resp) => {
            expect(resp.body.response).to.be.false;
        });
};

export const deleteReleaseIfExists = (date) => {
    cy.log('deleteReleaseIfExists(' + date + ')');
    let requestUrl = `api/release/date/available?release=${date}`;
    cy.request(requestUrl)
        .should((resp) => {
            let availability = resp.body.response;
            if (availability === false || availability === 'false') {
                loadDeleteReleaseElements(date, 1000);
                cy.get('@deleteRel').click();
                cy.log('Deleting release:' + date);
                cy.get('@submitDelete').click();
                cy.get('@gridDelete').should('not.be.visible');
                checkReleaseMustNotExists(date);
            }
        });
};

export const createReleaseIfNotExists = (date) => {
    cy.log('createReleaseIfNotExists(' + date + ')');
    let requestUrl = `api/release/date/available?release=${date}`;
    cy.request(requestUrl)
        .should((resp) => {
            let availability = resp.body.response;
            if (availability === true || availability === 'true') {
                cy.log(`release ${date} does not exists. Creating it now...`);
                cy.visit('/index.html');
                cy.goto('releases');
                cy.getCy('btnAddNewRelease').click();
                cy.getCy('mdlCreateNewReleaseGrid').as('gridNew');
                cy.get('@gridNew').find('input[name=title]').first().type('Release Cypress');
                cy.get('@gridNew').find('input[name=dateOfRelease]').first().type(date);
                cy.getCy('mdlCreateNewReleaseActionSubmit').click();
                cy.get('@gridNew').should('not.be.visible');
            } else {
                cy.log(`release ${date} exists.`);
            }
        });
};
