const themeToggle = document.getElementById("theme-toggle");
const addButtons = document.querySelectorAll(".add-btn");
const clearBtn = document.getElementById("clear-btn");
const selectedCountEl = document.getElementById("selected-count");
const totalPriceEl = document.getElementById("total-price");
const cartListEl = document.getElementById("cart-list");
const navCountEl = document.getElementById("nav-count");
const navTotalEl = document.getElementById("nav-total");

let selectedCount = 0;
let totalPrice = 0;

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        themeToggle.textContent = document.body.classList.contains("dark")
            ? "Light Mode"
            : "Dark Mode";
    });
}

addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name || "Item";
        const price = Number(btn.dataset.price) || 0;

        selectedCount += 1;
        totalPrice += price;

        if (cartListEl) {
            const li = document.createElement("li");
            li.textContent = `${name} - $${price}`;
            cartListEl.appendChild(li);
        }

        if (selectedCountEl) {
            selectedCountEl.textContent = selectedCount;
        }

        if (totalPriceEl) {
            totalPriceEl.textContent = totalPrice;
            navCountEl.textContent = selectedCount;
            navTotalEl.textContent = totalPrice;
        }
    });
});

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        selectedCount = 0;
        totalPrice = 0;

        if (cartListEl) {
            cartListEl.innerHTML = "";
        }
        if (selectedCountEl) {
            selectedCountEl.textContent = "0";
        }
        if (totalPriceEl) {
            totalPriceEl.textContent = "0";
            navCountEl.textContent = "0";
            navTotalEl.textContent = "0";
        }
    });
}
