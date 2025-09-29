import {
    defineStep
} from 'cypress-cucumber-preprocessor/steps';
import POMS from '../../support/pom/all.pom';
//import { attrAliasToIDMap } from '../../support/constants';
//import { fGetFieldTypeById, fGetFieldDataCyById, multiTypeX } from '../../support/add_fund_const';

defineStep(`in edit fund page, verify the button {string} is not available`, (button)=>{
    POMS.COMMON.$getBtnTitled(button).should('not.exist');
});

//Are you sure you want to edit:
defineStep(`click {word} on the edit fund confirmaiton dialog`, (action) => {
    if (!['confirm', 'cancel'].includes(action.toLowerCase())) {
        throw new Error("Invalid action button supplied for Edit Fund confirmation dialog. Valid buttons are Confirm & Cancel.");
    }
    POMS.COMMON.$isReady();
    POMS.COMMON.$getBtnTitled(action).click();
    POMS.COMMON.$isReady();
});


//TODO: merged with addFund. Delete below individual methods.
// defineStep(`in edit fund page, type {string} in {string} textbox`, (val, alias) => {
//     let dataCy = POMS.COMMON.$getDataCyFromAlias(alias);
//     cy.getCy(dataCy)
//         .within(() => {
//             cy.get(`input`).clear().type(val);
//         });
// });

// defineStep(`in edit fund page, select {string} from {string} drop down`, (item, alias) => {
//     let dataCy = POMS.COMMON.$getDataCyFromAlias(alias);
//     cy.getCy(dataCy).click();
//     cy.get('li').contains(item).click();
// });

// defineStep(`in edit fund page, select {string} from {string} radio button`, (value, alias) => {
//     let dataCy = POMS.COMMON.$getDataCyFromAlias(alias);
//     let option = value.trim().toLowerCase();
//     if (!['yes', 'y', 'no', 'n', 'other', 'o'].includes(option)) {
//         throw new Error("Invalid item supplied for a radio button");
//     }
//     let v = option.charAt(0).toUpperCase();
//     cy.getCy(dataCy)
//         .within(() => {
//             cy.get(`input[type=radio][value=${v}]`).click();
//         });
// });



//Are you sure you wish to save changes?
defineStep(`click {string} on the fund save confirmaiton dialog`, (action) => {
    if (!['yes', 'cancel', 'i understand'].includes(action.toLowerCase())) {
        throw new Error("Invalid action button supplied for Fund Save confirmation dialog. Valid buttons are Yes & Cancel.");
    }
    POMS.COMMON.$isReady();
    POMS.COMMON.$getBtnTitled(action).click();
    POMS.COMMON.$isReady();
});