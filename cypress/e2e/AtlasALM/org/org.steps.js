import { defineStep, Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

Given('I am on the organization setup page', () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
  })
  cy.visit('/org');
});

When(`I fill in the organization name with {string}`, (name) => {
  cy.get('input[placeholder*=Acme]').type(name);
});

When(`I click the {string} button`, (buttonText) => {
  cy.contains('button', buttonText).click();
});

Then(`I should see the toast message {string}`, (message) => {
  cy.contains(message).should('be.visible');
});

Then(`I should be on the {string} page`, (path) => {
  cy.url().should('include', path);
});

Then(`the current organization should be {string}`, (orgName) => {
    cy.contains('button', orgName).should('be.visible');
});
