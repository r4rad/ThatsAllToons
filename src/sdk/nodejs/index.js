const dotnet = require('node-api-dotnet');
const path = require('path');

const fs = require('fs');

// Load the compiled Adapter DLL

const adapterPath = path.join(__dirname, 'adapter/bin/Release/net7.0/ThatsAllToons.NodeAdapter.dll');
console.log('Loading DLL from:', adapterPath);
if (!fs.existsSync(adapterPath)) {
    console.error('DLL NOT FOUND!');
    process.exit(1);
}

let AdapterAssembly;
try {
    AdapterAssembly = require(adapterPath);
} catch (e) {
    console.error('require(dll) failed:', e);
    // Fallback?
    AdapterAssembly = dotnet.load(adapterPath);
}

console.log('AdapterAssembly type:', typeof AdapterAssembly);
if (AdapterAssembly) {
    console.log('AdapterAssembly keys:', Object.keys(AdapterAssembly));
}

if (AdapterAssembly.ThatsAllToons) {
    console.log('ThatsAllToons keys:', Object.keys(AdapterAssembly.ThatsAllToons));
}


// Get the Startup class type
const AdapterClass = AdapterAssembly.ThatsAllToons.NodeAdapter.Startup;

// Create an instance (or use static if changed to static)
const adapterInstance = new AdapterClass();

/**
 * Core converter engine for Toon format (backed by C# Core)
 */
class ToonConverter {

    /**
     * Converts JSON (object or string) to Toon format string.
     * @param {Object|string} input 
     * @returns {Promise<string>} Toon formatted string
     */
    async convertToToon(input) {
        // The adapter expects 'object' (string or object) method 'ConvertToToon'
        // node-api-dotnet marshals JS strings to C# strings, and JS objects to C# dynamic/objects?
        // Our adapter Startup.ConvertToToon takes 'object input'.
        // Let's rely on the marshaling.
        return await adapterInstance.ConvertToToon(input);
    }

    /**
     * Converts Toon format string to JSON object.
     * @param {string} input 
     * @returns {Promise<Object>} JSON object
     */
    async convertFromToon(input) {
        // expect string input
        const jsonString = await adapterInstance.ConvertFromToon(input);
        return JSON.parse(jsonString);
    }

    // Aliases for compatibility if needed
    async convertToToonAsync(input) { return this.convertToToon(input); }
    async convertFromToonAsync(input) { return this.convertFromToon(input); }
}

module.exports = { ToonConverter };
