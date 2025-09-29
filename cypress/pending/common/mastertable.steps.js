import {
    defineStep
} from "cypress-cucumber-preprocessor/steps";
import POMS from '../../support/pom/all.pom';
import {
    masterTablePageColumnCount,
    rgbGreenHeader,
    rgbNaviBlueHeader,
    rgbYellowCell,
    rgbGreenCell,
    masterTablePageRowCount
} from '../../support/constants';

// let fundFullEntries = {};
// const pageIndexByRowIndex = (rowIndex) => {
//     return parseInt(rowIndex / masterTablePageRowCount) + 1;
// };
const pageIndexByColIndex = (colIndex) => {
    return parseInt(colIndex / masterTablePageColumnCount) + 1;
};

// const loadReleaseFunds = (release) => {
//     let url = (release.toLowerCase() === 'production') ?
//         POMS.API.PRODUCTION.GET_FUNDS :
//         POMS.API.SNAPSHOT.$getfundsByDate(release);
//     cy.log(`loadReleaseFunds(${release}) => url: ${url}`);
//     cy.request(url)
//         .should(resp => {
//             let index = 0;
//             resp.body.response.map(fund => {
//                 fundFullEntries[fund.three_alpha_code_investment_id_usa] = index++;
//             });
//             cy.log(`funds fetched:` + JSON.stringify(fundFullEntries, null, 2));
//         });
// };

defineStep(`in home page, verify the page title is {string}`, (title) => {
    cy.get('#page-title').should('have.text', title);
});

defineStep(`in home page, verify the page header color is {string}`, (color) => {
    let rgb = (color.toLowerCase() === 'green') ? rgbGreenHeader : rgbNaviBlueHeader;
    cy.get('div[id=root] > div > div > header')
        .should('have.css', 'background-color').and('equal', rgb);
});

defineStep(`user select a release {string}`, (release) => {
    POMS.COMMON.$hamburgerOpen();
    POMS.COMMON.HAMBURGER.$master().click();
    POMS.COMMON.$isReady();
    POMS.INDEX.$releaseDropDown().click();
    POMS.INDEX.$dropDownItem(release).click();
    POMS.COMMON.$isReady();
});

defineStep(`verify the release {string} is selected`, (release) => {
    if (release.toLowerCase() === 'production') release = 'null';
    POMS.INDEX.$selectedRelease().should('have.value', release);
});

defineStep(`switch release to {string}`, (release) => {
    POMS.COMMON.$isReady();
    POMS.INDEX.$releaseDropDown().click();
    POMS.INDEX.$dropDownItem(release).click();
    POMS.COMMON.$isReady();
});


const assertCellBackground = async (val, alias, fund, rgb = 'none') => {
    val = (val === 'null') ? val = '' : val;
    let skipVal = (val === '*');
    let field = POMS.COMMON.$getFieldPropsFromAlias(alias);
    let colId = field['col_id'];
    cy.get(`span[data-cy=${fund}]`).first().parent().parent().parent()
        .should('have.attr', 'row-id')
        .then(async (rowId) => {
            expect(rowId).to.be.at.least(0);
            let colIndex = field['col_index'];
            expect(colIndex).to.be.at.least(0);
            let pageH = pageIndexByColIndex(colIndex);
            await POMS.INDEX.$_scrollToPageHorizontallyAsync(pageH);
            cy.get(`div[row-id=${rowId}] > div[col-id=${colId}]`)
                .then(($el)=>{
                    if (!skipVal) cy.wrap($el).first().should('have.text', val);
                    cy.wrap($el).first().should('have.css', 'background')
                        .then((color) => {
                            if (rgb === 'none') {
                                expect(color).to.not.include(rgbYellowCell);
                                expect(color).to.not.include(rgbGreenCell);
                            } else {
                                expect(color).to.include(rgb);
                            }
                        });
                });
        });
};


defineStep(`in master table, search for the term {string} in top-right search bar`, (term) => {
    //cy.get('input[type=text][placeholder=Search…]').clear().type(term);
    POMS.INDEX.$_search(term);
});

defineStep(`verify value {string} under column {string} for fund {string} is highlighted in {word}`, async (val, alias, fund, color) => {
    let rgb = (color === 'yellow') ? rgbYellowCell : rgbGreenCell;
    assertCellBackground(val, alias, fund, rgb);
});

defineStep(`verify value {string} under column {string} for fund {string} is not highlighted`, async (val, alias, fund) => {
    assertCellBackground(val, alias, fund);
});

defineStep(`user click on fund {string} hyperlink to view`, async (fund) => {
    POMS.COMMON.$isReady();
    cy.get(`span[data-cy=${fund}] > a`).click();
    POMS.COMMON.$isReady();
});