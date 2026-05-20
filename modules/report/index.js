module.exports = {
    name: "ReportModule",
    dependencies: ["LoggerModule"],

    register(container) {
        container.register("reportService", () => {
            return {
                createReport: () => {
                    return "Report data generated";
                }
            };
        });
    },

    init(container) {
        const logger = container.resolve("logger");
        const reportService = container.resolve("reportService");

        logger.log(reportService.createReport());
    }
};