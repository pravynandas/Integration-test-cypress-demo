let reporter = require('cucumber-html-reporter');

let options = {
    theme: 'bootstrap',
    jsonDir: './cypress/cucumber-json',
    output: './cypress/report/cucumber_report.html',
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: true,
    metadata: {
        "App Version": "0.1.0",
        "Test Environment": "TEST",
        "Browser": "Chrome 79",
        "Platform": "Windows 10",
        "Parallel": "Scenarios",
        "Executed": "Remote"
    }
};

reporter.generate(options);


//more info on `metadata` is available in `options` section below.

//to generate consodilated report from multi-cucumber JSON files, please use `jsonDir` option instead of `jsonFile`. More info is available in `options` section below.