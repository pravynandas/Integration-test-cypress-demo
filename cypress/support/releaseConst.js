import POMS from './pom/all.pom';
/**
 * Check if a release is not yet created in system and then 
 * create one, if not exist.
 * @param {Release date to check and create in format 'YYYY-MM-DD'} date 
 */
export const createReleaseIfNotExists = (date) => {
    cy.log('createReleaseIfNotExists(' + date + ')');
    let requestUrl = POMS.API.RELEASE.$dateAvailability(date);
    cy.request(requestUrl)
        .should((resp) => {
            let availability = resp.body.response;
            if (availability === true || availability === 'true') {
                cy.log(`release ${date} does not exists. Creating it now...`);
                POMS.INDEX.$_homePage();
                POMS.COMMON.$hamburger().click();
                POMS.COMMON.HAMBURGER.$releases().click();
                POMS.RELEASES.ACTIONS.$createNewRel().click();
                POMS.RELEASES.CREATE.$title().type('Release Cypress');
                POMS.RELEASES.CREATE.$date().type(date);
                POMS.RELEASES.CREATE.$submit().click();
                POMS.RELEASES.CREATE.$grid().should('not.be.visible');
                POMS.COMMON.$isReady();
            } else {
                cy.log(`release ${date} exists.`);
            }
        });
};


export const releaseViewColIdMapper = {
    "Investment ID USA": "id",
    "Release Date": "releaseId",
    "Attribute": "alias",
    "Old Value": "oldValue",
    "New Value": "newValue",
    "Scheduled By": "scheduledBy",
    "Email": "email",
    "Type": "scheduleType"
};
