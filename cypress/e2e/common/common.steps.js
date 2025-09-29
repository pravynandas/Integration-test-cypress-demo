import {defineStep} from "cypress-cucumber-preprocessor/steps";
import POMS from '../../support/pom/all.pom';

defineStep(`user login`, ()=>{
    cy.setCookie('__session', global.sessionToken);
})

defineStep(`user wait {int} milli seconds`, (millis)=>{
    cy.wait(millis);
})

defineStep(`user visit {word} page`, (page) => {
  //POMS.INDEX.$_homePage();
  cy.visit('/' + page, 500000);
//   cy.route('GET', '/' + page, {info: {}, results: {}}).as('myAlias');
//   cy.wait('@myAlias');
});

defineStep(`user select {word} account card`, (code)=>{
    POMS.INDEX.$selectAccountCard(code);
    // cy.wait(5000);
    POMS.COMMON.$isReady();
});

defineStep(`user select {word} account card for edit`, (code)=>{
    POMS.INDEX.$editAccountCard(code);
    //cy.wait(5000);
    POMS.COMMON.$isReady();
});

defineStep(`user switch to account {word}`, (code)=>{
   POMS.COMMON.$accountDropDown().click();
   POMS.COMMON.$dropDownItem(code).click();
});


defineStep(`user click action {word}`, (action)=>{
    switch (action) {
        case 'debit':
            cy.getCy('btnTranDebit').click();
            break;
        case 'credit':
            cy.getCy('btnTranCredit').click();
            break;
        case 'update':
            cy.getCy('btnTranUpdate').click();
            break;
        case 'clone':
            cy.getCy('btnTranClone').click();
            break;
        case 'update_order':
            cy.getCy('btnTranUpdateOrder').click();
            break;
        case 'filter':
            cy.getCy('btnTranFilterCrDr').click();
            break;
        case 'unlock':
            cy.getCy('btnTranUnlock').click();
            break;
        
        default:
            break;
    }
});

defineStep(`user click button with label {string}`, (label)=>{
    POMS.COMMON.$isReady();
    POMS.COMMON.$getBtnTitled(label).click();
});

defineStep(`button with label {string} do not exists`, (label)=>{
    POMS.COMMON.$getBtnTitled(label).should('not.exist');
});

defineStep(`button with label {string} is invisible`, (label)=>{
    POMS.COMMON.$getBtnTitled(label).should('not.be.visible');
});

defineStep(`button with label {string} is diabled`, (label)=>{
    POMS.COMMON.$getBtnTitled(label).parent().should('be.disabled');
});

defineStep(`button with label {string} is enabled`, (label)=>{
    POMS.COMMON.$getBtnTitled(label).parent().should('be.enabled');
});

defineStep(`user email is {word}`, (email)=>{
    cy.get(`.card-description`).contains(email);
    cy.get(`input[type=email][placeholder=Email]`).invoke('val').then(text => {
        cy.assert(email === text, 'input text matches');
    });
});

defineStep(`click on action button with name {string}`, (name)=>{
  POMS.COMMON.$isReady();
  POMS.COMMON.$getBtnTitled(name).click();
  POMS.COMMON.$isReady();
});

// defineStep(`user go to the {word} page`, (page) => {
//   POMS.COMMON.$hamburgerOpen();
//   POMS.COMMON.HAMBURGER.$linkByPage(page).click();
//   POMS.COMMON.$isReady();
// });

// defineStep(`user click {string} from left-menu panel`, (page) => {
//   // wait until the page-loader (if any) is gone away
//   POMS.COMMON.$hamburgerOpen();
//   POMS.COMMON.HAMBURGER.$linkByPage(page).click();
//   POMS.COMMON.$isReady();
// });

defineStep(`the url should include {string}`, (expected) =>  {
  cy.url().should('include', expected);
});

defineStep(`take a screenshot with name {word}`,(name)=>{
  // eslint-disable-next-line cypress/assertion-before-screenshot
  //cy.screenshot(name);
});

defineStep(`wait arbitrarily for about {int} milli-secnods`, (time)=>{
  cy.wait(time);
});


defineStep(`I click the {string} button`, (buttonText) => {
  cy.contains(`button`, buttonText).click();
});
