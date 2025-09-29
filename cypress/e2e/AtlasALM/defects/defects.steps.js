import { defineStep, When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

Given(`I am on the defects page`, (page) => {
  cy.visit(`/defects`);
});

When(`I click the "New Defect" button`, () => {
  cy.contains(`button`, `New Defect`).click();
});

Then(`a dialog with title {string} should be visible`, (title) => {
    cy.contains(`.max-w-2xl`, title).should(`be.visible`);
});

When(`I fill in the defect name with {string}`, (name) => {
  cy.get(`input[placeholder="e.g., UI glitch on login"]`).type(name);
});

When(`I fill in the defect description with {string}`, (description) => {
  cy.get(`textarea[placeholder="Describe the defect..."]`).type(description);
});

When(`I select the defect status {string}`, (status) => {
    cy.get(`div:has(> label:contains(Status))`).find(`button`).click();
    // cy.contains(status).click();
    cy.get(`div[role="option"]:has(> span:contains(${status}))`).click();
});

When(`I select the defect priority {string}`, (priority) => {
    cy.get(`div:has(> label:contains(Priority))`).find(`button`).click();
    // cy.contains(priority).click();
    cy.get(`div[role="option"]:has(> span:contains(${priority}))`).click();
});

When(`I select the defect severity {string}`, (severity) => {
    cy.get(`div:has(> label:contains(Severity))`).find(`button`).click();
    // cy.contains(severity).click();
    cy.get(`div[role="option"]:has(> span:contains(${severity}))`).click();
});

When(`I select the defect application {string}`, (app) => {
    cy.get(`div:has(> label:contains(Application))`).find(`button`).click();
    // cy.contains(severity).click();
    cy.get(`div[role="option"]:has(> span:contains(${app}))`).click();
});

When(`I fill in the defect assignee with {string}`, (assignee) => {
  cy.get(`input[value="--self--"]`).clear().type(assignee);
});

Then(`I should see the toast message {string}`, (message) => {
  cy.contains(message).should(`be.visible`);
});

Then(`I should see {string} in the defects list`, (defectName) => {
  cy.contains(`td`, defectName).should(`be.visible`);
});

Then(`the index {int} defect should have {string} {string}`, (row, column, value) => {
  switch (column) {
    case 'ID':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(1)`)
        .contains(value).should('be.visible');
      break;
    case 'Name':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(2)`)
        .contains(value).should('be.visible');
      break;
    case 'Status':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(3) > .inline-flex`)
        .contains(value).should('be.visible');
      break;
    case 'Priority':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(4)`)
        .contains(value).should('be.visible');
      break;
    case 'Severity':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(5)`)
        .contains(value).should('be.visible');
      break;
    case 'Assignee':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(6)`)
        .contains(value).should('be.visible');
      break;
    case 'Found At':
      cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(7)`)
        .contains(value).should('be.visible');
      break;  
    default:
      break;
  } 
});

Then(`click on the defect in index {int} and verify the title in the dialog {string}`, (row, defectName) => {
  cy.get(`table > tbody > tr:nth-child(${row}) > :nth-child(2)`).contains(defectName).click();
  cy.contains(`.max-w-2xl`, `Defect: ${row} - ${defectName}`).should(`be.visible`);
});

Then(`verify the defect detail dialog field {string} is {string}`, (field, value) => {
  cy.get(`div:has(> h3:contains(${field}))`).find(`p`)
        .should('contain', value);
  // switch (field) {
  //   case 'Description':
  //     cy.get(`div:has(> h3:contains(Description))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Status':
  //     cy.get(`div:has(> h3:contains(Status))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Priority':
  //     cy.get(`div:has(> h3:contains(Priority))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Severity':
  //     cy.get(`div:has(> h3:contains(Severity))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Assignee':
  //     cy.get(`div:has(> h3:contains(Assignee))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Application':
  //     cy.get(`div:has(> h3:contains(Application))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   case 'Attachments':
  //     cy.get(`div:has(> h3:contains(Attachments))`).find(`p`)
  //       .should('contain', value);
  //     break;
  //   default:
  //     break;
  // } 
});