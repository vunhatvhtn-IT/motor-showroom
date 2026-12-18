const PRODUCT_KEY_CART = "products_showroom";
const PRODUCT_OVERRIDE_KEY_CART = "product_overrides_showroom";

const DEFAULT_PRODUCT_STOCK_MAP = [
    { id: "sp1", names: ["Honda Vision 2023", "Honda Vision 2023 Cao Cấp"], images: ["images/sanpham_1.png", "images/sanpham3.jpg"] },
    { id: "sp2", names: ["Yamaha Exciter 155 VVA"], images: ["images/sanpham_2.png", "images/hoahong.jpg"] },
    { id: "sp3", names: ["Honda SH 150i Cao Cấp"], images: ["images/sanpham_3.png", "images/tinhchatnghe.png"] },
    { id: "sp4", names: ["Honda Lead 125 Đặc Biệt"], images: ["images/sanpham_4.png"] },
    { id: "sp5", names: ["Yamaha Grande Hybrid"], images: ["images/sanpham_5.png"] },
    { id: "sp6", names: ["Honda Air Blade 160 ABS"], images: ["images/sanpham_6.png", "images/bodycafe.jpg"] },
    { id: "sp7", names: ["Vespa Sprint 125 ABS"], images: ["images/sanpham_7.png"] },
    { id: "sp8", names: ["Yamaha NVX 155 VVA"], images: ["images/sanpham_8.png"] },
    { id: "sp9", names: ["Honda Winner X Đặc Biệt"], images: ["images/sanpham_9.png"] },
    { id: "sp10", names: ["Piaggio Liberty 125", "Piaggio Liberty 125 ABS"], images: ["images/sanpham_10.png"] },
    { id: "sp11", names: ["Honda SH Mode 125", "Honda SH Mode 125 Cao Cấp"], images: ["images/sanpham_11.png"] },
    { id: "sp12", names: ["Yamaha Janus 125", "Yamaha Janus 125 Tiêu Chuẩn"], images: ["images/sanpham_12.png"] },
    { id: "sp13", names: ["Honda Vario 160"], images: ["images/sanpham_13.png"] },
    { id: "sp14", names: ["Vespa Primavera 125", "Vespa Primavera 125 ABS"], images: ["images/sanpham_14.png"] },
    { id: "sp15", names: ["Yamaha FreeGo 125", "Yamaha FreeGo 125 Tiêu Chuẩn"], images: ["images/sanpham_15.png"] },
    { id: "sp16", names: ["Honda PCX 160"], images: ["images/sanpham_16.png"] },
    { id: "sp17", names: ["Suzuki Burgman 125"], images: ["images/sanpham_17.png"] },
    { id: "sp18", names: ["Honda Super Cub C125"], images: ["images/sanpham_18.png"] },
    { id: "sp19", names: ["Yamaha MT-15"], images: ["images/sanpham_19.png"] },
    { id: "sp20", names: ["Honda CBR150R", "Honda CBR150R Thể Thao"], images: ["images/sanpham_20.png"] },
    { id: "sp21", names: ["Piaggio Medley 150", "Piaggio Medley 150 S ABS"], images: ["images/sanpham_21.png"] },
    { id: "sp22", names: ["Yamaha R15 V4"], images: ["images/sanpham_22.png"] },
    { id: "sp23", names: ["Honda Future 125 FI", "Honda Future 125 FI Cao Cấp"], images: ["images/sanpham_23.png"] }
];

function readCartArray(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch (e) {
        return [];
    }
}

function readCartObject(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "{}");
        return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch (e) {
        return {};
    }
}

function normalizeProductText(value) {
    return String(value || "").trim().toLowerCase();
}

function normalizeProductImage(value) {
    return String(value || "").trim().replace(/^\.\//, "").toLowerCase();
}

function isOutOfStockProduct(name, image) {
    const inputName = normalizeProductText(name);
    const inputImage = normalizeProductImage(image);

    const addedProducts = readCartArray(PRODUCT_KEY_CART);
    const addedMatch = addedProducts.find(product =>
        normalizeProductText(product.name) === inputName ||
        normalizeProductImage(product.image) === inputImage
    );
    if (addedMatch) return addedMatch.stock === "Hết hàng";

    const overrides = readCartObject(PRODUCT_OVERRIDE_KEY_CART);
    for (const item of DEFAULT_PRODUCT_STOCK_MAP) {
        const override = overrides[item.id];
        if (!override) continue;

        const names = item.names.map(normalizeProductText);
        if (override.name) names.push(normalizeProductText(override.name));

        const images = item.images.map(normalizeProductImage);
        if (override.image) images.push(normalizeProductImage(override.image));

        if (names.includes(inputName) || images.includes(inputImage)) {
            return override.stock === "Hết hàng";
        }
    }

    return false;
}

function showOutOfStockMessage() {
    alert("Xin lỗi quý khách, sản phẩm đã hết hàng.");
}

function themVaoGio(name, price, image) {
    if (isOutOfStockProduct(name, image)) {
        showOutOfStockMessage();
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let index = cart.findIndex(item => item.name === name);

    if (index >= 0) {
        cart[index].quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Hiện thông báo Bootstrap Toast
    const toast = document.createElement("div");
    toast.className = "toast align-items-center text-bg-success border-0 show position-fixed bottom-0 end-0 m-3";
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">Đã thêm vào giỏ hàng!</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

/*hàm mua ngay*/
function buyNow(name, price, image) {
    if (isOutOfStockProduct(name, image)) {
        showOutOfStockMessage();
        return;
    }

    const item = { name, price, image, quantity: 1 };
    localStorage.setItem("buyNowItem", JSON.stringify(item));
    window.location.href = "thanhtoan.html"; // Trang thanh toán
}
