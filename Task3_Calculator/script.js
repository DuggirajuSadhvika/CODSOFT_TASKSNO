
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperand.textContent = currentValue;

    if (operator !== null) {
        previousOperand.textContent = `${previousValue} ${getSymbol(operator)}`;
    } else {
        previousOperand.textContent = "";
    }
}

function getSymbol(op) {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "-") return "−";
    return op;
}

function appendNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else {
        if (currentValue.replace("-", "").length >= 12) return;
        currentValue += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;
    shouldResetScreen = true;

    updateDisplay();
}

function calculate() {
    if (operator === null || shouldResetScreen) return;

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    currentValue = String(Number(result.toPrecision(10)));
    previousValue = "";
    operator = null;
    shouldResetScreen = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}

function deleteNumber() {
    if (shouldResetScreen || currentValue === "Error") {
        currentValue = "0";
        shouldResetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0.";
        shouldResetScreen = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

function changeSign() {
    if (currentValue === "Error" || currentValue === "0") return;

    currentValue = currentValue.startsWith("-")
        ? currentValue.slice(1)
        : "-" + currentValue;

    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

actionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
        if (action === "decimal") addDecimal();
        if (action === "percentage") percentage();
        if (action === "sign") changeSign();
        if (action === "calculate") calculate();
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }

    if (event.key === ".") {
        addDecimal();
    }

    if (event.key === "%") {
        percentage();
    }
});

updateDisplay();
