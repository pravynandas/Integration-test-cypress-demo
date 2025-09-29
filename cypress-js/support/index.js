// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
// Alternatively you can use CommonJS syntax:
// require('./commands')
// import { USER_DISPLAY_NAME } from '../../src/common/utilities/constants';
// import { releaseDate } from './constants';
// import { createReleaseIfNotExists } from './releaseConst';

before(function () {
    // sessionStorage.setItem(USER_DISPLAY_NAME, 'Local User');
    // cy.log(USER_DISPLAY_NAME + ":" + sessionStorage.getItem(USER_DISPLAY_NAME));
    // createReleaseIfNotExists(releaseDate);
});
