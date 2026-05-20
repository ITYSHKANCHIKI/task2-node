function resolveDependencies(modules) {
    const resolved = [];
    const unresolved = [];

    function resolve(module) {
        unresolved.push(module.name);

        for (const dep of module.dependencies) {
            const depModule = modules.find(m => m.name === dep);

            if (!depModule) {
                throw new Error(`Missing dependency '${dep}' for module '${module.name}'`);
            }

            if (!resolved.includes(dep)) {
                if (unresolved.includes(dep)) {
                    throw new Error(`Cyclic dependency detected: ${module.name} -> ${dep}`);
                }
                resolve(depModule);
            }
        }

        resolved.push(module.name);
        unresolved.splice(unresolved.indexOf(module.name), 1);
    }

    for (const module of modules) {
        if (!resolved.includes(module.name)) {
            resolve(module);
        }
    }

    return resolved;
}

module.exports = resolveDependencies;