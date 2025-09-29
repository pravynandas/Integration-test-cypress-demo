import { rgbGreenHeader } from './constants.js';

const pageInfo = require('../fixtures/pageInfo.json');
const fixtureFund = require('../fixtures/fixtureFund.json');

export const ERROR_FIELD_REQUIRED = 'Field is required';
export const ERROR_FIELD_MIN_LENGTH = 'Field must be at least ? characters long';
export const ERROR_FIELD_MAX_LENGTH = 'Field cannot be greater than ? characters';
export const ERROR_FIELD_NO_SPACES = 'Field cannot contain any spaces';

export const multiType = (type, data_cy, data) => {
	if (type === 'string') {
		cy.get(`[data-cy=${data_cy}]>div>input`)
			.focus()
			.clear()
			.type(data, {
				delay: 0,
				force: true
			});

	} else if (type === 'date') {
		cy.get(`[data-cy=${data_cy}]>div>input`).focus().type(data);
	} else if (type === 'dropdown') {
		cy.get(`[data-cy=${data_cy}]`).first().click();
		//TODO: This is currently limiting the user to know the value of the index
		// instead use cy.get('li').contains(item).click() with can work on the value instead of index
		cy.get(`[data-value="${data}"]`).click();
	} else if (type === 'radio') {
		cy.get(`[data-cy=${data_cy}]>div`)
			.find(`input[type="radio"][value="${data}"]`).first().check();
	}
};

export const multiTypeX = (type, data_cy, data) => {
	if (type === 'string') {
		cy.get(`[data-cy=${data_cy}]>div>input`)
			.focus()
			.clear()
			.type(data, {
				delay: 0,
				force: true
			});

	} else if (type === 'date') {
		cy.get(`[data-cy=${data_cy}]>div>input`).focus().type(data);
	} else if (type === 'dropdown') {
		cy.get(`[data-cy=${data_cy}]`).first().click();
		cy.get(`[data-cyx="${data}"]`).click();
	} else if (type === 'radio') {
		cy.get(`[data-cy=${data_cy}]>div`)
			.find(`input[type="radio"][value="${data}"]`).first().check();
	} else if (type === 'checkbox') {
		/* applicable only to Competing Fund, for now */
		cy.get(`[data-cy=${data_cy}]`).first().click();
		cy.get(`#menu-competingFund > div > ul[role=listbox] > li`)
			.each(($li) => {
				cy.wrap($li).find('input').uncheck();
			});
		data.split("&").map(item=>{
			cy.get(`[data-cyx="${item}"]`).find(`input[type=checkbox]`).check();
		});
		cy.get('body').type('{esc}');
	}
};
export const multiGetFocus = (type, data_cy) => {
	if (type === 'string') {
		cy.get(`[data-cy=${data_cy}]>div>input`).focus();
	} else if (type === 'date') {
		cy.get(`[data-cy=${data_cy}]>div>input`).focus();
	} else if (type === 'dropdown') {
		cy.get(`[data-cy=${data_cy}]`).first().focus();
	} else if (type === 'radio') {
		cy.get(`[data-cy=${data_cy}]>div`).focus();
	}
};


export const assertInFieldErrorTable = (data_cy, error, callbackPageIndex) => {
	cy.getCy('btnAddFundPage6').click();
	// Next => SAVE in Page 6
	cy.getCy('btnAddFundNext').click();
	// validate the requested error message
	cy.getCy('mdlAddFundFieldErrorsBody').should('exist')
		.within(() => {
			expect(cy.getCy(data_cy).children().last()).to.have.text(error);
		});
	// click OK button
	cy.getCy('mdlAddFundFieldErrorsAction').click();
	// go back
	cy.getCy('btnAddFundPage' + callbackPageIndex).click();
};

export const verifyPageIndex = (pageIndex) => {
	// Check clicked page is highlighted visually
	let page_data_cy = pageInfo.addFund['page' + pageIndex].data_cy;
	cy.get(`[data-cy=${page_data_cy}]>span>span>svg`)
		.should('have.text', `${pageIndex}`)
        .should('have.css', 'color').and('equal', rgbGreenHeader); //green background #00a758
    cy.get(`[data-cy=${page_data_cy}]>span>span>span`)
        .should('have.css', 'font-weight').and('equal', '500'); //bold
};

