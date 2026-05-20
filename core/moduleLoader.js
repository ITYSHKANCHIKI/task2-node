const fs = require("fs");
const path = require("path");

function loadModules(modulesDir, moduleNames) {
    const modules = [];

    for (const name of moduleNames) {
        const modulePath = path.join(modulesDir, name);

        if (!fs.existsSync(modulePath)) {
            throw new Error(`Module '${name}' not found in modules folder`);
        }

        const module = require(modulePath);
        modules.push(module);
    }

    return modules;
}

module.exports = loadModules;