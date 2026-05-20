const resolveDependencies = require("../core/dependencyResolver");

function testCorrectOrder() {
    const modules = [
        { name: "A", dependencies: [] },
        { name: "B", dependencies: ["A"] },
        { name: "C", dependencies: ["B"] }
    ];

    const order = resolveDependencies(modules);
    console.log("Correct order test:", order);
}

function testMissingModule() {
    try {
        const modules = [
            { name: "A", dependencies: ["B"] }
        ];
        resolveDependencies(modules);
    } catch (e) {
        console.log("Missing module test passed:", e.message);
    }
}

function testCycle() {
    try {
        const modules = [
            { name: "A", dependencies: ["B"] },
            { name: "B", dependencies: ["A"] }
        ];
        resolveDependencies(modules);
    } catch (e) {
        console.log("Cycle test passed:", e.message);
    }
}

testCorrectOrder();
testMissingModule();
testCycle();