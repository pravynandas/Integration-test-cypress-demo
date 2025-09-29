import {
	releaseDate,
	rankMethodAC,
	rankMethodCH,
	rankMethodWD,
} from '../support/constants';
import { runRankTest } from '../support/ranksConst';

/**
 * Test scenarios
 */
describe('API: Loading Sort Order Queries', () => {

	it('Test snapshot get funds endpoint', () => {
		cy.request(`api/snapshot/get/funds/${releaseDate}`)
			.should(resp => {
				const response = resp.body.response;
				expect(response).to.not.undefined;
				expect(Object.keys(response).length).to.gt(500);
			});
	});

	it('Sort Order entries query', () => {
		cy.request(`${'api/'}sortorder/get/all/${releaseDate}/chads_risk`)
			.should(resp => {
				const response = resp.body.response;
				expect(response).to.not.undefined;
				expect(Object.keys(response).length).to.eq(3);
				expect(response.categories.length).to.gt(5);
				expect(response.td_family_codes.length).to.gt(5);
				expect(response.tr_family_codes.length).to.eq(4);
			});

		cy.request(`${'api/'}sortorder/get/all/${releaseDate}/withdrawal_order_number`)
			.should(resp => {
				const response = resp.body.response;
				expect(response).to.not.undefined;
				expect(Object.keys(response).length).to.eq(3);
				expect(response.categories.length).to.gt(5);
				expect(response.td_family_codes.length).to.gt(5);
				expect(response.tr_family_codes.length).to.eq(4);
			});

		cy.request(`${'api/'}sortorder/get/all/${releaseDate}/asset_class_order`)
			.should(resp => {
				const response = resp.body.response;
				expect(response).to.not.undefined;
				expect(Object.keys(response).length).to.eq(1);
				expect(response.categories.length).to.eq(30);
			});
	});

	it('Sort Order Preivew', () => {
		// cy.request('url').should(resp => {
		//     cy.log(resp.body);
		//     expect(resp.body).to.have.length(500);
		//     expect(resp).to.have.property('headers');
		//     expect(resp).to.have.property('duration');
		// })

		//localhost:8080/api/sortorder/previewsave/order?releaseDate=2019-10-05
		//&flag=preview&riskType=chads_risk&categoryOrder=1,2,3,4,5,6,7,8,9,10
		//&tdFamilyOrder=1,2,3,4,5,6,7,8,9,10,11,12,13,14,15&trFamilyOrder=1,2,3,4
		const api = 'api/';
		const endpoint = 'sortorder/previewsave/order';
		const pReleaseDate = releaseDate;
		const pFlag = 'preview';
		const pCategoryOrder = '1,2,3,4,5,6,7,8,9,10';
		const pTdFamilyOrder = '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15';
		const pTrFamilyOrder = '1,2,3,4';
		const url_chad = `${api}${endpoint}?` +
			`releaseDate=${pReleaseDate}&` +
			`flag=${pFlag}&` +
			`riskType=chads_risk&` +
			`categoryOrder=${pCategoryOrder}&` +
			`tdFamilyOrder=${pTdFamilyOrder}&` +
			`trFamilyOrder=${pTrFamilyOrder}`;
		cy.request(url_chad)
			.should(resp => {
				expect(resp.body.response).to.not.undefined;
				expect(resp.body.response.length).to.gt(500);
			});

		const url_wd = `${api}${endpoint}?` +
			`releaseDate=${pReleaseDate}&` +
			`flag=${pFlag}&` +
			`riskType=withdrawal_order&` +
			`categoryOrder=${pCategoryOrder}&` +
			`tdFamilyOrder=${pTdFamilyOrder}&` +
			`trFamilyOrder=${pTrFamilyOrder}`;

		cy.request(url_wd)
			.should(resp => {
				expect(resp.body.response).to.not.undefined;
				expect(resp.body.response.length).to.gt(500);
			});

	});

});
describe('Validation of various fund ranking methods: positive', () => {
	it("Preview Chad's order (data: test_chads_pos)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodCH;
		const rankSet = 'test_chads_pos';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview withdrawal's order (data: test_wds_pos)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodWD;
		const rankSet = 'test_wds_pos';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview Asset Class's order (data: test_acs_pos)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodAC;
		const rankSet = 'test_acs_pos';
		runRankTest(relDate, rankMethod, rankSet);
	});
});

describe('Validation of various fund ranking methods: test_chads_neg_top_swap', () => {
	it("Preview Chad's order (data: test_chads_neg_top_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodCH;
		const rankSet = 'test_chads_neg_top_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview withdrawal's order (data: test_wds_neg_top_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodWD;
		const rankSet = 'test_wds_neg_top_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview Asset Class's order (data: test_acs_neg_top_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodAC;
		const rankSet = 'test_acs_neg_top_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});
});

describe('Validation of various fund ranking methods: test_chads_neg_full_swap', () => {
	it("Preview Chad's order (data: test_chads_neg_full_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodCH;
		const rankSet = 'test_chads_neg_top_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview withdrawal's order (data: test_wds_neg_full_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodWD;
		const rankSet = 'test_wds_neg_full_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});

	it("Preview Asset Class's order (data: test_acs_neg_full_swap)", () => {
		const relDate = releaseDate;
		const rankMethod = rankMethodAC;
		const rankSet = 'test_acs_neg_full_swap';
		runRankTest(relDate, rankMethod, rankSet);
	});
});