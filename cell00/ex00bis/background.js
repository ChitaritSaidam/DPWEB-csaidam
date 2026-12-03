$(function () {
    function getRandomHexColor() {
        const randomColor = Math.floor(Math.random() * 16777215).toString(16);
        return `#${randomColor.padStart(6, "0")}`;
    }

    $("#change-color-btn").on("click", function () {
        $("body").css("background-color", getRandomHexColor());
    });
});
