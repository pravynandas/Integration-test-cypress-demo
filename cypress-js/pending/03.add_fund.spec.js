import {
	releaseDate
} from '../support/constants';
import {
	validatePageHeaders,
	assertFieldInLineError,
	assertFieldErrorDialogError,
	populateFieldDataForError,
	assertFieldErrorDialogGone,
	validateSummaryTable,
	assertAliasDataInFixtureFund,
	ERROR_FIELD_REQUIRED,
	typePageFieldData,
	assertFieldErrorsOnThePages,
	assertFieldErrorsOnTheFieldErrorDialog,
	assertFieldErrosOnAllPagesGone,
} from '../support/addFundConst';
const pageInfo = require('../fixtures/pageInfo.json');
const fixtureFund = require('../fixtures/fixtureFund.json');

describe('Add Fund: Navigation', () => {

	before('Navigate to Add Fund Page', function () {
		cy.visit('/index.html');
		cy.gotoRelease(releaseDate);
		cy.goto('add');
	});

	describe('Data setup & Page validation', () => {
		it('assert required aliases and data vailable in fixture Fund', () => {
			expect(pageInfo).not.to.undefined;
			expect(pageInfo.addFund).not.to.undefined;
			expect(fixtureFund).not.to.undefined;
			//cyLogJSON(fixtureFund, 'fixtureFund:');
			//console.log('fixtureFund keys:', Object.keys(fixtureFund));
			assertAliasDataInFixtureFund('default');
			assertAliasDataInFixtureFund('required');
			assertAliasDataInFixtureFund('minLength', 'sample_min');
			assertAliasDataInFixtureFund('maxLength', 'sample_max');
			assertAliasDataInFixtureFund('noSpaces', 'sample_space');
		});

		it('Page buttons validations', () => {
			// Navigate to each page by clicking top buttons
			// then validate button highlights
			for (let index = 1; index <= 6; index++) {
				cy.getCy('btnAddFundPage' + index).as('page' + index);
				cy.get('@page' + index).click();
				validatePageHeaders(index);
			}
		});
	});

	describe('End-to-End field validations using sample data', () => {
		it('validate deafult values in summary table', () => {
			//validate only the default values are populated in the summary table
			validateSummaryTable('default');
		});

		it('validate {Required} field errors', () => {
			assertFieldInLineError('required');
			assertFieldErrorDialogError('required');
			validateSummaryTable('required', true);

		});

		it('populate data and validate {Required} field errors gone', () => {
			populateFieldDataForError('required');
			assertFieldErrorDialogGone();
			validateSummaryTable('required', false);
		});

		it('validate {Risk Category = Target Risk} field errors', () => {
			// Special case: If Risk Category = Target Risk, Rank, familyCode is required
			let assertFieldErrors = {
				"page1": {
					"rank": ERROR_FIELD_REQUIRED,
				},
				"page2": {
					"familyCode": ERROR_FIELD_REQUIRED
				}
			};
			// Trigger the error
			typePageFieldData(1, 'riskCategory', 'Target Risk');
			assertFieldErrorsOnThePages(assertFieldErrors);
			assertFieldErrorsOnTheFieldErrorDialog(assertFieldErrors);
			// Validate the errors are suppressed
			typePageFieldData(1, 'rank', '1st');
			typePageFieldData(2, 'familyCode', 'LR');
			assertFieldErrosOnAllPagesGone();
			assertFieldErrorDialogGone();
		});

		it('validate {Manulife House Category = Guranteed Accounts} field errors', () => {
			// Special case: If Manulife House Category = Guaranteed Accounts, Rank is required
			let assertFieldErrors = {
				"page1": {
					"rank": ERROR_FIELD_REQUIRED,
				}
			};
			// Trigger the error
			typePageFieldData(1, 'manulifeHouseCategory', 'Guaranteed Accounts');
			assertFieldErrorsOnThePages(assertFieldErrors);
			assertFieldErrorsOnTheFieldErrorDialog(assertFieldErrors);
			// Validate the errors are suppressed
			typePageFieldData(1, 'rank', '1st');
			assertFieldErrosOnAllPagesGone();
			assertFieldErrorDialogGone();
		});

		it('validate {Risk Category = Target Date} field errors', () => {
			// Special case: If Risk Category = Target Date, min/max date, familyCode required
			let assertFieldErrors = {
				"page2": {
					"minDate": ERROR_FIELD_REQUIRED,
					"maxDate": ERROR_FIELD_REQUIRED,
					"familyCode": ERROR_FIELD_REQUIRED,
				}
			};
			// Trigger the error
			typePageFieldData(1, 'riskCategory', 'Target Date');
			assertFieldErrorsOnThePages(assertFieldErrors);
			assertFieldErrorsOnTheFieldErrorDialog(assertFieldErrors);
			// Validate the errors are suppressed
			typePageFieldData(2, 'minDate', '2063-01-01');
			typePageFieldData(2, 'maxDate', '2067-12-31');
			typePageFieldData(2, 'familyCode', 'AM');
			assertFieldErrosOnAllPagesGone();
			assertFieldErrorDialogGone();
		});

		it('validate {Closed To New Business = Y} field errors', () => {
			// Special case: If Closed To New Business = Yes, Closed to New Business Date required
			let assertFieldErrors = {
				"page3": {
					"closedToNewBusinessDate": ERROR_FIELD_REQUIRED
				}
			};
			// Trigger the error
			typePageFieldData(3, 'closedToNewBusiness', 'Y');
			assertFieldErrorsOnThePages(assertFieldErrors);
			assertFieldErrorsOnTheFieldErrorDialog(assertFieldErrors);
			// Validate the errors are suppressed
			// closed to new business on launch
			typePageFieldData(3, 'closedToNewBusinessDate', releaseDate);
			assertFieldErrosOnAllPagesGone();
			assertFieldErrorDialogGone();
		});

		it('validate {minLength} field errors', () => {
			assertFieldInLineError('minLength');
			assertFieldErrorDialogError('minLength');
			validateSummaryTable('minLength', true);

			populateFieldDataForError('minLength');
			assertFieldErrorDialogGone();
			validateSummaryTable('minLength', false);
		});

		it('validate {maxLength} field errors', () => {
			assertFieldInLineError('maxLength');
			assertFieldErrorDialogError('maxLength');
			validateSummaryTable('maxLength', true);

			populateFieldDataForError('maxLength');
			assertFieldErrorDialogGone();
			validateSummaryTable('maxLength', false);
		});

		it('validate {noSpaces} field errors', () => {
			assertFieldInLineError('noSpaces');
			assertFieldErrorDialogError('noSpaces');
			validateSummaryTable('noSpaces', true);

			populateFieldDataForError('noSpaces');
			assertFieldErrorDialogGone();
			validateSummaryTable('noSpaces', false);
		});
	});
});