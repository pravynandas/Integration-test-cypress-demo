import {Given, When, Then, defineStep} from 'cypress-cucumber-preprocessor/steps';
import { runRankTest } from '../../support/ranksConst';
import POMS from '../../support/pom/all.pom';

let relDate;
let rankMethod;
let rankSet;

Given(`the rank method is {word}`, (rankMethodCH) => {
    rankMethod = rankMethodCH;
});

When(`the release date is {word}`, (releaseDate) => {
    relDate = releaseDate;
});

When(`the data set is {word}`, (dataset) => {
    rankSet = dataset;
});

Then(`verify the ranks calculated locally and on the portal matches`, () => {
    runRankTest(relDate, rankMethod, rankSet);
});

/**
 * supply an item to be selected from the sort order page drop-down
 * item {'None', "Chad's Order", 'Withdrawal Order', 'Asset Class Order'}
 */
defineStep(`in sort order page, user select {string} from the drop down`, (item) => {
    if (!['None', "Chad's Order", 'Withdrawal Order', 'Asset Class Order'].includes(item.trim())) throw new Error("Invalid item supplied for selection");
    cy.get(`#select-order`).click();
    cy.get('li').contains(item).click();
});

defineStep(`in sort order page, user drag-and-drop category item at position {int} to position {int}`, (from, to) => {
    cy.log(`moving item from index ${from} to index ${to}`)
        .then(()=>{
            cy.getCy('gridCategories')
                .within(()=>{
                    cy.get(`div[row-index=${from-1}] > div[col-id=name] > div > div.ag-row-drag`)
                        .trigger("mousedown", { button: 0 });
                    // eslint-disable-next-line cypress/no-unnecessary-waiting
                    //cy.wait(500);
                    
                    cy.get(`div[row-index=${to-1}] > div[col-id=name] > div > div.ag-row-drag`)
                        .trigger("mousemove");
                    // eslint-disable-next-line cypress/no-unnecessary-waiting    
                        //cy.wait(500);
                    cy.get(`div[row-index=${to-1}] > div[col-id=name] > div > div.ag-row-drag`)
                        // .trigger('mouseleave');
                        .trigger('mouseup', { force: true });
                    // eslint-disable-next-line cypress/no-unnecessary-waiting
                    //cy.wait(500);
                });
        });
});

defineStep(`in sort order page, verify the category {string} is listed at position {int}`, (label, index) => {
    cy.getCy('gridCategories')
        .within(()=>{
            cy.get(`div[row-index=${index-1}] > div[col-id=name]`).should('have.text', label);
        });
});

defineStep(`in sort order page, click {string} action button.`, (btn) => {
    cy.getCy('gridSortOrderActions').should('exist');
    POMS.COMMON.$getBtnTitled(btn).click();
  });

defineStep(`in sort order page, click {string} on the save confirmation dialog.`, (btn) => {
    cy.getCy('gridSaveConfirmationFoot').should('exist');
    POMS.COMMON.$getBtnTitled(btn).click();
    //TODO: The overlay or the save confirmation grid or coming false positive; hence explicit wait
    // eslint-disable-next-line cypress/no-unnecessary-waiting
    // cy.wait(3000);
    POMS.COMMON.$isReady();
    cy.getCy('gridSaveConfirmationHead').should('not.exist');
  });