export const verifyPageTitle = (pageIndex, pageTitle=null) => {
	let page_data_cy = pageInfo.addFund['page' + pageIndex].data_cy;
	let page_title = (pageTitle === null) ? pageInfo.addFund['page' + pageIndex].name : pageTitle;
	cy.get(`[data-cy=${page_data_cy}]>span>span>span`)
		.should('have.text', page_title);
};
export const assertFieldErrorDialogGone = () => {
    //cy.getCy(pageInfo.addFund.page6.data_cy).click();
	//cy.getCy('btnAddFundNext').click();
	cy.getCy('mdlAddFundFieldErrorsBody').should('not.exist');
	// fund save confirmation is shown, click Cancel
	cy.getCy('mdlAddFundActionCancel').click();
	//cy.getCy('mdlAddFundActionSubmit').click();
};

export const assertFieldErrosOnAllPagesGone = () => {
	for (let key of Object.keys(fixtureFund)) {
		// Go to the page
		cy.getCy(pageInfo.addFund[key].data_cy).click();
		// validate field errors
		let page = fixtureFund[key];
		for (let field of page) {
			let {data_cy, type} = field;
			if (type === 'dropdown' || type === 'radio') {
				cy.get(`[data-cy=${data_cy}]>p`).should('be.empty');
			} else {
				cy.get(`[data-cy=${data_cy}]>p`).should('not.exist');
			}
		}
	}
};

export const assertFieldErrorsOnThePages = (assertFieldErrors) => {
	for (let key of Object.keys(fixtureFund)) {
		// Go to the page
		cy.getCy(pageInfo.addFund[key].data_cy).click();
		// Click Next button without populating any information
		if (key in assertFieldErrors) {
			//click next to trigger error for the dependent required fields
			cy.getCy('btnAddFundNext').click();
			// expect on the same page
			verifyPageIndex(pageInfo.addFund[key].index);

			// validate field errors
			let page = fixtureFund[key];
			for (let field of page) {
				let {id, data_cy, type} = field;
				if (id in assertFieldErrors[key]) {
					cy.get(`[data-cy=${data_cy}]>p`).should('have.text', assertFieldErrors[key][id]);
				} else {
					if (type === 'dropdown' || type === 'radio') {
						cy.get(`[data-cy=${data_cy}]>p`).should('be.empty');
					} else {
						cy.get(`[data-cy=${data_cy}]>p`).should('not.exist');
					}
				}
			}
		} else {
			//click next to move to next page
			cy.getCy('btnAddFundNext').click();
			// expect to move to next page
			verifyPageIndex(pageInfo.addFund[key].index + 1);
		}
	}
};

export const assertFieldErrorsOnTheFieldErrorDialog = (assertFieldErrors) => {
	//cy.getCy(pageInfo.addFund.page6.data_cy).click();
	//cy.getCy('btnAddFundNext').click();
	cy.getCy('mdlAddFundFieldErrorsBody')
		.within(() => {
			for (let page of Object.keys(fixtureFund)) {
				for (let field of fixtureFund[page]) {
					let {id, alias = null, data_cy} = field;
					if (alias !== null) {
						if (page in assertFieldErrors &&  id in assertFieldErrors[page]) {
							cy.getCy(data_cy).children().last().should('have.text', assertFieldErrors[page][id]);
						} else {
							cy.getCy(data_cy).should('not.exist');
						}
					}
				}
			}
		});
};

// export const fieldMap = {
//     'Risk Category' : 'riskCategory',
//     'Rank'  : 'rank',
//     'Family Code': 'familyCode',
//     'Manulife House Category' : 'manulifeHouseCategory',
//     'Min Date': 'minDate',
//     'Max Date': 'maxDate',
//     'Closed to New Business': 'closedToNewBusiness',
//     'Closed to New Business Date': 'closedToNewBusinessDate'
// };

export const fGetFieldDataCyById = (fieldId) => {
    for (let page of Object.keys(fixtureFund)) {
        for (let field of fixtureFund[page]) {
            let {id, data_cy} = field;
            if (id === fieldId) {
                return data_cy;
            }
        }
    }
    return null;
};

export const fGetFieldTypeById = (fieldId) => {
    for (let page of Object.keys(fixtureFund)) {
        for (let field of fixtureFund[page]) {
            let {id, type} = field;
            if (id === fieldId) {
                return type;
            }
        }
    }
    return null;
};

