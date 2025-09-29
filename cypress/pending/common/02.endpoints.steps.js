import {Given, When, Then, defineStep} from 'cypress-cucumber-preprocessor/steps';
import POMS from '../../support/pom/all.pom';

let api = POMS.API.BASE_API;
let endpoint;
let url;
let response = null;

Given(`the controller is {string}`, (controller) => {
    controller = controller.trim();
    if(!controller.includes('api/')) {
        endpoint = api + controller;
    }
    if (!endpoint.endsWith('/')) {
        endpoint = endpoint + '/';
    }
});

When(`user visit the endpoint {string}`, (path) => {
    cy.request(`${endpoint}${path}`).as('request');
});

When(`user visit the endpoint {string} with custom parameter headers`, (path) => {
    url = `${endpoint}${path}`;
});

defineStep(`parameters being`, (params) => {
    // convert data table to valid url
    let initial = '?';
    let seperator = '&';
    let joiner = '=';
    url = url + params.rawTable.reduce( (total, item) => {
        if (total === initial) {
            return total + item[0] + joiner + item[1];
        } else {
            return total + seperator + item[0] + joiner + item[1];
        }
    }, initial);
    // send the request
    cy.request(url).as('request');
});

Then(`the response should be not null and have a response node`, () => {
    cy.get('@request')
        .should(resp => {
            expect(resp.body).to.not.undefined;
            expect(resp.body).to.have.property('response');
            expect(resp.body.response).to.be.not.null;
            response = resp.body.response;
        });
});

Then(`the response should be empty`, () => {
    expect(response).to.be.empty;
});

Then(`the response should not be empty`, () => {
    expect(response).to.not.be.empty;
});

Then(`the response should equal {string}`, (expected) => {
    expect(response.toString()).to.eq(expected);
});

Then(`the response should equal boolean {word}`, (expected) => {
    let isTrueSet = (expected.toLowerCase() === 'true');
    if (isTrueSet) {
        expect(response).to.be.true;
    } else {
        expect(response).to.be.false;
    }
});

Then(`the response should be at least {int}`, (size) => {
    expect(response.length).to.be.at.least(size);
});

Then(`the response contains {int} children`, (cnt) => {
    expect(Object.keys(response).length).to.eq(cnt);
});

Then(`the response contains at least {int} {word}`, (cnt, category) => {
    expect(response).to.have.property(category);
    expect(response[category].length).to.be.at.least(cnt);
});

Then(`the response contains {int} {word}`, (cnt, category) => {
    expect(response).to.have.property(category);
    expect(response[category].length).to.eq(cnt);
});