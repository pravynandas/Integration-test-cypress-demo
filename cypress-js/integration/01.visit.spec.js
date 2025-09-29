import {releaseDate} from '../support/constants';

describe('API: Loading Master Table Page', () => {

	it('API: check each end point', () => {

		const api = 'api/';

		cy.request(`${api}release/get/all`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response).to.be.not.null;
				expect(resp.body.response).to.not.be.empty;
			});
		cy.request(`${api}production/get/funds`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response).to.be.not.null;
				expect(resp.body.response).to.be.not.empty;
				expect(resp.body.response).to.have.length.greaterThan(517);
			});
		cy.request(`${api}audit/get/funds`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response).to.be.empty;
			});
		cy.request(`${api}archive/get/funds`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response).to.not.be.empty;
			});
		cy.request(`${api}picklist/get/all`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response).to.not.be.empty;
			});
		cy.request(`${api}snapshot/get/funds/${releaseDate}`)
			.should(resp => {
				expect(resp.body).to.not.undefined;
				expect(resp.body).to.have.property('response');
				expect(resp.body.response.length).to.gt(500);
			});
	});

	it('Should load the page and resources', () => {
	    cy.visit('/dashboard');
		//TODO: Due to a bug in configuration index.html is not by default routed; hence manually navigating
		cy.goto('master');
		cy.url().should('include', '/index.html');

		cy.goto('audit');
		cy.url().should('include', '/audit/funds');

		cy.goto('archive');
		cy.url().should('include', '/archived/funds');

		cy.goto('picklist');
		cy.url().should('include', '/picklist');

		cy.goto('releases');
		cy.url().should('include', '/releases');

		cy.goto('master'); //or cy.goto('home') or simply cy.goto();
		cy.url().should('include', '/index.html');
	});

	it.only(`Create and visit release [${releaseDate}]`, () => {
		cy.visit('/dashboard');
		//Verify following links are only available when a non-production release is selected
		// cy.gotoRelease(releaseDate);
		// cy.goto('add');
		// cy.url().should('include', '/add/fund');
		// cy.goto('sort');
		// cy.url().should('include', '/sort/order');

		//Verify following links are NOT available when production release is selected
		// cy.gotoRelease('null'); //production release
		// cy.getCy('addLink').should('not.exist');
        // cy.getCy('sortLink').should('not.exist');
        cy.get(`[name=email]`).type('nandagiri.praveen@hotmail.com')
        cy.get(`[name=password]`).type('123456');
        cy.get(`[type=submit]`).click();
	});
});