const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const subtotalEl = document.getElementById("subtotal");
const discountEl = document.getElementById("discount");

let items = [];
let subtotal = 0;
let discount = 0;
// thẻ giảm giá 
const coupons = {
    "SALE10": 0.1,
    "GIAM20": 0.2,
    "FREESHIP": 0.05,
    "10DIEM": 1, //1 = 100% giảm giá
    "COCOONFAKE": 0.2, //0.2 = 20%
    "JOJO": 0.0001
};

// Lấy dữ liệu từ localStorage
if (localStorage.getItem("checkoutFromCart")) {
    items = JSON.parse(localStorage.getItem("cart")) || [];
    localStorage.removeItem("checkoutFromCart");
} else if (localStorage.getItem("buyNowItem")) {
    items = [JSON.parse(localStorage.getItem("buyNowItem"))];
    localStorage.removeItem("buyNowItem");
}

// Tự điền thông tin nếu khách hàng đã đăng nhập
const currentUser = JSON.parse(localStorage.getItem("current_user_showroom") || "null");
if (currentUser && currentUser.role === "customer") {
    const fullnameEl = document.getElementById("fullname");
    const phoneEl = document.getElementById("phone");
    if (fullnameEl) fullnameEl.value = currentUser.name || "";
    if (phoneEl) phoneEl.value = currentUser.phone || "";
}

// Hiển thị danh sách sản phẩm (có hình ảnh)
function renderCheckout() {
    checkoutItems.innerHTML = "";
    subtotal = 0;

    if (!items.length) {
        checkoutItems.innerHTML = `<li class="list-group-item text-muted">Chưa có sản phẩm thanh toán.</li>`;
    }

    items.forEach(item => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
      <div class="d-flex align-items-center">
        <img src="${item.image}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;margin-right:10px;border-radius:8px;">
        <div>
          <div>${item.name}</div>
          <small class="text-muted">Số lượng: ${item.quantity || 1}</small>
        </div>
      </div>
      <strong>${(Number(item.price || 0) * Number(item.quantity || 1)).toLocaleString()}₫</strong>
    `;
        checkoutItems.appendChild(li);
        subtotal += Number(item.price || 0) * Number(item.quantity || 1);
    });

    subtotalEl.textContent = subtotal.toLocaleString() + "₫";
    updateTotal();
}

function updateTotal() {
    const total = subtotal - discount;
    checkoutTotal.textContent = total.toLocaleString() + "₫";
    discountEl.textContent = discount > 0 ? `-${discount.toLocaleString()}₫` : "0₫";
}

// Áp dụng mã giảm giá
document.getElementById("apply-coupon").addEventListener("click", () => {
    const code = document.getElementById("coupon-code").value.trim().toUpperCase();
    if (coupons[code]) {
        discount = Math.round(subtotal * coupons[code]);
        alert(`Mã "${code}" được áp dụng. Giảm ${coupons[code] * 100}%`);
    } else {
        discount = 0;
        alert("Mã giảm giá không hợp lệ!");
    }
    updateTotal();
});

renderCheckout();

// Xử lý form đặt hàng
document.getElementById("checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!items.length) {
        alert("Chưa có sản phẩm để đặt hàng!");
        return;
    }

    const total = subtotal - discount;
    const orders = JSON.parse(localStorage.getItem("orders_showroom") || "[]");
    const order = {
        id: Date.now(),
        maDon: "DH" + Date.now(),
        customerId: currentUser && currentUser.role === "customer" ? currentUser.id : null,
        khachHang: document.getElementById("fullname").value.trim(),
        soDienThoai: document.getElementById("phone").value.trim(),
        diaChi: document.getElementById("address").value.trim(),
        phuongThucThanhToan: document.getElementById("payment-method").value,
        sanPham: items.map(item => ({
            name: item.name,
            price: Number(item.price || 0),
            quantity: Number(item.quantity || 1),
            image: item.image
        })),
        tamTinh: subtotal,
        giamGia: discount,
        tongTien: total,
        trangThai: "Chờ xác nhận",
        ngayDat: new Date().toLocaleString("vi-VN")
    };
    orders.push(order);
    localStorage.setItem("orders_showroom", JSON.stringify(orders));

    alert("Đặt hàng thành công! Đơn hàng đang chờ nhân viên xác nhận.");
    localStorage.removeItem("cart");
    window.location.href = "trangchu.html";
});
