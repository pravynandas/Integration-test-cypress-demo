/* eslint-disable no-console */
import helpers from './helpers';
import {
	merge as _merge,
	keyBy as _keyBy,
	mergeWith as _mergeWith,
	sortBy as _sortBy
} from 'lodash';
import {
	sortMethodMap,
	rankMethodAC,
	SortAscCaseInSens,
} from './constants';

/**
 * This method reads the funds fetched from snapshot requested and perform filtering
 * based on the filter conditions defined in the rules.js fixture
 * @param {Fund filtering rules object defined in rules.js} rules 
 * @param {List of funds extracted from remote snapshot query} funds 
 * @param {Rank methodology; one of three.} sortMethod 
 * @param {Risk Category requested Ex: TD, TR} reqRiskCat 
 * @param {Family code requested under this category; supply blank ('') if none} reqFamCode 
 */
export const filterFunds = (rules, funds, sortMethod, reqRiskCat, reqFamCode) => {
	// cy.log(`filterFunds = (rules, funds, ${sortMethod}, ${reqRiskCat}, ${reqFamCode})`)
	// At this point both chads and w/d have same conditions
	// and only different order; hence we are maintaining
	// only one node 'common'. If the conditions differ, create
	// a new node per method and call it here.
	const map = sortMethodMap[sortMethod];
	const filterMethod = rules.filters[map.local_filter_root];
	const filter = filterMethod[reqRiskCat];
	let keysAssorted = {};
	let fundNames = {};

	for (let key in funds) {
		let fund = funds[key];
		let rank = '';
		let match = false;
		let skip = false;

		// cy.log('key:' + key + " fund:" + fund.three_alpha_code_investment_id_usa);
		if (fund[filter.col] === filter.name) {
			//cy.log('primary condition met !!!');
			if (filter.hasOwnProperty('byFamCode')) {
				let byFamCode = filter.byFamCode;
				if (byFamCode.hasOwnProperty(reqFamCode)) {
					let famCode = byFamCode[reqFamCode];
					if (famCode.hasOwnProperty('col') && fund[famCode.col] === famCode.name) {
						//cy.log('secondary condition met !!!');
						match = true;
					} else {
						//cy.log('secondary condition NOT met !!!');
					}
				}
			} else {
				match = true;
			}
		}

		if (match) {
			//cy.log('matched all criteria:' + key);
			if (filter.hasOwnProperty('exclude')) {
				//cy.log('exclude condition found' + JSON.stringify(filter.exclude));
				for (let index in filter.exclude) {
					let condition = filter.exclude[index];
					if (fund[condition.col] === condition.name) {
						skip = true;
						break;
					}
				}
			}
			if (!skip) {
				//cy.log('considering the fund:' + key);
				//reach the orderOn key value from fund object
				const fund_name = fund.rebranded_retail_sub_account_name;
				rank = fund[filter.orderOn];

				// custom condition; applicable only to max_date
				// since production setup requires only TD to be on dates, no condition provided
				// add any specifical if condition if needed
				if (typeof rank == 'string' && rank.indexOf('9999-12-31') > -1) {
					rank = rank.replace('9999-12-31', '1999-12-31');
				}

				// custom condition; applicable only to GIFL V3
				// To order [Select Asset Allocation*] and [Select Lifestyle*] funds
				// in their natural order [Select A(1-5)] followed by [Select L(1-5)]
				if (reqRiskCat === 'GIFL_V3') {
					rank = fund_name.substr(0, 8) + rank;
				}

				// custom condition; applicable only to funds JH1 through JH5
				// Since all the 5 fund's name is same, when extracting keys we get only 1
				// To overcome this, Let's append a sequncer to the end of fund name
				// So, 'John Hancock Stable Value Guaranteed Income Fund' becomes 'John Hancock Stable Value Guaranteed Income Fund1'
				// Note: this is only effective in this function, just to sort the keys
				if (typeof rank == 'string' && rank === 'John Hancock Stable Value Guaranteed Income Fund') {
					rank = rank + key.substr(2, 1);
					//cy.log('custom ranking for JHx funds:' + rank);
				}

				keysAssorted[rank] = key;
				fundNames[rank] = fund_name;
			}
		}
	}

	let keys = Object.keys(keysAssorted);
	//default ascending order (case insensitive)
	keys.sort(SortAscCaseInSens);
	if (rules.filter_orderBy[sortMethod].byRiskCats[reqRiskCat] === 'desc') {
		keys.reverse();
	}

	// Iterate through the array of keys and access the corresponding object properties
	let reply = [];
	let i = 0;
	for (let key of keys) {
		reply[i++] = Object.assign({
			fund_id: keysAssorted[key],
			fund_name: fundNames[key],
			family_rank: i + 1
		});
	}

	return reply;
};

