// ***************************************
export const baseURL = 'http://localhost:9002/';
// ***************************************

// ***************************************
export const releaseDate = '2020-12-30';
// ***************************************

// ***************************************
export const picklistPageRowCount = 18;
// ***************************************

// ***************************************
export const masterTablePageColumnCount = 5;
export const masterTablePageRowCount = 22;
// ***************************************

// ***************************************
export const rgbGreenHeader = 'rgb(0, 167, 88)';      //Home page header background on a release
export const rgbNaviBlueHeader = 'rgb(40, 43, 62)';   //Home page header background on production release
export const rgbYellowCell = 'rgb(253, 253, 150)';  //Master table cell highlight-yellow
export const rgbGreenCell = 'rgb(197, 225, 165)';   //Master table cell highligth-green
// ***************************************

/**
 * Sort functionality constants
 */
// constants to call different rank methods
export const rankMethodCH = 'chads';
export const rankMethodWD = 'withdrawals';
export const rankMethodAC = 'asset_class';
// List of different keys used in each process
export const sortMethodMap = {
    chads: {
        local_filter_root: 'common',
        sortorder_get_api_key: 'chads_risk',
        array_sort_on: 'chads_order_number',
        sortorder_api_endpoint: 'chads_risk'
    },
    withdrawals: {
        local_filter_root: 'common',
        sortorder_get_api_key: 'withdrawal_order_number',
        array_sort_on: 'withdrawal_order_number',
        sortorder_api_endpoint: 'withdrawal_order'
    },
    asset_class: {
        local_filter_root: 'asset_class',
        sortorder_get_api_key: 'asset_class_order',
        array_sort_on: 'order_number',
        sortorder_api_endpoint: 'asset_class_order'
    }
};

const getCurrencyLocale = (curr = 'USD') => {
    switch (curr.toUpperCase()) {
        case 'INR':
            return 'en-IN'
        case 'JPY':
            return 'ja-JP';
        case 'EUR':
            return 'de-DE';
        default:
            return 'en-US';
    }
}

export const toCurrencyES6 = (amnt = 0.00, curr = 'USD') => {
    let bal = Number(amnt);
    return new Intl.NumberFormat(getCurrencyLocale(curr),
        { style: 'currency', currency: curr }
    ).format(bal);
}

// /**
//  * Value of each elements maps to "id" of fixtureFundMap.json fixture data
//  */
// export const attrAliasToIDMap = {
//     /* CORE */
//     "Rebranded Retail Sub-Account Name": "rebrandedRetailSubAccountName",
//     "Underlying Investment": "underlyingInvestment",
//     "Share Class": "shareClass",
//     "Manulife House Category": "manulifeHouseCategory",
//     "Primary Index": "primaryIndex",
//     "Secondary Index": "secondaryIndex",
//     "Morningstar Category": "morningstarCategory",
//     "Risk Category": "riskCategory",
//     "Rank": "rank",
//     "Investment ID USA": "threeAlphaCodeInvestmentIdUsa",
//     "Investment ID NY": "threeAlphaCodeInvestmentIdNy",
//     "Sub-Adviser/Fund Manager": "fundManagerName",

//     /* ADMIN */
//     "Ticker": "ticker",
//     "SECIDs": "secid",
//     "CUSIP # (USA only)": "cusipNumberUsaOnly",
//     "US Sub Account Date": "subAccountDateUsa",
//     "NY Sub Account Date": "subAccountDateNy",
//     "Underlying Date": "underlyingDate",
//     "Fund Manager Code": "fundManagerCode",
//     "Manager Short Name": "fundManagerShortName",
//     "10 Character Code (USA/NY)": "tenCharacterCodeUsaNy",
//     "30 Character Name/Web Name (USA/NY)": "thirtyCharacterWebNameUsaNy",
//     "3 Digit Numeric Code NY": "threeDigitNumericCodeNy",
//     "3 Digit Numeric Code USA": "threeDigitNumericCodeUsa",
//     "Max Date": "minDate",
//     "Min Date": "maxDate",
//     "Family Code": "familyCode",

//     /* APPROVAL AND DISTRIBUTION */
//     "Competing Fund": "competingFund",
//     "NML Selector": "nmlSelector",
//     "FSW": "fsw",
//     "Retail/Sub-advised": "retailSubAdvised",
//     "Raymond James": "raymondJames",
//     "ESG Fund": "esgFund",
//     "QDIA": "qdia",
//     "Merrill Lynch Approved": "merrillLynchApproved",
//     "Wilshire Approved": "wilshireApproved",
//     "Closed to New Business": "closedToNewBusiness",
//     "Closed to New Business Date": "closedToNewBusinessDate",

//     /* FINANCE */
//     "AMC": "amc",
//     "STA": "sta",
//     "12b1": "twelveBOne",
//     "Other & Other Revenue Combined": "otherRevenueCombined",
//     "Sub-advisory": "subAdvisory",
//     "Retail/Venture Selector (USA)": "retailVentureSelectorUsa",
//     "Retail/Venture Selector (NY)": "retailVentureSelectorNy",
//     "Passive Options": "passiveOptions",
//     "JH Owned & Managed": "jhOwnedAndManaged",
//     "Affiliation": "affiliation",

//     /* CATEGORIZATION AND SPANISH */
//     "Fund Name Spanish": "fundNameSpanish",
//     "Underlying Investment Spanish": "underlyingInvestmentSpanish",
//     "English Asset Class": "assetClassEnglishName",
//     "Spanish Asset Class": "assetClassSpanishName",
//     "Asset Matrix": "assetMatrix",
//     "ICWeb Category": "icwebCategory",
//     "Fredom Category": "fredomCategory",
//     "JHI Fund Code": "jhiFundCode",
//     "RPS Fund Code": "rpsFundCodeUsa",
//     "RPS Fund Code NY": "rpsFundCodeNy",
//     "Merrill Lynch Covered": "merrillLynchCovered",

//     /* SORT ORDEER */
//     "Chad's Risk": "chadsRisk",
//     "Withdrawal Sort Order": "withdrawalSortOrder",
//     "Asset Class Risk Order": "assetClassRiskOrder"
// };