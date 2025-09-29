// import { masterTablePageRowCount } from '../constants';
// import { closeSync } from 'fs-extra';

const _SCROLL_BAR = 'div[ref=eBodyViewport]';
const _SCROLL_BAR_HEIGHT = 625.796875; //at viewport 1080x940.
const _SCROLL_BAR_HORIZONTAL = 'div[ref=eBodyHorizontalScrollViewport]';
const _SCROLL_BAR_HORIZONTAL_WIDTH = 1017.796875; //at viewport 1080x940; including 300px adjsuted to locked-column.
/**
 * Primary Page-Object-Model for dashboard
 */
export const POM_INDEX = {
    /**
     * Visit defined home page
     */
    $_homePage: () => {
        cy.visit('/dashboard');
    },

    $accountDropDown: ()=>{
        return cy.getCy('ddTranSelectAccount');
    },

    $dropDownItem: (account) => {
        if (account === "" || account === undefined) {
            throw new Error("Missing parameter (account)");
        }
        // production release's identifier is [datavalue=null], hence, do pre-processing
        //if(account.toLowerCase() === 'unknown') release = null;
        return cy.get(`[code=${account}]`);
    },

    // /**
    //  * Hidden input field to identify the selected release value
    //  * YYYY-MM-DD for a release, 'null' for production
    //  */
    // $selectedRelease: () => {
    //     return cy.get(`input[name=select-release]`);
    // },

    $selectAccountCard: (id) => {
        //return cy.get(`li[key=${id}] > span.action-view`)
        return cy.get(`span.code`).contains(`${id}`).siblings(`span.action-view`).click();
    },

    $editAccountCard: (id) => {
        //return cy.get(`li[key=${id}] > span.action-view`)
        return cy.get(`span.code`).contains(`${id}`).siblings(`span.action-edit`).click();
    },

    $_search: (term) => {
        cy.get('#quickSearch')
            .then(($q)=>{
                if ($q.val() !== term) {
                    cy.wrap($q).clear().type(term);
                }
            });
    },

    // $filterFund: (fund) => {
    //     cy.get(_SCROLL_BAR_HORIZONTAL).scrollTo('1200px', '0px'); //Investment ID USA lies at index 9 (page 2)
    //     cy.get(`div[col-id=three_alpha_code_investment_id_usa] > div > span[ref=eMenu] > span`)
    //         .trigger('mouseover')
    //         // .trigger('mousedown', {button: 0})
    //         // .trigger('mouseup', {button: 0});
    //         .click();
    //     // cy.get(`.ag-filter`)
    //     //     .should(()=>{
    //     cy.get(`select.ag-filter-select[ref=eOptions1]`).select('Equals');
    //     cy.get(`input.ag-filter-filter[ref=eValue1]`).clear().type(fund);
    //         // cy.get(`input[ref=eJoinOperatorAnd]`).check();
    //         // cy.get(`input[ref=eJoinOperatorOr]`).check();
    //         // cy.get(`select.ag-filter-select[ref=eOptions2]`).select('Equals');
    //         // cy.get(`input.ag-filter-filter[ref=eValue2]`).clear().type(fund);
    //         //cy.get(`button`).contains('Clear Filter').click();
    //         // });
    //     cy.get('body').type('{esc}');
    // },

    
    // ROOT: "div[id=root]",
    // GRID_PANEL: "div[role=grid][ref=gridPanel]",

    // $rowAtIndex: (index) => {
    //     return `div[role=row][row-id=${index}]`;
    // },
    // $cellAtColId: (id) => {
    //     return `> div[role=gridcell][col-id=${id}]`;
    // },
    // /**
    //  * Scroll the list to requested page
    //  * 1 Page = 18 rows
    //  */
    $_scrollToPageAsync: async (scrollToPage=1) => {
        if (scrollToPage < 1) scrollToPage = 1;
        // cy.get(POM_INDEX.ROOT)
        //     .within(() => {
        //         cy.get(POM_INDEX.GRID_PANEL)
        //             .should('have.attr', 'aria-rowcount')
        //             .then((totalRows) => {
        //                 if (totalRows > (masterTablePageRowCount + 2)) {
                            // cy.get(_SCROLL_BAR)
                            //     .invoke('height')
                            //     .then((height) => {
                            //         cy.log('height:' + height);
                                    cy.get(_SCROLL_BAR).scrollTo('0px', (_SCROLL_BAR_HEIGHT * (scrollToPage-1)) + 'px');
                                // });
            //             }
            //         });
            // });
    },
    // /**
    //  * Scroll the list to requested page
    //  * 1 Page = 18 rows
    //  */
    // $_scrollToPageHorizontallyAsync: async (scrollToPage=1) => {
    //     if (scrollToPage < 1) scrollToPage = 1;
    //     // cy.get(POM_INDEX.ROOT)
    //     //     .within(() => {
    //             // cy.get(_SCROLL_BAR_HORIZONTAL)
    //             //     .invoke('width')
    //             //     .then((width) => {
    //                     cy.get(_SCROLL_BAR_HORIZONTAL).scrollTo(((_SCROLL_BAR_HORIZONTAL_WIDTH) * (scrollToPage-1)) + 'px', '0px');
    //                 // });
    //         // });
    // },
    // /**
    //  * Scroll the list to requested page
    //  * 1 Page = 18 rows
    //  */
    // $_scrollToPosHorizontallyAsync: async (px=0) => {
    //     cy.get(_SCROLL_BAR_HORIZONTAL).scrollTo(px + 'px', '0px');
    // }
};