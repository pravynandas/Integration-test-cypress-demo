// ***************************************
export const releaseDate = '2020-12-30';
// ***************************************

// ***************************************
export const picklistPageRowCount = 18;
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
        sortorder_get_api_key: 'chads_order_number',
        sortorder_api_endpoint: 'chads_risk'
    },
    withdrawals: {
        local_filter_root: 'common',
        sortorder_get_api_key: 'withdrawal_order_number',
        sortorder_api_endpoint: 'withdrawal_order'
    },
    asset_class: {
        local_filter_root: 'asset_class',
        sortorder_get_api_key: 'order_number',
        sortorder_api_endpoint: 'asset_class_order'
    }
};

export const SortAscCaseInSens = (a, b) => {
    return a.toLowerCase().localeCompare(b.toLowerCase());
};
export const SortDescCaseInSens = (a, b) => {
    return b.toLowerCase().localeCompare(a.toLowerCase());
};
export const cyLogJSON = (obj, msg = '') => {
    cy.log(msg + JSON.stringify(obj, null, 2));
};

export const cyMapper = {
    'master': 'masterLink',
    'Master Table': 'masterLink',
    'audit': 'auditLink',
    'Audit': 'auditLink',
    'archive': 'archiveLink',
    'Archive': 'archiveLink',
    'picklist': 'picklistLink',
    'Picklist': 'picklistLink',
    'releases': 'releaseLink',
    'Releases': 'releaseLink',
    'add': 'addLink',
    'Add Fund': 'addLink',
    'sort': 'sortLink',
    'Sort Order': 'sortLink',
    'footnote': 'footnoteLink',
    'datavalidation': 'datavalidationLink',
};

export const myDate = (val, format) => {
    const today = new Date();
    let convert = function (v, f) {
        let monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        let YYYY = v.getFullYear();
        let monthIndex = v.getMonth();
        let M = monthIndex + 1; //month index 0 = Jan (1)
        let D = v.getDate();

        let MM = M;
        if (MM <= 9) MM = '0' + MM;
        let MMM = monthNames[monthIndex];
        let DD = D;
        if (DD <= 9) DD = '0' + DD;
        f = f.toLowerCase();
        if (f === 'yyyy-m-d') return YYYY + '-' + M + '-' + D;
        else if (f === 'yyyy-mm-dd') return YYYY + '-' + MM + '-' + DD;
        else if (f === 'yyyy-mmm-dd') return YYYY + '-' + MMM + '-' + DD;
        //default without any format
        return v;
    };
    if (val === 'today') return convert(new Date(), format);
    else if (val === 'tomorrow') return convert(new Date(new Date().setDate(today.getDate() + 1)), format);
    else if (val === 'yesterday') return convert(new Date(new Date().setDate(today.getDate() - 1)), format);
    else if (val === 'day-before-yesterday') return convert(new Date(new Date().setDate(today.getDate() - 2)), format);
    else return val;
};