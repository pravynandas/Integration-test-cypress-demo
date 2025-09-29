let reporter = require('multiple-cucumber-html-reporter');

let options = {
    jsonDir: './cypress/cucumber-json',
    reportPath: './cypress/report/',
    openReportInBrowser: true,
    metadata: {
        browser: {
            name: 'chrome',
            version: '79'
        },
        device: 'Local test machine',
        platform: {
            name: 'windows',
            version: '10'
        }
    },
    customData: {
        title: 'Run info',
        data: [{
                label: 'Project',
                value: 'FundMasterApp'
            },
            {
                label: 'Release',
                value: '0.1.0'
            },
            {
                label: 'Environment',
                value: 'TEST'
            },
            {
                label: 'Tester',
                value: 'mfcgd\\rnandap'
            },
            {
                label: 'Tool',
                value: 'cypress (with cucumber)'
            }
        ]
    }
};

reporter.generate(options);