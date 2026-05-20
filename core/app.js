const fs = require("fs");
const path = require("path");
const Container = require("./container");
const loadModules = require("./moduleLoader");
const resolveDependencies = require("./dependencyResolver");

function startApp() {
    console.log("Starting application...");

    const configPath = path.join(__dirname, "../config/modules.json");
    const config = JSON.parse(fs.readFileSync(configPath));

    const modulesDir = path.join(__dirname, "../modules");
    const modules = loadModules(modulesDir, config.modules);

    const order = resolveDependencies(modules);

    console.log("Module load order:", order);

    const container = new Container();

    // Регистрация сервисов
    for (const moduleName of order) {
        const module = modules.find(m => m.name === moduleName);
        module.register(container);
    }

    // Инициализация
    for (const moduleName of order) {
        const module = modules.find(m => m.name === moduleName);
        module.init(container);
    }

    console.log("Application started");
}

module.exports = startApp;