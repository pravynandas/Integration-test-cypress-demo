import { baseURL, sortMethodMap } from "../constants";

const _ROOT_API = baseURL + "api/v/1/";
// const _RELEASE = _ROOT_API + "release/";
// const _RELEASE_SCHEDULE = _ROOT_API + "schedule/";
// const _AUDIT = _ROOT_API + "audit/";
// const _ARCHIVE = _ROOT_API + "archive/";
// const _PRODUCTION = _ROOT_API + "production/";
// const _PICKLIST = _ROOT_API + "picklist/";
// const _SNAPSHOT = _ROOT_API + "snapshot/";
// const _SORTORDER = _ROOT_API + "sortorder/";
const _AUTH = _ROOT_API + "auth/";
const _ACCOUNT = _ROOT_API + "accounts";

// const _previewSaveOrderUrl = (date, flag, riskType, cats, tds=null, trs=null) => {
//     let url = _SORTORDER + `previewsave/order?`;
//     url += `releaseDate=${date}&`;
//     url += `flag=${flag}&`;
//     url += `riskType=${riskType}&`;
//     url += `categoryOrder=${cats}&`;
//     url += (tds !== null) ? `tdFamilyOrder=${tds}&` : ''; 
//     url += (trs !== null) ? `trFamilyOrder=${trs}&` : '';
//     return url;
// };


export const POM_API = {
    BASE_API: _ROOT_API,
    ACCOUNT: {
        GET_ALL: _ACCOUNT
    }
    // RELEASE: {
    //     GET_ALL: _RELEASE + "get/all",

    //     /**
    //      * check whether or not a release is present with the given title
    //      * {title as string} title
    //      */
    //     $titleAvailability: (title) => {
    //         return _RELEASE + `date/available?title=${title}`;
    //     },
        
    //     /**
    //      * check whether or not a release is present for the given date
    //      * {release date in YYYY-MM-DD format} date
    //      */
    //     $dateAvailability: (date) => {
    //         return _RELEASE + `date/available?release=${date}`;
    //     },

    //     SCHEDULE: {
    //         $getExisting: (date) => {
    //             return _RELEASE_SCHEDULE + `get/existing/${date}`;
    //         }
    //     }
    // },
    // PRODUCTION: {
    //     GET_FUNDS: _PRODUCTION + "get/funds"
    // },
    // AUDIT: {
    //     GET_FUNDS: _AUDIT + "get/funds"
    // },
    // ARCHIVE: {
    //     GET_FUNDS: _ARCHIVE + "get/funds"
    // },
    // PICKLIST: {
    //     GET: _PICKLIST + "get",
    //     GET_ALL: _PICKLIST + "get/all",
    // },
    // SNAPSHOT: {

    //     /**
    //      * get all funds for the given release date
    //      * {release date in YYYY-MM-DD format} date
    //      */
    //     $getfundsByDate: (date) => {
    //         return _SNAPSHOT + `get/funds/${date}`;
    //     }
    // },
    // SORTORDER: {
    //     GET: {
    //         TYPE_CHADS: sortMethodMap.chads.sortorder_get_api_key,
    //         TYPE_WD: sortMethodMap.withdrawals.sortorder_get_api_key,
    //         TYPE_ASTCLS: sortMethodMap.asset_class.sortorder_get_api_key,

    //         /**
    //          * get sortorder/get/all endpoint for the supplied date and type
    //          * {one of three types} type
    //          * {release date in YYYY-MM-DD} date
    //          */
    //         $getAll: ({type, date}) => {
    //             let params = POM_API.SORTORDER.GET;
    //             if (![params.TYPE_CHADS, params.TYPE_WD, params.TYPE_ASTCLS].includes(type)) 
    //                 throw new Error("Invalid type supplied.");
    //             return _SORTORDER + `get/all/${date}/${type}`;
    //         }
    //     },
    //     PREVIEW: {
    //         FLAG_PREVIEW: "preview",
    //         FLAG_SAVE: "save",
    //         TYPE_CHADS: sortMethodMap.chads.sortorder_api_endpoint,
    //         TYPE_WD: sortMethodMap.withdrawals.sortorder_api_endpoint,
    //         TYPE_ASTCLS: sortMethodMap.asset_class.sortorder_api_endpoint,

    //         /**
    //          * get preview/save ranks chad/wd/assetclass's for supplied cats/tds/trs.
    //          * flag {preview / save}
    //          * type {Chads, Wd, AstClass}
    //          * {release date in YYYY-MM-DD} date
    //          * {categories in csv of integers ex: 1,2,3..10} cats
    //          * {target date family codes in csv of integers ex: 1,2,3..15} tds (NA for AstCls)
    //          * {target risk family codes in csv of integers ex: 1,2,3,4} trs (NA for AstCls)
    //          */
    //         $previewSave: ({flag, type, date, cats, tds=null, trs=null}) => {
    //             let params = POM_API.SORTORDER.PREVIEW;
    //             if (![params.FLAG_PREVIEW, params.FLAG_SAVE].includes(flag)) 
    //                 throw new Error("Invalid endpoint supplied.");
    //             if (![params.TYPE_CHADS, params.TYPE_WD, params.TYPE_ASTCLS].includes(type)) 
    //                 throw new Error("Invalid type supplied.");
    //             return _previewSaveOrderUrl(date, flag, type, cats, tds, trs);
    //         },
    //     }
    // }
};