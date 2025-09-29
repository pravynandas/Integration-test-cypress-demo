
import {POM_COMMON as COMMON} from "./common.pom";

/**
 * private constants
 */
const $_releaseCard = (releaseDate) => {
    return cy.getCy(`Release_${releaseDate}`);
};
const $_gridCreate = () => {
    return cy.getCy("mdlCreateNewAccountGrid");
};
const $_gridNewChitTerm = () => {
    return cy.getCy("mdlCreateNewChitTermGrid");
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
 export const POM_ACCOUNTS = {

    $newAccountName: (term) => {
        cy.getCy(`txtAccountname`)
            .then(($q)=>{
                cy.wrap($q).clear().type(term);
            });
    },

    WARNINGS: {
        CANNOT_BE_APPROVED_DEPENDENCY: `Sorry, this release cannot approved, previous release must also be approved.`
    },

    /**
     * Primary action buttons available on the Releases main page
     */
    ACTIONS: {
        /**
         * Create New Release button
         */
        $createNewRel: () => {
            return cy.getCy("btnAddNewRelease");
        },

        /**
         * Promoted Releases button
         */
        $promotedRel: () => {
            return COMMON.$getBtnTitled(`Promoted Releases`);
        },

        /**
         * Edit (a) Release
         * {Release date in "YYYY-MM-DD" format} releaseDate
         */
        $editRelease: (releaseDate) => {
            return $_releaseCard(releaseDate).find('div>button[aria-label="edit Release"]');
        },

        /**
         * Delete (a) Release
         * {Release date in "YYYY-MM-DD" format} releaseDate
         */
        $deleteRelease: (releaseDate) => {
            return $_releaseCard(releaseDate).find('div>button[aria-label="delete Release"]');
        },


        $viewRelease: (releaseDate) => {
            return $_releaseCard(releaseDate).find('button[aria-label="view item"]');
        },


        $approveRelease: (releaseDate) => {
            return $_releaseCard(releaseDate).find('input[type=checkbox]');
        },

        $progressBar: (releaseDate) => {
            return $_releaseCard(releaseDate).find('div[role=progressBar]');
        },

        $_checkReleaseApproved: (releaseDate) => {
            POM_RELEASES.ACTIONS.$approveRelease(releaseDate)
                .should('be.checked');
            $_releaseCard(releaseDate)
                .should('have.css', 'box-shadow')
                .and('contain', _BOX_SHADOW_GREEN);
        },

        $_checkReleaseUnApproved: (releaseDate) => {
            POM_RELEASES.ACTIONS.$approveRelease(releaseDate)
                .should('not.be.checked');
            $_releaseCard(releaseDate)
                .should('have.css', 'box-shadow')
                .and('not.contain', _BOX_SHADOW_GREEN);
        }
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
        $edit: () => {
            return COMMON.$getBtnTitled('Edit');
        },
        $cancel: () => {
            return COMMON.$getBtnTitled('Cancel');
        },
        $submit: () => {
            return COMMON.$getBtnTitled('Submit');
        },
        $next: () => {
            return COMMON.$getBtnTitled('Next');
        },
        $archiveAccount: () => {
            return COMMON.$getBtnTitled('Archive Account');
        },
        $title: () => {
            return $_gridCreate().find('input[name=title]').first();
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
        $curr: () => {
            return cy.getCy(`ddAccountSelectCurrency`);
        },
        $type: () => {
            return cy.getCy(`ddAccountSelectType`);
        },
        // $dateTip: () => {
        //     return $_gridCreate().find(`>div>div`).eq(1).find('p');
        // },
        
        $progressBar: () => {
            return cy.get('div[role=progressbar]', {timeout: 30000});
        },
    },

    NEW_CHIT_TERM: {
        $bidder: () => {
            return $_gridNewChitTerm().find('input[name=chit-bidder]').first().parent();
        },
    },

    /**
     * User had click on [Promoted Releases] button on the mail page and dialog shown with below attributes
     */
    PROMOTED: {
        INDEX: "PROMOTED",
        /**
         * The h6 tag is only to identify the grid is present. Not to query child elements.
         * TODO: Create a data-cy element to identify the promoted releases grid
         */
        $grid: () => {
            return cy.get('h6').contains('Promoted Releases');
        },
        /** 
         * Treat 'Okay' button as 'Submit' in every context.
         */
        $submit: () => {
            return COMMON.$getBtnTitled('Okay');
        }
    },

    /**
     * User had click on the pencil (edit) button on a Release and dialog shown with below attributes
     * To get title, titleTag, date and dateTag, use supporting functions [*ByIndex()] below.
     */
    UPDATE: {
        INDEX: "UPDATE",
        $grid: () => {
            return $_gridUpdate();
        },
        $cancel: () => {
            return COMMON.$getBtnTitled('Cancel');
        },
        $submit: () => {
            return COMMON.$getBtnTitled('Update');
        },
        $title: () => {
            return $_gridUpdate().find('input[name=title]').first();
        },
        $titleTip: () => {
            return $_gridUpdate().find(`>div>div`).eq(0).find('p');
        },
        $date: () => {
            return $_gridUpdate().find('input[name=dateOfRelease]').first();
        },
        $dateTip: () => {
            return $_gridUpdate().find(`>div>div`).eq(1).find('p');
        },
        
        $progressBar: () => {
            return cy.get('div[role=progressbar]', {timeout: 30000});
        },
    },

    /**
     * User had click on the Trash-bin (delete) button on a Release and dialog shown with below attributes
     */
    DELETE: {
        INDEX: "DELETE",
        $grid: () => {
            return $_gridDelete();
        },
        $cancel: () => {
            return COMMON.$getBtnTitled('Cancel');
        },
        $submit: () => {
            return COMMON.$getBtnTitled('Confirm');
        },
        
        $progressBar: () => {
            return cy.get('div[role=progressbar]', {timeout: 30000});
        },
    },


    VIEW: {
        INDEX: "VIEW",
        ROOT: "div[id=root]",
        CHECKBOX: ".ag-selection-checkbox",
        GRID_PANEL: "div[role=grid][ref=gridPanel]",
        $rowAtIndex: (index) => {
            return `div[role=row][row-id=${index}]`;
        },
        $cellAtColId: (id) => {
            return `> div[role=gridcell][col-id=${id}]`;
        },
        $grid: () => {
            return $_rowGridView();
        },
        $goBack: ()=>{
            return COMMON.$getBtnTitled('Go Back');
        },
        $reject: ()=>{
            return COMMON.$getBtnTitled('Reject');
        },
        $export: ()=>{
            return COMMON.$getBtnTitled('Export');
        },
        $restoreColumns: ()=>{
            return COMMON.$getBtnTitled('Restore Columns');
        },
        $progressBar: ()=>{
            return cy.get('div[role=progressbar]', {timeout: 30000});
        }
    },

    /**
     * Request text input and warnign tip references by the pop-up index
     * Note: If Create and Update model ever get different attributes, move below
     * calls to fixed methods within each element above. Ex: UPDATE.$grid().
     * {one of two "CREATE" or "UPDATE"} index
     */
    $titleByGridIndex: (index) => {
        return POM_RELEASES[index].$title();
    },
    $titleTipByGridIndex: (index) => {
        return POM_RELEASES[index].$titleTip();
    },
    $dateByGridIndex: (index) => {
        return POM_RELEASES[index].$date();
    },
    $dateTipByGridIndex: (index) => {
        return POM_RELEASES[index].$dateTip();
    },

    /**
     * Request action buttons by pop-up index
     * {one of two "CREATE" or "UPDATE"} index
     */
    $cancelByGridIndex: (index) => {
        return POM_RELEASES[index].$cancel();
    },
    $submitByGridIndex: (index) => {
        return POM_RELEASES[index].$submit();
    }
};