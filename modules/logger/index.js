module.exports = {
    name: "LoggerModule",
    dependencies: [],

    register(container) {
        container.register("logger", () => {
            return {
                log: (message) => {
                    console.log("[LOG]:", message);
                }
            };
        }, "singleton");
    },

    init(container) {
        const logger = container.resolve("logger");
        logger.log("Logger module initialized");
    }
};