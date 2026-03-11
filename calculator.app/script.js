const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        // Clear all
        if (value === "AC") {
            currentInput = "";
            display.value = "";
        }

        // Delete last character
        else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }

        // Calculate result
        else if (value === "=") {
            try {
                currentInput = eval(currentInput).toString();
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }

        // Normal numbers/operators
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});