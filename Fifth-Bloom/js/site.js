/*
  FIFTH BLOOM — INTERAÇÕES GERAIS
  Menu mobile, ano do rodapé e contagem do carrinho.
*/

document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector("#btn-menu");
    const menu = document.querySelector("#main-nav");

    if (menuButton && menu) {
        menuButton.addEventListener("click", () => {
            const opened = menu.classList.toggle("ativo");
            menuButton.setAttribute("aria-expanded", String(opened));
            menuButton.textContent = opened ? "Fechar ×" : "☰";
        });

        menu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                menu.classList.remove("ativo");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰";
            });
        });
    }

    const year = document.querySelector("#ano");
    if (year) year.textContent = new Date().getFullYear();

    updateCartCount();
});

function getCartItems() {
    try {
        return JSON.parse(localStorage.getItem("fifthBloomCart")) || [];
    } catch {
        return [];
    }
}

function saveCartItems(items) {
    localStorage.setItem("fifthBloomCart", JSON.stringify(items));
    updateCartCount();
}

function updateCartCount() {
    const count = getCartItems().reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach((element) => {
        element.textContent = count;
    });
}

function addToCart(productId) {
    const product = window.FIFTH_PRODUCTS?.find((item) => item.id === productId);
    if (!product) return;

    const items = getCartItems();
    const existing = items.find((item) => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        items.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartItems(items);
    alert(`${product.name} foi adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    saveCartItems(getCartItems().filter((item) => item.id !== productId));
    renderCart();
}

function changeCartQuantity(productId, change) {
    const items = getCartItems();
    const item = items.find((product) => product.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        saveCartItems(items.filter((product) => product.id !== productId));
    } else {
        saveCartItems(items);
    }
    renderCart();
}

function renderCart() {
    const container = document.querySelector("#cart-items");
    const totalElement = document.querySelector("#cart-total");
    const emptyMessage = document.querySelector("#cart-empty");
    if (!container || !totalElement || !emptyMessage) return;

    const items = getCartItems();
    container.innerHTML = "";
    emptyMessage.hidden = items.length > 0;

    let total = 0;

    items.forEach((item) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const article = document.createElement("article");
        article.className = "cart-item";
        article.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${formatCurrency(item.price)}</p>
                <div class="quantity-control">
                    <button type="button" aria-label="Diminuir quantidade">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" aria-label="Aumentar quantidade">+</button>
                </div>
            </div>
            <strong>${formatCurrency(subtotal)}</strong>
            <button class="remove-item" type="button">Remover</button>
        `;

        const buttons = article.querySelectorAll(".quantity-control button");
        buttons[0].addEventListener("click", () => changeCartQuantity(item.id, -1));
        buttons[1].addEventListener("click", () => changeCartQuantity(item.id, 1));
        article.querySelector(".remove-item").addEventListener("click", () => removeFromCart(item.id));
        container.appendChild(article);
    });

    totalElement.textContent = formatCurrency(total);
}

function formatCurrency(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
