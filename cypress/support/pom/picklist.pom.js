import { picklistPageRowCount } from '../constants';

const _SCROLL_BAR = 'div[ref=eBodyViewport]';
// /** 
//  * Private constants
//  */
// const _ID_MAPPER = {
//     "asset class": "AstCls",
//     assetclass: "AstCls",
//     "sub-adviser/fund manager": "FndMngr",
//     fundmanager: "FndMngr",
//     "family code": "FamCod",
//     familycode: "FamCod"
// };

/**
 * Primary Page-Object-Model for Picklist page
 */
export const POM_PICKLIST = {

    ROOT: "div[id=root]",
    DROPDOWN: "#select-categories",
    CHECKBOX: ".ag-selection-checkbox",
    GRID_PANEL: "div[role=grid][ref=gridPanel]",
    
    $rowAtIndex: (index) => {
        return `div[role=row][row-id=${index}]`;
    },
    
    $cellAtColId: (id) => {
        return `> div[role=gridcell][col-id=${id}]`;
    },

    // /**
    //  * Get data-cy identifier for given attributes
    //  * {Asset Class, Sub-Advisor/Fund Manager, Family Code, Other } item
    //  * {Delete, Add} action
    //  * {Head, Grid, Foot} gridPart
    //  */
    // $modelItem: (item, action, gridPart) => {
    //     let tag = 'picklistModel';
    //     tag += (action.toLowerCase() === 'delete') ? "Del" : "Add";
    //     tag += gridPart;
    //     tag += (_ID_MAPPER.hasOwnProperty(item.toLowerCase())) ? _ID_MAPPER[item.toLowerCase()] : "Other";
    //     return tag;
    // },

    /**
     * Scroll the list to requested page
     * 1 Page = 18 rows
     */
    $_scrollToPageAsync: async (scrollToPage=1) => {
        if (scrollToPage < 1) scrollToPage = 1;
        cy.get(POM_PICKLIST.ROOT)
            .within(() => {
                cy.get(POM_PICKLIST.GRID_PANEL)
                    .should('have.attr', 'aria-rowcount')
                    .then((totalRows) => {
                        if (totalRows > (picklistPageRowCount + 2)) {
                            cy.get(_SCROLL_BAR)
                                .then(($scroller)=>{
                                    cy.wrap($scroller).invoke('height')
                                        .then((height) => {
                                            cy.wrap($scroller).scrollTo('0px', (height * (scrollToPage-1)) + 'px');
                                        });
                                });
                                
                        }
                    });
            });
    }
};