const themeToggle = document.getElementById("theme-toggle");
const addButtons = document.querySelectorAll(".add-btn");
const clearBtn = document.getElementById("clear-btn");
const selectedCountEl = document.getElementById("selected-count");
const totalPriceEl = document.getElementById("total-price");

let selectedCount = 0;
let totalPrice = 0;

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark")
        ? "Light Mode"
        : "Dark Mode";
});

addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const price = Number(btn.dataset.price);
        selectedCount += 1;
        totalPrice += price;
        selectedCountEl.textContent = selectedCount;
        totalPriceEl.textContent = totalPrice;
    });
});

clearBtn.addEventListener("click", () => {
    selectedCount = 0;
    totalPrice = 0;
    selectedCountEl.textContent = "0";
    totalPriceEl.textContent = "0";
});
