class Container {
    constructor() {
        this.services = new Map();
        this.singletons = new Map();
    }

    register(name, factory, lifetime = "transient") {
        this.services.set(name, { factory, lifetime });
    }

    resolve(name) {
        const record = this.services.get(name);

        if (!record) {
            throw new Error(`Service ${name} not registered`);
        }

        if (record.lifetime === "singleton") {
            if (!this.singletons.has(name)) {
                this.singletons.set(name, record.factory(this));
            }
            return this.singletons.get(name);
        }

        return record.factory(this);
    }
}

module.exports = Container;