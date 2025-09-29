export default class Helpers {

    static caseInsensitive(str) {
        // escape special characters
        this.input = str.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        return new RegExp(`${this.input}`, 'i');
    }

    static trimTrailingChar(str, delimiter = ',') {
        console.log(`delimited (${delimiter}) found at index: ${str.lastIndexOf(delimiter)}`);
        if (str.lastIndexOf(delimiter) > -1) {
            return str.substr(0, str.lastIndexOf(delimiter));
        } else {
            return str;
        }
    }

    static printJSON(obj, msg = '') {
        console.log(msg + JSON.stringify(obj, null, 2));
    }
    
    static arrayKeyValuesToCsv(obj, key) {
        let csv = '';
        for (let item of obj) {
            csv += item[key] + ',';
        }
        csv = this.trimTrailingChar(csv);
        return csv;
    }
}