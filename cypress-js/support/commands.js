// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This is will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })
//
//
//
//
// 
// -- Overwrite log command to use task instead
Cypress.Commands.overwrite('log', (subject, message) => cy.task('log', message));

// -- command to get data-cy element
Cypress.Commands.add("getCy", (selector, customTimeout = 8000) => {
    return cy.get(`[data-cy=${selector}]`, {
        timeout: customTimeout
    });
});

Cypress.Commands.add("goto", (page) => {
    cy.getCy('menuButton').click();
    switch (page) {
        case 'audit':
            cy.getCy('auditLink').click();
            break;
        case 'archive':
            cy.getCy('archiveLink').click();
            break;
        case 'picklist':
            cy.getCy('picklistLink').click();
            break;
        case 'releases':
            cy.getCy('releaseLink').click();
            break;
        case 'add':
            cy.getCy('addLink').click();
            break;
        case 'sort':
            cy.getCy('sortLink').click();
            break;
        case 'footnote':
            cy.getCy('footnoteLink').click();
            break;
        case 'datavalidation':
            cy.getCy('datavalidationLink').click();
            break;
        case 'home':
        case 'master':
        default:
            cy.getCy('masterLink').click();
            break;
    }
});

Cypress.Commands.add("gotoRelease", (releaseDate) => {
    cy.goto('master');
    cy.getCy('ddFundSelectRelease').click();
    cy.get(`[datevalue=${releaseDate}]`).click();
});

Cypress.Commands.add('login', (overrides = {}) => {
    Cypress.log({
        name: 'loginViaAuth2',
    });

    const options = {
        method: 'POST',
        url: Cypress.env('auth_url'),
        body: {
            grant_type: 'authorization_code',
            scope: 'openid',
            identity_provider: 'manulife-adfs-dev',
            client_id: Cypress.env('auth_client_id'),
            client_secret: Cypress.env('auth_client_secret'),
        },
    };
    cy.request(options);
});