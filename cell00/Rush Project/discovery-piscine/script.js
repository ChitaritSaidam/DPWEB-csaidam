const cartListEl = document.getElementById("cart-list");

addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);

        selectedCount += 1;
        totalPrice += price;

        const li = document.createElement("li");
        li.textContent = `${name} - $${price}`;
        cartListEl.appendChild(li);

        selectedCountEl.textContent = selectedCount;
        totalPriceEl.textContent = totalPrice;
    });
});

clearBtn.addEventListener("click", () => {
    selectedCount = 0;
    totalPrice = 0;
    cartListEl.innerHTML = "";
    selectedCountEl.textContent = "0";
    totalPriceEl.textContent = "0";
});
