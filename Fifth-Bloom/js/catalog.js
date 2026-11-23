/* Renderiza os produtos de acordo com a página e ativa filtros e ordenação. */
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector("#products-grid");
    if (!grid || !window.FIFTH_PRODUCTS) return;

    const pageType = document.body.dataset.catalog || "all";
    const search = document.querySelector("#product-search");
    const sort = document.querySelector("#product-sort");
    const category = document.querySelector("#category-filter");

    function render() {
        let products = [...window.FIFTH_PRODUCTS];

        if (pageType === "launch") products = products.filter((product) => product.launch);
        if (pageType === "promotion") products = products.filter((product) => product.promotion);

        const term = (search?.value || "").toLowerCase().trim();
        if (term) products = products.filter((product) =>
            `${product.name} ${product.description}`.toLowerCase().includes(term)
        );

        if (category?.value) {
            products = products.filter((product) => product.category === category.value);
        }

        if (sort?.value === "price-asc") products.sort((a,b) => a.price - b.price);
        if (sort?.value === "price-desc") products.sort((a,b) => b.price - a.price);
        if (sort?.value === "discount") products.sort((a,b) => b.discount - a.discount);

        grid.innerHTML = "";

        products.forEach((product) => {
            const card = document.createElement("article");
            card.className = "product-tile";
            card.innerHTML = `
                <div class="product-image-wrap">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.discount ? `<span class="product-tag">${product.discount}% OFF</span>` : ""}
                </div>
                <div class="product-tile-content">
                    <span class="product-category">${product.category === "corpo" ? "CORPO" : "SKINCARE"}</span>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">${formatCurrency(product.price)}</div>
                    <button class="primary-button add-cart" type="button">Adicionar à sacola</button>
                </div>
            `;
            card.querySelector(".add-cart").addEventListener("click", () => addToCart(product.id));
            grid.appendChild(card);
        });

        const empty = document.querySelector("#no-products");
        if (empty) empty.hidden = products.length > 0;
        const count = document.querySelector("#product-count");
        if (count) count.textContent = `${products.length} ${products.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
    }

    [search, sort, category].filter(Boolean).forEach((control) => {
        control.addEventListener("input", render);
        control.addEventListener("change", render);
    });

    render();
});
