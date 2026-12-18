(function () {
    const PRODUCT_KEY = "products_showroom";
    const PRODUCT_OVERRIDE_KEY = "product_overrides_showroom";

    const defaultProductIds = [
        "sp1", "sp2", "sp3", "sp4", "sp5", "sp6", "sp7", "sp8", "sp9", "sp10",
        "sp11", "sp12", "sp13", "sp14", "sp15", "sp16", "sp17", "sp18", "sp19", "sp20",
        "sp21", "sp22", "sp23"
    ];

    function readArray(key) {
        try { return JSON.parse(localStorage.getItem(key) || "[]"); }
        catch (e) { return []; }
    }

    function readObject(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "{}");
            return data && typeof data === "object" && !Array.isArray(data) ? data : {};
        } catch (e) {
            return {};
        }
    }

    function formatMoney(value) {
        return Number(value || 0).toLocaleString("vi-VN") + " ₫";
    }

    function escapeJsText(value) {
        return String(value || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " ");
    }

    function updateDefaultProducts() {
        const overrides = readObject(PRODUCT_OVERRIDE_KEY);
        const boxes = Array.from(document.querySelectorAll(".product-container .product-box:not(.product-box-nhanvien)"));

        defaultProductIds.forEach((id, index) => {
            const product = overrides[id];
            const box = boxes[index];
            if (!product || !box) return;

            const img = box.querySelector(".product-image img");
            const name = box.querySelector(".product-info h3");
            const desc = box.querySelector(".product-info p");
            const price = box.querySelector(".price .new");
            const addBtn = box.querySelector(".btn-add-cart");
            const buyBtn = box.querySelector(".btn-buy-now");

            if (img) {
                img.src = product.image || img.src;
                img.alt = product.name || img.alt;
            }
            if (name) name.textContent = product.name || name.textContent;
            if (desc) desc.textContent = product.description || "";
            if (price) price.textContent = formatMoney(product.price);

            const safeName = escapeJsText(product.name || "Sản phẩm");
            const safeImage = escapeJsText(product.image || "images/sanpham_1.png");
            const safePrice = Number(product.price || 0);
            if (addBtn) addBtn.setAttribute("onclick", `themVaoGio('${safeName}', ${safePrice}, '${safeImage}')`);
            if (buyBtn) buyBtn.setAttribute("onclick", `buyNow('${safeName}', ${safePrice}, '${safeImage}')`);
        });
    }

    function renderAddedProducts() {
        const products = readArray(PRODUCT_KEY);
        if (!products.length) return;

        const productContainer = document.querySelector(".product-container");
        if (!productContainer) return;

        products.forEach(product => {
            const safeName = escapeJsText(product.name || "Sản phẩm");
            const safeImage = escapeJsText(product.image || "images/sanpham_1.png");
            const price = Number(product.price || 0);
            const box = document.createElement("div");
            box.className = "product-box product-box-nhanvien";
            box.innerHTML = `
                <div class="product-image">
                    <img src="${product.image || 'images/sanpham_1.png'}" alt="${product.name || 'Sản phẩm'}">
                </div>
                <div class="product-info">
                    <h3>${product.name || ''}</h3>
                    <p>${product.description || ''}</p>
                    <div class="price"><p class="new">${formatMoney(price)}</p></div>
                </div>
                <div class="product-buttons">
                    <button class="btn-add-cart add-cart" onclick="themVaoGio('${safeName}', ${price}, '${safeImage}')">Thêm vào giỏ hàng</button>
                    <button class="btn-buy-now" onclick="buyNow('${safeName}', ${price}, '${safeImage}')">Mua ngay</button>
                </div>`;
            productContainer.appendChild(box);
        });
    }

    updateDefaultProducts();
    renderAddedProducts();
})();
