
// Small interactions for this front-end learning prototype.
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (toggle && navLinks) {
  toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}

// Menu category filters.
document.querySelectorAll(".menu-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".menu-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".product-card[data-category]").forEach(card => {
      card.hidden = tab.dataset.filter !== "all" && card.dataset.category !== tab.dataset.filter;
    });
  });
});

// Demo shopping bag: it updates the count but does not place real orders.
let bag = [];
const bagCount = document.getElementById("bagCount");
const cartStatus = document.getElementById("cartStatus");
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    bag.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    const total = bag.reduce((sum, item) => sum + item.price, 0);
    if (bagCount) bagCount.textContent = `Your bag · ${bag.length}`;
    if (cartStatus) {
      cartStatus.hidden = false;
      cartStatus.textContent = `${bag.length} item(s) · Rs. ${total.toLocaleString("en-PK")}`;
    }
  });
});
