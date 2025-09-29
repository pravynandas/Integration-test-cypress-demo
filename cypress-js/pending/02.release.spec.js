import {
    myDate
} from "../support/constants";
import {
    deleteReleaseIfExists,
    loadNewReleaseElements,
    newReleaseDate,
    updateReleaseDate,
    checkReleaseMustExists,
    loadUpdateReleaseElements,
    loadDeleteReleaseElements,
    checkReleaseMustNotExists
} from "../support/releaseConst";

describe('Release Management', () => {

    it('End to End', () => {
        cy.visit('/index.html');
        cy.goto('releases');

        deleteReleaseIfExists(newReleaseDate);
        deleteReleaseIfExists(updateReleaseDate);


        loadNewReleaseElements();

        // -- verify mandatory field(s)
        cy.log(' -- verify mandatory field(s)');
        console.log(' -- verify mandatory field(s)');
        cy.get('@newRel').click();
        cy.get('@titleNew').should('be.empty');
        cy.get('@dateNew').should(($el) => {
            expect($el).to.have.value(myDate('tomorrow', 'YYYY-MM-DD'));
        });
        cy.get('@submitNew').click();
        cy.get('@titleMsg').find('p').should('have.text', 'Field is required');
        cy.get('@titleNew').type('Release 1');
        cy.get('@titleMsg').find('p').should('not.exist');

        // input invalid date
        cy.log('input invalid date');
        console.log('input invalid date');
        cy.get('@dateNew').type(myDate('today', 'YYYY-MM-DD'));
        cy.get('@dateMsg').find('p').should('have.text', 'Field must be greater than today');

        // input valid date
        cy.log('input valid date');
        cy.get('@dateNew').type(newReleaseDate);
        cy.get('@dateMsg').find('p').should('not.exist');
        cy.get('@titleNew').clear();
        cy.get('@titleNew').type('Release 1');
        cy.get('@submitNew').click();
        cy.get('@gridNew').should('not.exist');
        checkReleaseMustExists(newReleaseDate);
        cy.gotoRelease(newReleaseDate);
        cy.goto('releases');

        // -- check duplicate release data error
        cy.log(' -- check duplicate release data error');
        //click Create new release button
        cy.log('click Create new release button');
        cy.get('@newRel').click();
        cy.get('@titleNew').type('Release 1');
        cy.get('@titleMsg').find('p').should('have.text', 'Release title already exists');
        cy.get('@dateNew').type(newReleaseDate);
        cy.get('@dateMsg').find('p').should('have.text', 'Release date already exists');

        //submission should not go through
        cy.log('submission should not go through');
        cy.get('@submitNew').click();
        cy.get('@gridNew').should('exist');
        cy.get('@cancelNew').click();


        loadUpdateReleaseElements(newReleaseDate);

        //update release name & date
        cy.log('update release name & date');
        cy.get('@updateRel').click();
        cy.get('@cancelUpdate').click();
        cy.get('@updateRel').click();
        cy.get('@titleUpdate').type('2');
        cy.get('@dateUpdate').type(updateReleaseDate);
        cy.get('@submitUpdate').click();
        cy.get('@gridUpdate').should('not.exist');
        checkReleaseMustExists(updateReleaseDate);
        cy.gotoRelease(updateReleaseDate); //TODO: Due to a defect the updated date is 1 day less than supplied
        cy.goto('releases');


        loadDeleteReleaseElements(updateReleaseDate); //TODO: Due to a defect the updated date is 1 day less than supplied

        //delete a release (not having any changes)
        cy.log('delete a release (not having any changes)');
        cy.get('@deleteRel').click();
        cy.get('@cancelDelete').click();
        cy.get('@deleteRel').click();
        cy.get('@submitDelete').click();
        cy.get('@gridDelete').should('not.exist');
        checkReleaseMustNotExists(updateReleaseDate);
    });
});