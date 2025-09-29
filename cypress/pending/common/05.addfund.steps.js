import {cloneDeep as _cloneDeep} from 'lodash';
import {
	assertFieldInLineError,
	assertFieldErrorDialogError,
	populateFieldDataForError,
	validateSummaryTable,
	assertAliasDataInFixtureFund,
    verifyPageIndex,
    verifyPageTitle,
    fGetFieldTypeById,
    fGetFieldDataCyById,
    multiType,
    assertFieldErrorsOnTheFieldErrorDialog,
    multiTypeX,
} from '../../support/add_fund_const';
import { defineStep } from 'cypress-cucumber-preprocessor/steps';
import { attrAliasToIDMap } from '../../support/constants';
import POMS from '../../support/pom/all.pom';
const pageInfo = require('../../fixtures/pageInfo.json');
const fixtureFund = require('../../fixtures/fixtureFund.json');

let activePageIndex=1;
let verified = {};
let assertFieldErrorsReset = {
    "page1" : {},"page2" : {},"page3" : {},"page4" : {},"page5" : {}
};
let assertFieldErrors = _cloneDeep(assertFieldErrorsReset);


defineStep(`the fixture file pageInfo.json is loaded`, () => {
    expect(pageInfo).not.to.undefined;
    expect(pageInfo.addFund).not.to.undefined;
});

defineStep(`the fixture file fixtureFund.json is loaded`, () => {
    expect(fixtureFund).not.to.undefined;
    assertAliasDataInFixtureFund('default');
    assertAliasDataInFixtureFund('required');
    assertAliasDataInFixtureFund('minLength', 'sample_min');
    assertAliasDataInFixtureFund('maxLength', 'sample_max');
    assertAliasDataInFixtureFund('noSpaces', 'sample_space');
});

defineStep(`the page {int} is selected`, (index) => {
    activePageIndex = index;
    cy.getCy('btnAddFundPage' + index).as('page' + index);
    cy.get('@page' + index).click();
});

defineStep(`verify page {int} is active`, (index)=>{
    verifyPageIndex(index);
    // Since the expectation is passed above; we may update index
    activePageIndex = index;
});

defineStep(`the page {int} is active, have title {string} and visually different than others`, (index, title) => {
    verifyPageIndex(index);
    verifyPageTitle(index, title);
    // Since the expectation is passed above; we may update index
    activePageIndex = index;
});

defineStep(`the {word} button contains {string} and is {word}abled`, (action, label, status) => {
    let dataCy = (action.toLowerCase() === 'back') ? 'btnAddFundBack' : 'btnAddFundNext';
    let assertion = (status.toLowerCase() === 'en') ? 'be.enabled' : 'be.disabled';
    cy.getCy(dataCy)
        .should('have.text', label)
        .should(assertion);
});

defineStep(`in add fund page, user click {word} button`, (action)=>{
    let dataCy = (action.toLowerCase() === 'back') ? 'btnAddFundBack' : 'btnAddFundNext';
    cy.getCy(dataCy).click();
});

defineStep(`user did not input any data`, ()=>{
    //dummy implementation for different steps
});

/**
 * {required, minLength, maxLength, noSpaces} type
 */
defineStep(`verify from pages 1 to 5 that dateset {word} related errors populated`, (type)=>{
    assertFieldInLineError(type);
});
defineStep(`user populate data from pages 1 to 5 to supress dateset {word} related errors and verify no errors populated`, (type)=>{
    populateFieldDataForError(type);
});

/**
 * {required, minLength, maxLength, noSpaces} type
 */
defineStep(`verify dateset {word} related values populated in summary table`, (type)=>{
    validateSummaryTable(type, true);
});

/**
 * {default, required, minLength, maxLength, noSpaces} type
 */
defineStep(`verify default values for the dataset {word} are populated in summary table`, (type)=>{
    validateSummaryTable(type, false);
});

/**
 * {required, minLength, maxLength, noSpaces} type
 */
defineStep(`verify a dialog present with dateset {word} related errors`, (type)=>{
    cy.getCy('mdlAddFundFieldErrorsBody').should('exist');
    assertFieldErrorDialogError(type);
});

defineStep(`click Ok to close the error dialog`, ()=>{
    cy.getCy('mdlAddFundFieldErrorsBody').should('exist');
    //Click OK on the FieldError pop-up
	cy.getCy('mdlAddFundFieldErrorsAction').click();
});

defineStep(`user type {string} in field {string}`, (value, field) => {
    let fieldId = attrAliasToIDMap[field];
    let type = fGetFieldTypeById(fieldId);
    let data_cy = fGetFieldDataCyById(fieldId);
    multiTypeX(type, data_cy, value);
});

defineStep(`verify {string} error message is displayed for following fields`, (warning, fields=[])=>{
    // validate field errors
    //console.log('fields:,', fields.rawTable);
    for (let field of fields.rawTable) {
        let fieldId = attrAliasToIDMap[field];
        let data_cy = fGetFieldDataCyById(fieldId);
        cy.get(`[data-cy=${data_cy}]>p`)
            .should('have.text', warning);
        verified[fieldId] = true;
        assertFieldErrors[`page${activePageIndex}`][fieldId] = warning;
    }
});

defineStep(`verify no error message is displayed for any other field on the page`, ()=>{
    //console.log('already verified list:', verified);
    let page = fixtureFund[`page${activePageIndex}`];
    for (let field of page) {
        let {id, data_cy, type} = field;
        if (!(id in verified)) {
            //console.log('validating field:', id);
            if (type === 'dropdown' || type === 'radio') {
                cy.get(`[data-cy=${data_cy}]>p`).should('be.empty');
            } else {
                cy.get(`[data-cy=${data_cy}]>p`).should('not.exist');
            }
        }
    }
    //reset the verfied list for next use of this step
    verified = {};
});

defineStep(`verify above errors pop-up preventing user from saving the fund`, () => {
    let fieldErrors = _cloneDeep(assertFieldErrors);
    assertFieldErrors = _cloneDeep(assertFieldErrorsReset);
    console.log('assertFieldErrors', fieldErrors);
    cy.getCy('mdlAddFundFieldErrorsBody').should('exist');
    assertFieldErrorsOnTheFieldErrorDialog(fieldErrors);
});

defineStep(`no error pop-up is present and user receive fund save confirmation dialog`, () => {
	cy.getCy('mdlAddFundFieldErrorsBody').should('not.be.visible');
    cy.getCy('mdlAddFundActionCancel').should('visible');
});

defineStep(`user chose {word} button on the fund save confirmation dialog`, (action)=>{
    let dataCy = (action === 'cancel') ? 'mdlAddFundActionCancel' : 'mdlAddFundActionSubmit';
    cy.getCy(dataCy).click();
    POMS.COMMON.$isReady();
});

