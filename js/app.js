const grid = document.getElementById("product-grid");
const modal = document.getElementById("product-modal");
const modalImage = document.getElementById("modal-image");

function renderProducts() {
  grid.innerHTML = products.map(product => `
    <article class="product-card" tabindex="0" role="button" aria-label="View ${product.name}" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.style.display='none'; this.parentElement.classList.add('image-missing');">
        <span class="view-label">VIEW DETAILS ↗</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description.slice(0, 125)}…</p>
        <span class="card-more">DISCOVER THE STORY ↗</span>
      </div>
    </article>
  `).join("");
}

function openProduct(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalImage.onerror = () => { modalImage.alt = product.name + " image unavailable"; };
  document.getElementById("modal-category").textContent = product.category;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-description").textContent = product.description;
  document.getElementById("modal-origin").textContent = product.origin;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-product-id]");
  if (card) openProduct(card.dataset.productId);
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-product-id]")) {
    event.preventDefault();
    openProduct(event.target.dataset.productId);
  }
});
modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close")) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("product-count").textContent = `${String(products.length).padStart(2, "0")} OBJECTS`;
renderProducts();
