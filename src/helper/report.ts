const report = require("multiple-cucumber-html-reporter");

report.generate({
    jsonDir: "reports",
    reportPath: "reports/html",
    reportName: "Demowebshop Report",
    pageTitle: "Demowebshop Report",
    displayDuration: true,
    openReportInBrowser: false,

    metadata: {
        browser: {
            name: "Chrome",
            version: "Latest"
        },
        device: "Local Machine",
        platform: {
            name: "Windows",
            version: "11"
        }
    },

    customData: {
        title: "Execution Information",
        data: [
            { label: "Project", value: "demoWebshop" },
            { label: "Framework", value: "Playwright + Cucumber + TypeScript" },
            { label: "Environment", value: "QA" }
        ]
    }
});