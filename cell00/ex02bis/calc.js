$(function () {
    function isNonNegativeInteger(value) {
        const trimmed = value.trim();
        return /^\d+$/.test(trimmed);
    }

    $("#calc-form").on("submit", function (event) {
        event.preventDefault();

        const leftRaw = $("#left").val();
        const rightRaw = $("#right").val();
        const op = $("#operator").val();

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

    setInterval(function () {
        alert("Please, use me...");
    }, 30000);
});
