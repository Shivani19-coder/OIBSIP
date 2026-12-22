
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateDisplay() {
    display.value = currentInput;
}

function calculate() {
    const secondValue = parseFloat(currentInput);

    if (firstValue === null || operator === null) {
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = firstValue + secondValue;
            break;

        case "−":
            result = firstValue - secondValue;
            break;

        case "×":
            result = firstValue * secondValue;
            break;

        case "÷":
            if (secondValue === 0) {
                currentInput = "Cannot divide by zero";
                firstValue = null;
                operator = null;
                updateDisplay();
                return;
            }
            result = firstValue / secondValue;
            break;
    }

    currentInput = String(Number(result.toFixed(8)));
    firstValue = null;
    operator = null;
    waitingForSecondValue = true;
    updateDisplay();
}

function handleButton(value) {
    if (value >= "0" && value <= "9") {
        if (currentInput === "0" || waitingForSecondValue) {
            currentInput = value;
            waitingForSecondValue = false;
        } else {
            currentInput += value;
        }
    }

    else if (value === ".") {
        if (waitingForSecondValue) {
            currentInput = "0.";
            waitingForSecondValue = false;
        } else if (!currentInput.includes(".")) {
            currentInput += ".";
        }
    }

    else if (value === "C") {
        currentInput = "0";
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
    }

    else if (value === "DEL") {
        if (waitingForSecondValue) {
            currentInput = "0";
            waitingForSecondValue = false;
        } else {
            currentInput = currentInput.slice(0, -1) || "0";
        }
    }

    else if (["+", "−", "×", "÷"].includes(value)) {
        if (operator !== null && !waitingForSecondValue) {
            calculate();
        }

        firstValue = parseFloat(currentInput);
        operator = value;
        waitingForSecondValue = true;
    }

    else if (value === "=") {
        calculate();
    }

    updateDisplay();
}

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        handleButton(button.textContent.trim());
    });
});
