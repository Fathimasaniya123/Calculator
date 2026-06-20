const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expression = display.value;

        // Convert percentage (50% → 0.5)
        expression = expression.replace(/(\d+)%/g, "($1/100)");

        display.value = eval(expression);
    } catch {
        alert("Invalid Expression");
    }
}