// export const typePageFieldData = (pageIndex, fieldId, value) => {
// 	cy.getCy(pageInfo.addFund['page' + pageIndex].data_cy).click();
// 	for (let field of fixtureFund['page' + pageIndex]) {
// 		let {id, type, data_cy} = field;
// 		if (id === fieldId) {
// 			multiType(type, data_cy, value);
// 		}
// 	}
// };

export const validatePageHeaders = (pageIndex) => {
	//Navigation button Next/Back
	cy.getCy('btnAddFundBack').as('back');
	cy.getCy('btnAddFundNext').as('next');

	//check Back button is disabled
	cy.get('@back').should('have.text', 'Back');
	if (pageIndex === 1) {
		cy.get('@back').should('be.disabled');
	} else {
		cy.get('@back').should('be.enabled');
	}

	//check Next button is enabled; and click
	if (pageIndex === 6) {
		cy.get('@next').should('have.text', 'Save');
	} else {
		cy.get('@next').should('have.text', 'Next');
	}
	cy.get('@next').should('be.enabled');

	// Check clicked page is highlighted visually
	verifyPageIndex(pageIndex);
	verifyPageTitle(pageIndex);
};

export const assertFieldInLineError = (errType) => {
	cy.log(`const assertFieldInLineError = (errType = ${errType})`)
	.then(()=>{
		for (let key of Object.keys(fixtureFund)) {
        	cy.getCy(pageInfo.addFund[key].data_cy).click();
			
			// Click Next button without populating any information
			if (errType === 'required') {
				cy.getCy('btnAddFundNext').click();
				verifyPageIndex(pageInfo.addFund[key].index);
			}
	
			let page = fixtureFund[key];
			for (let field of page) {
				let {
					data_cy,
					type,
					sample_min = null,
					sample_max = null,
					sample_space = null,
					minLength = 0,
					maxLength = 0,
					required = false,
					noSpaces = false
				} = field;
				if (errType === 'required') {
					if (required === true) {
						cy.get(`[data-cy=${data_cy}]>p`).should('have.text', ERROR_FIELD_REQUIRED);
					} else {
						if (type === 'dropdown' || type === 'radio') {
							cy.get(`[data-cy=${data_cy}]>p`).should('be.empty');
						} else {
							cy.get(`[data-cy=${data_cy}]>p`).should('not.exist');
						}
					}
				} else if (errType === 'minLength' && minLength > 0) {
					multiType(type, data_cy, sample_min);
					cy.get(`[data-cy=${data_cy}]>p`).should('have.text', ERROR_FIELD_MIN_LENGTH.replace('?', minLength));
				} else if (errType === 'maxLength' && maxLength > 0) {			
					multiType(type, data_cy, sample_max);
					cy.get(`[data-cy=${data_cy}]>p`).should('have.text', ERROR_FIELD_MAX_LENGTH.replace('?', maxLength));
				} else if (errType === 'noSpaces' && noSpaces === true) {
					multiType(type, data_cy, sample_space);
					cy.get(`[data-cy=${data_cy}]>p`).should('have.text', ERROR_FIELD_NO_SPACES);
				}
			}
		}
	});
};

export const assertFieldErrorDialogError = (errType) => {
	//eslint-disable-next-line no-loop-func
	//cy.getCy(pageInfo.addFund.page6.data_cy).click();
	//cy.getCy('btnAddFundNext').click();
	cy.getCy('mdlAddFundFieldErrorsBody')
		//eslint-disable-next-line no-loop-func
		.within(() => {
			for (let key2 of Object.keys(fixtureFund)) {
				let page = fixtureFund[key2];
				for (let field of page) {
					let {
						alias = null,
						data_cy,
						minLength = 0,
						maxLength = 0,
						required = false,
						noSpaces = false
					} = field;
					if (alias !== null) {
						// Validare Required error in-line
						let error = null;
						if (errType === 'required' && required) error = ERROR_FIELD_REQUIRED;
						else if (errType === 'minLength' && minLength > 0) error = ERROR_FIELD_MIN_LENGTH.replace('?', minLength);
						else if (errType === 'maxLength' && maxLength > 0) error = ERROR_FIELD_MAX_LENGTH.replace('?', maxLength);
						else if (errType === 'noSpaces' && noSpaces) error = ERROR_FIELD_NO_SPACES;
						if (error !== null) {
							cy.getCy(data_cy).children().last().should('have.text', error);
						} else {
							cy.getCy(data_cy).should('not.exist');
						}
					}
				}
			}
		});
};

