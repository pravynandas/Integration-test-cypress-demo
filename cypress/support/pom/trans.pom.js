import {POM_COMMON as COMMON} from "./common.pom";

const _SCROLL_BAR = 'div[ref=eBodyViewport]';
const _SCROLL_BAR_HEIGHT = 587.344; //at viewport 1080x940.
const _SCROLL_BAR_HORIZONTAL = 'div[ref=eBodyHorizontalScrollViewport]';
const _SCROLL_BAR_HORIZONTAL_WIDTH = 1017.796875; //at viewport 1080x940; including 300px adjsuted to locked-column.

/**
 * private constants
 */
 const $_releaseCard = (releaseDate) => {
    return cy.getCy(`Release_${releaseDate}`);
};
const $_gridCreate = () => {
    return cy.getCy("mdlCreateNewTranGrid");
};
const $_gridUpdate = () => {
    return cy.getCy("mdlUpdateReleaseGrid");
};
const $_gridDelete = () => {
    return cy.getCy("mdlDeleteReleaseGrid");
};
const $_rowGridView = () => {
    return cy.get(`div[ref="eCenterContainer"][role="rowgroup"]`);
};
const _BOX_SHADOW_GREEN = 'rgb(129, 199, 132) 0px 0px 0px 3px';

/**
 * Primary Page-Object-Model for dashboard
 */
export const POM_TRANS = {

    $_search: (term) => {
        cy.get('#quickSearch')
            .then(($q)=>{
                if ($q.val() !== term) {
                    cy.wrap($q).clear().type(term);
                }
            });
    },

    /**
     * User had click on [Create New Release] button and dialog shown with below attributes
     * To get title, titleTag, date and dateTag, use supporting functions [*ByIndex()] below.
     */
     CREATE: {
        INDEX: "CREATE",
        $grid: () => {
            return $_gridCreate();
        },
        $cancel: () => {
            return COMMON.$getBtnTitled('Cancel');
        },
        $submit: () => {
            return COMMON.$getBtnTitled('Submit');
        },
        $update: () => {
            return COMMON.$getBtnTitled('Update');
        },
        $bulkUpdate: () => {
            return COMMON.$getBtnTitled('Bulk Update');
        },
        $bulkACUpdate: () => {
            return COMMON.$getBtnTitled('Bulk Account Update');
        },
        $archiveAccount: () => {
            return COMMON.$getBtnTitled('Archive Account');
        },
        $title: () => {
            return $_gridCreate().getCy(`newTranTitle`).find(`p`).first();
        },
        $titleCard: () => {
            return $_gridCreate().getCy(`newTranTitle`).find(`h5`).first();
        },
        $titleTip: () => {
            return $_gridCreate().find(`>div>div`).eq(0).find('p');
        },
        $name: () => {
            return $_gridCreate().find('input[name=name]').first();
        },
        $code: () => {
            return $_gridCreate().find('input[name=code]').first();
        },
        $date: () => {
            return $_gridCreate().find('input[name=date]').first();
        },
        $desc: () => {
            return $_gridCreate().find('input[name=desc]').first();
        },
        $note: () => {
            return $_gridCreate().find('input[name=note]').first();
        },
        $cr: () => {
            return $_gridCreate().find('input[name=cr]').first();
        },
        $dr: () => {
            return $_gridCreate().find('input[name=dr]').first();
        },
        $curr: () => {
            return cy.getCy(`ddTranSelectCurrency`);
        },
        $type: () => {
            return cy.getCy(`ddTranSelectType`);
        },
        // $dateTip: () => {
        //     return $_gridCreate().find(`>div>div`).eq(1).find('p');
        // },
        
        $progressBar: () => {
            return cy.get('div[role=progressbar]', {timeout: 30000});
        },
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

    $rowAtIndex: (index) => {
        return `div[role=row][row-id=${index}]`;
    },
    $cellAtColId: (id) => {
        return `> div[role=gridcell][col-id=${id}]`;
    },
    /**
     * Scroll the list to requested page
     * 1 Page = 18 rows
     */
    $_scrollToPageAsync: async (scrollToPage=1) => {
        let index = parseInt(scrollToPage);
        if (index < 1) index = 1;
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
                                    cy.get(_SCROLL_BAR).scrollTo('0px', (_SCROLL_BAR_HEIGHT * (index-1)) + 'px');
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