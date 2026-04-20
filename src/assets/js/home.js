let display = document.getElementById("display");
let lastAnswer = "";
let shouldReset = false;

function append(value) {
    if (shouldReset) {
        display.value = "";
        shouldReset = false;
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(display.value);
        lastAnswer = result;
        display.value = result;
        shouldReset = true;
    } catch {
        display.value = "Error";
        shouldReset = true;
    }
}

function useAns() {
    display.value += lastAnswer;
}
