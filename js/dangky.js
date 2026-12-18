const CURRENT_USER_KEY_VIP = "current_user_showroom";
function getCurrentCustomerForVip() {
    try { return JSON.parse(localStorage.getItem(CURRENT_USER_KEY_VIP) || "null"); }
    catch (e) { return null; }
}
const currentCustomerForVip = getCurrentCustomerForVip();
if (!currentCustomerForVip || currentCustomerForVip.role !== "customer") {
    alert("Vui lòng đăng nhập tài khoản khách hàng trước khi đăng ký thành viên VIP!");
    window.location.href = "dangnhap.html";
} else {
    window.addEventListener("DOMContentLoaded", function () {
        const tenEl = document.getElementById("ten");
        const sdtEl = document.getElementById("sdt");
        const emailEl = document.getElementById("email");
        if (tenEl && !tenEl.value) tenEl.value = currentCustomerForVip.name || "";
        if (sdtEl && !sdtEl.value) sdtEl.value = currentCustomerForVip.phone || "";
        if (emailEl && !emailEl.value) emailEl.value = currentCustomerForVip.email || "";
    });
}

document.getElementById("form-cocoon").addEventListener("submit", function(e) {
    e.preventDefault();
    let hopLe = true;

    const truong = [
        { id: "ten", rule: v => v.trim() !== "" },
        { id: "sdt", rule: v => /^[0-9]{9,11}$/.test(v) },
        { id: "email", rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) }
    ];

    truong.forEach(t => {
        const el = document.getElementById(t.id);
        const nhom = el.parentElement;

        if (!t.rule(el.value)) {
            nhom.classList.add("loi");
            nhom.querySelector(".tb-loi").style.display = "block";
            hopLe = false;
        } else {
            nhom.classList.remove("loi");
            nhom.querySelector(".tb-loi").style.display = "none";
        }
    });

    if (hopLe) {
        const members = JSON.parse(localStorage.getItem("members_showroom") || "[]");
        const ten = document.getElementById("ten").value.trim();
        const sdt = document.getElementById("sdt").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const existed = members.find(m => String(m.email || "").toLowerCase() === email || String(m.sdt || "") === sdt);
        if (!existed) {
            members.push({ id: Date.now(), ten, sdt, email, ngayDangKy: new Date().toLocaleString("vi-VN") });
            localStorage.setItem("members_showroom", JSON.stringify(members));
        }

        // Đánh dấu tài khoản khách hàng hiện tại là VIP để avatar hiển thị "- VIP".
        const currentUser = getCurrentCustomerForVip();
        if (currentUser && currentUser.role === "customer") {
            currentUser.isVip = true;
            currentUser.name = currentUser.name || ten;
            currentUser.phone = currentUser.phone || sdt;
            currentUser.email = currentUser.email || email;
            localStorage.setItem(CURRENT_USER_KEY_VIP, JSON.stringify(currentUser));

            const customers = JSON.parse(localStorage.getItem("customers_showroom") || "[]");
            const customerIndex = customers.findIndex(c => String(c.email || "").toLowerCase() === String(email || "").toLowerCase());
            if (customerIndex >= 0) {
                customers[customerIndex].isVip = true;
                localStorage.setItem("customers_showroom", JSON.stringify(customers));
            }
        }

        window.location.href = "CamOn.html";
    }
});
