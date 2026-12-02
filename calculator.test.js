
const test = require("node:test");
const assert = require("node:assert");

// Addition test
test("Addition: 5 + 3 = 8", () => {
    assert.strictEqual(5 + 3, 8);
});

// Subtraction test
test("Subtraction: 9 - 4 = 5", () => {
    assert.strictEqual(9 - 4, 5);
});

// Multiplication test
test("Multiplication: 6 * 7 = 42", () => {
    assert.strictEqual(6 * 7, 42);
});

// Division test
test("Division: 20 / 4 = 5", () => {
    assert.strictEqual(20 / 4, 5);
});

// Division by zero test
test("Division by zero is not a valid result", () => {
    assert.strictEqual(Number.isFinite(10 / 0), false);
});
