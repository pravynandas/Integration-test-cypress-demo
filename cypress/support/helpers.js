export default class Helpers {
    static myDate = (val, format) => {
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
        val = val.trim().toLowerCase();
        if (val === 'today') return convert(new Date(), format);
        else if (val === 'tomorrow' || val === 'next-business-date') return convert(new Date(new Date().setDate(today.getDate() + 1)), format);
        else if (val === 'yesterday') return convert(new Date(new Date().setDate(today.getDate() - 1)), format);
        else if (val === 'day-before-yesterday') return convert(new Date(new Date().setDate(today.getDate() - 2)), format);
        else return val;
    }

    static SortAscCaseInSens = (a, b) => {
        return a.toLowerCase().localeCompare(b.toLowerCase());
    }

    static SortDescCaseInSens = (a, b) => {
        return b.toLowerCase().localeCompare(a.toLowerCase());
    }

    static caseInsensitive(str) {
        // escape special characters
        let input = str.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        return new RegExp(`${input}`, 'i');
    }

    static trimTrailingChar(str, delimiter = ',') {
        return str.substr(0, str.lastIndexOf(delimiter));
    }

    static cyLogJSON(obj, msg = '') {
        cy.log(msg + JSON.stringify(obj, null, 2));
    }

    static arrayKeyValuesToCsv(obj, key) {
        let csv = '';
        for (let item of obj) {
            csv += item[key] + ',';
        }
        csv = this.trimTrailingChar(csv);
        return csv;
    }


    /**
     * @method utils.camelize
     * @description
     * Camelizes a text string.
     *
     * Case-changing characters include:
     * - _hyphen_
     * - _underscore_
     * - _period_
     * - _space_
     *
     * @param {string} text
     * Input text string.
     *
     * @returns {string}
     * Camelized text string.
     *
     * @see
     * {@link utils.camelizeVar camelizeVar}
     *
     */
    static camelize(text) {
        text = this.capitalcamelize(text);
        return text.substr(0, 1).toLowerCase() + text.substr(1);
    }

    static capitalcamelize(text) {
        text = text.replace(/[-_\s.]+(.)?/g, (match, chr) => {
            return chr ? chr.toUpperCase() : ``;
        });
        return text;
    }
    
    static capitalize(text) {
        console.log(`capitalize(${text})`);
        text = text.trim().toLowerCase();
        text = text.substr(0,1).toUpperCase() + text.substr(1);
        text = text.replace(/[-_.]+(.)?/g, (match, chr) => {
            return chr ? chr.toUpperCase() : ``;
        });
        console.log(`capitalized: ${text}`);
        return text;
    }

    // util function to convert the input to string type
    static convertToString(input) {
        if (input) {
            if (typeof input === "string") {
                return input;
            }
            return String(input);
        }
        return '';
    }
    // convert string to words
    static toWords(input) {
        let converted = this.convertToString(input);
        let regex = /[A-Z\xC0-\xD6\xD8-\xDE]?[a-z\xDF-\xF6\xF8-\xFF]+|[A-Z\xC0-\xD6\xD8-\xDE]+(?![a-z\xDF-\xF6\xF8-\xFF])|\d+/g;
        return converted.match(regex);
    }
    // convert the input array to camel case
    static toCamelCase(inputArray) {
        let result = "";
        for (let i = 0, len = inputArray.length; i < len; i++) {
            let currentStr = inputArray[i];
            let tempStr = currentStr.toLowerCase();
            //if (i !== 0) {
            // convert first letter to upper case (the word is in lowercase) 
            tempStr = tempStr.substr(0, 1).toUpperCase() + tempStr.substr(1);
            //}
            if (i !== 0) {
                result += ' ';
            }
            result += tempStr;
        }
        return result;
    }
    // this function call all other functions
    static toCamelCaseString(input) {
        input = input.trim().toLowerCase();
        let words = this.toWords(input);
        console.log(`words: ${words}, camelCased: ${this.toCamelCase(words)}`);
        return this.toCamelCase(words);
    }
}