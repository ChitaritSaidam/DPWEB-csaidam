const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right");

function isNonNegativeInteger(value) {
    const trimmed = value.trim();
    return /^\d+$/.test(trimmed);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = leftInput.value;
    const rightRaw = rightInput.value;
    const op = operatorSelect.value;

    if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
        alert("Error :(");
        return;
    }

    const left = Number(leftRaw.trim());
    const right = Number(rightRaw.trim());

    if ((op === "/" || op === "%") && right === 0) {
        alert("It's over 9000!");
        console.log("It's over 9000!");
        return;
    }

    let result;
    switch (op) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
        default:
            alert("Error :(");
            return;
    }

    alert(result);
    console.log(result);
});

setInterval(() => {
    alert("Please, use me...");
}, 30000);
