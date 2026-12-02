
// Get the calculator display
const display = document.getElementById("display");

// Add a value to the display
function appendValue(value) {

    if (display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear the display
function clearDisplay() {
    display.value = "0";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

// Calculate the result
function calculateResult() {

    try {
        // Only allow calculator characters
        const expression = display.value;

        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Evaluate the mathematical expression
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        // Check the result
        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = String(result);

    } catch (error) {

        display.value = "Error";

        setTimeout(() => {
            display.value = "0";
        }, 1200);
    }
}
