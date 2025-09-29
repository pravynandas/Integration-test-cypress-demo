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
import "cypress-localstorage-commands";
// Alternatively you can use CommonJS syntax:
// require('./commands')
// import { USER_DISPLAY_NAME } from '../../src/common/utilities/constants';
// import { releaseDate } from './constants';
// import { createReleaseIfNotExists } from './releaseConst';
// import POMS from './pom/all.pom';

// function preventFormSubmitDefault(selector) {
//     cy.get(selector).then(form$ => {
//       form$.on("submit", e => {
//         e.preventDefault();
//       });
//     });
//   }

let baseUrl = 'http://localhost:5001/api/v/1';

// before(function () {
//     // Cypress.Cookies.debug(true);

//     // sessionStorage.setItem(USER_DISPLAY_NAME, 'Local User');
//     // cy.log(USER_DISPLAY_NAME + ":" + sessionStorage.getItem(USER_DISPLAY_NAME));
//     // createReleaseIfNotExists(releaseDate);
//     // cy.visit('/logout');
//     // POMS.INDEX.$_homePage();
//     // cy.get(`[name=email]`).type('nandagiri.praveen@hotmail.com')
//     // cy.get(`[name=password]`).type('123456');
//     // cy.get(`[name=email]`).type('pravynandas@gmail.com')
//     // cy.get(`[name=password]`).type('Pravy@canada1');
//     //preventFormSubmitDefault("form");
//     // cy.get(`[type=submit]`).click();
//     // cy.wait(2000)
//     // POMS.COMMON.$isReady();
//     cy.request({
//         method: 'POST', 
//         url: baseUrl + '/auth/login', 
//         body: {
//             "email": "nandagiri.praveen@hotmail.com",
//             "password": "123456",
//             "staySignedIn": true
//         },
//         headers: {
//             'x-access-token': global.sessionToken
//         }
//     }).then((resp)=>{
//         expect(resp.status).to.eq(200);
//         cy.log(`auth: ${JSON.stringify(resp.body)}`).then(()=>{
//             console.log('auth:', resp.body);
//             global.sessionToken = resp.body.token;
            
//             cy.request({
//                 method: 'POST', 
//                 url: baseUrl + '/admin/delete/accounts', 
//                 body: { },
//                 headers: {
//                     'x-access-token': global.sessionToken
//                 }
//             }).then((resp)=>{
//                 expect(resp.status).to.eq(200);
//             })
//             cy.request({
//                 method: 'POST', 
//                 url: baseUrl + '/admin/delete/transactions', 
//                 body: { },
//                 headers: {
//                     'x-access-token': global.sessionToken
//                 }
//             }).then((resp)=>{
//                 expect(resp.status).to.eq(200);
//             })
//             cy.request({
//                 method: 'POST', 
//                 url: baseUrl + '/admin/delete/receipts', 
//                 body: { },
//                 headers: {
//                     'x-access-token': global.sessionToken
//                 }
//             }).then((resp)=>{
//                 expect(resp.status).to.eq(200);
//             })
//             // Cypress.Cookies.preserveOnce('__session')
//             cy.setCookie('__session', global.sessionToken);
//         })
//     })
    
// });

beforeEach(() => {
    cy.restoreLocalStorage();
}); 

afterEach(() => {
    cy.saveLocalStorage();
});

// To disable local storage
// cy.disableLocalStorage();
// Perform actions that would normally interact with localStorage
// Assert that appropriate error handling is in place

// To assert a local storage value
// cy.window().then((win) => {
//   expect(win.localStorage.getItem('someKey')).to.equal('expectedValue');
// });
// cy.getLocalStorage('yourItem').should('eq', 'yourValue')
