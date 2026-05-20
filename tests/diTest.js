const Container = require("../core/container");

function testDI() {
    const container = new Container();

    let created = 0;

    container.register("testService", () => {
        created++;
        return { value: 42 };
    }, "singleton");

    const a = container.resolve("testService");
    const b = container.resolve("testService");

    if (a === b) {
        console.log("DI singleton test passed");
    } else {
        console.log("DI singleton test failed");
    }

    if (created === 1) {
        console.log("Service created once -> DI works");
    } else {
        console.log("Service created multiple times -> DI failed");
    }
}

testDI();