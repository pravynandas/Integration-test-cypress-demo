import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps'

Given(`I am on the dashboard page`, (page) => {
  cy.visit(`/dashboard`);
});

Then(`Configuration dialog should be visible`, () => {
  cy.contains(`.max-w-4xl`, 'Configuration').should(`be.visible`);
});

When(`I add new application with name {string}`, (name) => {
  cy.get(`input[placeholder="New Application..."]`).type(name + "{enter}");
});