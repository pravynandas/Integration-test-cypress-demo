// import { attrAliasToIDMap } from "../constants";
// const fixtureFund = require('../../fixtures/fixtureFundMap.json');
/*
 * --------------------------------------------------------------------
 *                  INDEX Page-Object-Model
 * 
 * Purpose of this file is to provide easy-accessible tag 
 * references for the page objects which are accessible across 
 * various pages of the application.
 * --------------------------------------------------------------------
 */

/**
 * Mapper for the data-cy elements of each page from hamburger-menu
 */
// const _PAGE_MAPPER = {
//     master: 'masterLink',
//     "master table": 'masterLink',
//     audit: 'auditLink',
//     archive: 'archiveLink',
//     picklist: 'picklistLink',
//     releases: 'releaseLink',
//     add: 'addLink',
//     "add fund": 'addLink',
//     sort: 'sortLink',
//     "sort order": 'sortLink',
//     footnote: 'footnoteLink',
//     datavalidation: 'datavalidationLink',

//     upload: 'upload'
// };


// const _getFixtureFundForAlias = (alias, property) => {
//     //assert.isTrue(attrAliasToIDMap.hasOwnProperty(alias), `supplied column name ${alias} should be a valid one`);
//     let id = attrAliasToIDMap[alias];
//     //assert.isTrue(fixtureFund.hasOwnProperty(id), `id ${id} should be defined in fixtureFundMap.json`);
//     return fixtureFund[id];
// };

/**
 * Primary Page-Object-Model for Common attributes across the application
 */
export const POM_COMMON = {
    /**
     * identifier for the hamburger icon on top-left side
     */
    // $hamburger: () => {
    //     return cy.getCy('menuButton');
    // },

    /**
     * The loading... overlay identifier
     */
    $overlay: () => {
        return cy.getCy('cypress_loader_overlay', 30000);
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
    
    /**
     * Any modal dialog 
     */
    // $modalDialog: () => {
    //     return cy.get('body > div#root').siblings('div').first();
    // },

    /**
     * Variour links available under hamburger icon
     */
    // HAMBURGER: {
    //     /**
    //      * Single point entry for all the links; rendered by the mapper abvoe.
    //      */
    //     $linkByPage: (page) => {
    //         return cy.getCy(_PAGE_MAPPER[page.toLowerCase()]);
    //     },

    //     /**
    //      * Individual link references
    //      */
    //     $master: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('master');
    //     },
    //     $audit: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('audit');
    //     },
    //     $archive: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('archive');
    //     },
    //     $picklist: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('picklist');
    //     },
    //     $releases: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('releases');
    //     },
    //     $addFund: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('add');
    //     },
    //     $sortOrder: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('sort');
    //     },
    //     $footNote: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('footnote');
    //     },
    //     $dataValidation: () => {
    //         return POM_COMMON.HAMBURGER.$linkByPage('datavalidation');
    //     }
    // },

    /**
     * Support functions
     */
    // $hamburgerOpen: () => {
    //     POM_COMMON.$isReady();
    //     POM_COMMON.$hamburger().click();
    // },
    // $hamburgerClose: () => {
    //     cy.get('body').type('{esc}');
    // },
    $isReady: () => {
        POM_COMMON.$overlay().should('not.exist');
    },
    $getBtnTitled: (title) => {
        return cy.get('button', {timeout: 30000}).contains(title);
    },

    // $getFieldPropsFromAlias: (alias) => {
    //     return _getFixtureFundForAlias(alias);
    // },
    // $getDataCyFromAlias: (alias) => {
    //     let prop = 'data_cy';
    //     let col = _getFixtureFundForAlias(alias);
    //     //assert.isTrue(col.hasOwnProperty(property), `${property} should be defined for id ${id} in fixtureFundMap.json`);
    //     return col[prop];
    // },
    // $getColIdFromAlias: (alias) => {
    //     let prop = 'col_id';
    //     let col = _getFixtureFundForAlias(alias);
    //     //assert.isTrue(col.hasOwnProperty(property), `${property} should be defined for id ${id} in fixtureFundMap.json`);
    //     return col[prop];
    // },
    // $getColIndexFromAlias: (alias) => {
    //     let prop = 'col_index';
    //     let col = _getFixtureFundForAlias(alias);
    //     //assert.isTrue(col.hasOwnProperty(property), `${property} should be defined for id ${id} in fixtureFundMap.json`);
    //     return col[prop];
    // }
};
