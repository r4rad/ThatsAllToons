const { ToonConverter } = require('./index');
const assert = require('assert');

const converter = new ToonConverter();

console.log("Running Toon SDK Tests (Interop - node-api-dotnet)...");

const testData = [
    { id: 1, name: "Bugs", active: true, score: 95.5 },
    { id: 2, name: "Daffy", active: false, score: 88.0 }
];

async function runTests() {
    try {
        // 1. Array -> Toon
        console.log("Test 1: JSON Object Array -> Toon");
        // Using main methods which are async
        const toonString = await converter.convertToToon(testData);
        console.log("Generated Toon:\n" + toonString);

        assert.ok(toonString.startsWith("users[2]{id,name,active,score}:"));
        assert.ok(toonString.includes("\n  1,Bugs,true,95.5"));

        // 2. Toon -> JSON
        console.log("\nTest 2: Toon -> JSON");

        const jsonResult = await converter.convertFromToon(toonString);
        console.log("Result JSON:", jsonResult);

        // Check if result is object (our index.js does JSON.parse)
        assert.strictEqual(jsonResult.length, 2);
        assert.strictEqual(jsonResult[0].name, "Bugs");
        assert.strictEqual(jsonResult[0].active, true);
        assert.strictEqual(jsonResult[1].score, 88.0);

        console.log("\nAll tests passed!");
    } catch (err) {
        console.error("\nTest failed:", err);
        console.error(err.stack);
        process.exit(1);
    }
}

runTests();
