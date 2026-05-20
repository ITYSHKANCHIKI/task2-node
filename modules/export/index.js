const fs = require("fs");

module.exports = {
    name: "ExportModule",
    dependencies: ["ReportModule"],

    register(container) {
        container.register("exportService", () => {
            return {
                exportToFile: (data) => {
                    fs.writeFileSync("report.txt", data);
                }
            };
        });
    },

    init(container) {
        const reportService = container.resolve("reportService");
        const exportService = container.resolve("exportService");

        const data = reportService.createReport();
        exportService.exportToFile(data);

        console.log("Report exported to report.txt");
    }
};