export const populateFieldDataForError = (errType, fixtureDataSet = 'sample') => {
    for (let key of Object.keys(fixtureFund)) {
		// Go to the page
		cy.getCy(pageInfo.addFund[key].data_cy).click();
		// type sample data
		let page = fixtureFund[key];
		for (let field of page) {
			let {
				minLength = 0,
				maxLength = 0,
				sample = null,
				sample_index = -1,
				required,
				data_cy,
                type,
                noSpaces = false
			} = field;
			if (fixtureDataSet !== 'sample') {
				if (sample_index > -1) {
					expect(field[fixtureDataSet + '_index']).not.to.undefined;
					sample_index = field[fixtureDataSet + '_index'];
				} else {
					expect(field[fixtureDataSet]).not.to.undefined;
					sample = field[fixtureDataSet];
				}
			}
			let skip = true;
			if ((errType === 'required' && required) ||
				(errType === 'minLength' && minLength > 0) ||
				(errType === 'maxLength' && maxLength > 0) ||
				(errType === 'noSpaces' && noSpaces)) {
				if (sample_index > -1) {
					multiType(type, data_cy, sample_index);
				} else {
					multiType(type, data_cy, sample);
				}
				skip = false;
            }
			if (!skip) {
				if (type === 'dropdown' || type === 'radio') {
					cy.get(`[data-cy=${data_cy}]>p`).should('be.empty');
				} else {
					cy.get(`[data-cy=${data_cy}]>p`).should('not.exist');
				}
			}
		}
	}
};

export const assertAliasDataInFixtureFund = (errType = 'default', fixtureDataSet = 'sample') => {
	//asset the data is present for each alias to be validated
	cy.log(`const assertAliasDataInFixtureFund = (errType = '${errType}', fixtureDataSet = '${fixtureDataSet}')`)
		.then(() => {
			for (let key of Object.keys(fixtureFund)) {
				let page = fixtureFund[key];
				for (let field of page) {
					let {
						haveDefault = null,
						minLength = 0,
						maxLength = 0,
						noSpaces = false,
						alias = null
					} = field;
					let data = null;
					if (field.hasOwnProperty(fixtureDataSet)) {
						data = field[fixtureDataSet];
					}
					if (alias !== null) {		
						if (errType === 'default' && haveDefault !== null) {
							expect(haveDefault).not.to.be.empty;
						} else if ((errType === 'required' && require) ||
									(errType === 'minLength' && minLength > 0) ||
									(errType === 'maxLength' && maxLength > 0) ||
									(errType === 'noSpaces' && noSpaces)) {
							assert.isNotNull(data);
						}
					}
				}
			}
		});
};

/**
 * 
 * @param {dataset to be validated against. default: sample} fixtureDataSet 
 * @param {error type to be validated. ex: default, required, etc.,} errType 
 * @param {if True positive data will be asserted, negative data if false} assertPositive 
 */
export const validateSummaryTable = (errType = 'default', assertPositive = false) => {
	//validate on the summary table
	//cy.getCy('btnAddFundPage6').click();
	for (let key of Object.keys(fixtureFund)) {
		let page = fixtureFund[key];
		for (let field of page) {
			let {
				sample = null,
				sample_min = null,
				sample_max = null,
				sample_space = null,
				require = false,
				haveDefault = null,
				minLength = 0,
				maxLength = 0,
				noSpaces = false,
				alias = null,
				data_cy
			} = field;
			if (alias !== null) {
				let skip = true;
				let data = sample;
				// by default always assertPositive
				if (errType === 'default') {
					skip = false;
					if (haveDefault !== null) {
						data = haveDefault;
					} else {
						data = '';
					}
				}
				// for others, reset data if assert positive
				if (assertPositive) {
					skip = false;
					if (errType === 'required' && require) data = '';
					else if (errType === 'minLength' && minLength > 0) data = sample_min;
					else if (errType === 'maxLength' && maxLength > 0) data = sample_max;
					else if (errType === 'noSpaces' && noSpaces) data = sample_space;
					// for any other validation type ignore validation
					else skip = true;
				}
				// do assertion
				if (!skip) {
					cy.getCy(data_cy).children().last().should('have.text', data);
				}
			}
		}
	}
};