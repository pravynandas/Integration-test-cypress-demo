import {defineStep} from "cypress-cucumber-preprocessor/steps";
import POMS from '../../../support/pom/all.pom';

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