```javascript
const button = document.getElementById("change-color-btn");

function getRandomHexColor() {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return `#${randomColor.padStart(6, "0")}`;
}

button.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomHexColor();
});