/**
 * This method is the entry point for rank validation.
 * Each test case has to supply following three parameters.
 * The validation happens in various stages described inside the method.
 * 
 * @param {The release date to test} releaseDate 
 * @param {One of the three methods in which ranking should happen} rankMethod 
 * @param {Test data} testSet 
 */
export const runRankTest = (releaseDate, rankMethod, testSet) => {
	// Stage 1: Fetch the full extract of funds from the release snapshot
	//          for the given release date and map them with unique FundCode
	//          in a Map called funds{}.
	cy.request(`api/snapshot/get/funds/${releaseDate}`).should((resp) => {
		let relFunds = {};
		// Load entire funds object tree into a constant
		const list = resp.body.response;
		// Loop three each fund and store in map with FundCode as key
		for (let member in list) {
			let fund = list[member];
			let key = fund.three_alpha_code_investment_id_usa;
			relFunds[key] = fund;
		}
		//cyLogJSON(Object.keys(relFunds), 'relFunds:');

		// Stage 2: Load business rules to do the fund ranking
		//          To mimic the logic built into Fund2.0.
		cy.fixture('sortorder/rules').then((rules) => {
			//Stage 3: Load test data for the requested test set
			cy.fixture('sortorder/' + testSet).then((testData) => {
				const map = sortMethodMap[rankMethod];
				const endpoint = map.sortorder_api_endpoint;
				const testOrderKey = 'test_order_number';
				const url = `api/sortorder/get/all/${releaseDate}/${endpoint}`;
				cy.log('fetch: ' + url);

				//Stage 4: Fetch remote sort orders from remove api call
				cy.request(url).should((resp) => {
					// Stage 4.1: Merge remote data into test data
					let merged = _mergeWith(resp.body, testData);
					//cyLogJSON(merged, 'merged:');
					let mergedCats = merged.response.categories;
					let mergedTDs = merged.response.td_family_codes;
					let mergedTRs = merged.response.tr_family_codes;

					//If any new categories/td fam codes/tr fam codes added in server, auto-increment in test data
					let testCatMaxCount = testData.response.categories.length;
					let testTDFamCodeMaxCount = testData.response.td_family_codes.length;
					let testTRFamCodeMaxCount = testData.response.tr_family_codes.length;
					for (let item of mergedCats) {
						if (!item.hasOwnProperty('test_order_number')) {
							item.test_order_number = ++testCatMaxCount;
						}
					}
					for (let item of mergedTDs) {
						if (!item.hasOwnProperty('test_order_number')) {
							item.test_order_number = ++testTDFamCodeMaxCount;
						}
					}

					for (let item of mergedTRs) {
						if (!item.hasOwnProperty('test_order_number')) {
							item.test_order_number = ++testTRFamCodeMaxCount;
						}
					}
					//cyLogJSON(merged, 'merged(auto-incremented):');


					// sort the codes on test order key (to calculate fund ranks)
					let testSortCats = _sortBy(mergedCats, testOrderKey);
					let testSortTds = _sortBy(merged.response.td_family_codes, testOrderKey);
					let testSortTrs = _sortBy(merged.response.tr_family_codes, testOrderKey);
					//Stage 5: Using the rules and merged dataset, perform ranking of the fetched release funds
					let orderedFundsRanks = [];
					let iNextRank = 1;
					let index = 0;
					for (let riskCat of testSortCats) {
						let orderedFunds = [];

						let famCodes = [
							Object.assign({
								code: ''
							})
						];
						if (riskCat.code === 'TD') {
							famCodes = testSortTds;
						} else if (riskCat.code === 'TR') {
							famCodes = testSortTrs;
						} else if (riskCat.code === 'GIFL_V12') {
							famCodes = [
								Object.assign({
									code: 'V12'
								})
							];
						} else if (riskCat.code === 'GIFL_V3') {
							famCodes = [
								Object.assign({
									code: 'V3'
								})
							];
						}
						for (let famCode of famCodes) {
							orderedFunds = filterFunds(rules, relFunds, rankMethod, riskCat.code, famCode.code);
							for (let orderedFund of orderedFunds) {
								orderedFund.localRank = iNextRank++;
								orderedFundsRanks[index++] = orderedFund;
							}
						}
					}
					// cyLogJSON(orderedFundsRanks, 'orderedFundsRanks:');

					// sort on test order number and prepare request csv
					const orderKey = map.sortorder_get_api_key;
					//cy.log('orderKey:' + orderKey);
					let sortCats = _sortBy(mergedCats, testOrderKey);
					// cyLogJSON(sortCats, "after sort:");
					cy.log(`categoryOrder=` + helpers.arrayKeyValuesToCsv(sortCats, 'code'));
					let csvCats = helpers.arrayKeyValuesToCsv(sortCats, orderKey);
					cy.log(`categoryOrder=${csvCats}`);

					//localhost:8080/api/sortorder/previewsave/order?releaseDate=2019-10-05&flag=preview&riskType=chads_risk&
					//categoryOrder=1,2,3,4,5,6,7,8,9,10&tdFamilyOrder=1,2,3,4,5,6,7,8,9,10,11,12,13,14,15&trFamilyOrder=1,2,3,4
					let address = 'api/sortorder/previewsave/order';
					address = address.concat(
						'?releaseDate=',
						releaseDate,
						'&flag=preview',
						'&riskType=',
						endpoint,
						'&categoryOrder=',
						csvCats
					);

					if (rankMethod !== rankMethodAC) {
						let sortTds = _sortBy(merged.response.td_family_codes, orderKey);
						cy.log(`tdFamilyOrder=` + helpers.arrayKeyValuesToCsv(sortTds, 'code'));
						let csvTds = helpers.arrayKeyValuesToCsv(sortTds, testOrderKey);
						cy.log(`tdFamilyOrder=${csvTds}`);

						let sortTrs = _sortBy(merged.response.tr_family_codes, orderKey);
						cy.log(`trFamilyOrder=` + helpers.arrayKeyValuesToCsv(sortTrs, 'code'));
						let csvTrs = helpers.arrayKeyValuesToCsv(sortTrs, testOrderKey);
						cy.log(`trFamilyOrder=${csvTrs}`);

						address = address.concat('&tdFamilyOrder=', csvTds, '&trFamilyOrder=', csvTrs);
					}
					cy.log('(c)Preview ranks request:' + address);
					// return cy chain here so we can chain off this function below
					cy.request(address).should((resp) => {
						//let arrCombined = {};
						let item = null;
						let previewFunds = resp.body.response;

						//Check 1; preview funds should be minimum 500 funds
						expect(previewFunds).to.not.undefined;
						expect(previewFunds.length).to.gt(500);

						//merge both arrays on fund_id key
						let arrCombined = _merge(
							_keyBy(orderedFundsRanks, 'fund_id'),
							_keyBy(previewFunds, 'fund_id')
						);
						//cyLogJSON(arrCombined, 'arrCombined:');

						//check for any mismatches
						let misMatchCount = 0;
						for (let fund in arrCombined) {
							let item = arrCombined[fund];
							if (item.localRank === item.new_order) {
								// cy.log(`{${item.name}: exp(${item.localRank}) = act(${item.new_order})}`);
							} else {
								misMatchCount++;
								cy.log(`----> ${fund} {${item.name}: exp(${item.localRank}) x act(${item.new_order})}`);
							}
						}

						//final check: Mismatch count should be 0.
						expect(misMatchCount).to.eq(0);
					});
				});
			});
		});
	});
};
