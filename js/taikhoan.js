const CUSTOMER_KEY = "customers_showroom";
const EMPLOYEE_KEY = "employees_showroom";
const SESSION_KEY = "current_user_showroom";
const OLD_EMPLOYEE_SESSION_KEY = "employee_logged_in";

function getList(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}
function saveList(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}
function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
}
function seedAdminAccount() {
    const users = getList(EMPLOYEE_KEY);
    let admin = users.find(u => normalizeEmail(u.email) === "admin@showroom.vn");
    if (!admin) {
        users.push({
            id: Date.now(),
            name: "Quản trị showroom",
            email: "admin@showroom.vn",
            password: "1234",
            role: "admin",
            createdAt: new Date().toLocaleString("vi-VN")
        });
    } else {
        admin.role = "admin";
        admin.name = admin.name || "Quản trị showroom";
        admin.password = admin.password || "1234";
    }
    saveList(EMPLOYEE_KEY, users);
}
function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    if (user.role === "admin" || user.role === "employee") {
        localStorage.setItem(OLD_EMPLOYEE_SESSION_KEY, JSON.stringify(user));
    } else {
        localStorage.removeItem(OLD_EMPLOYEE_SESSION_KEY);
    }
}
function readAvatarFile(input, callback) {
    const file = input && input.files && input.files[0];
    if (!file) { callback(""); return; }
    const reader = new FileReader();
    reader.onload = function () { callback(reader.result || ""); };
    reader.onerror = function () { callback(""); };
    reader.readAsDataURL(file);
}
function getCurrentSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
    catch (e) { return null; }
}

seedAdminAccount();

const currentSession = getCurrentSession();
if (currentSession && (location.pathname.toLowerCase().endsWith("dangnhap.html") || location.pathname.toLowerCase().endsWith("dangky.html"))) {
    window.location.href = (currentSession.role === "admin" || currentSession.role === "employee") ? "nhanvien.html" : "TrangChu.html";
}

const registerForm = document.getElementById("customer-register-form");
if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const email = normalizeEmail(document.getElementById("customer-email").value);
        const password = document.getElementById("customer-password").value.trim();
        const avatarInput = document.getElementById("customer-avatar");

        const customers = getList(CUSTOMER_KEY);
        const employees = getList(EMPLOYEE_KEY);
        if (customers.some(u => normalizeEmail(u.email) === email) || employees.some(u => normalizeEmail(u.email) === email)) {
            alert("Email này đã tồn tại. Vui lòng dùng email khác!");
            return;
        }

        readAvatarFile(avatarInput, function(avatar) {
            const customer = { id: Date.now(), name, phone, email, password, avatar, role: "customer", createdAt: new Date().toLocaleString("vi-VN") };
            customers.push(customer);
            saveList(CUSTOMER_KEY, customers);
            saveSession({ id: customer.id, name: customer.name, email: customer.email, role: customer.role, phone: customer.phone, avatar: customer.avatar });
            alert("Đăng ký tài khoản khách hàng thành công!");
            window.location.href = "TrangChu.html";
        });
    });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const email = normalizeEmail(document.getElementById("login-email").value);
        const password = document.getElementById("login-password").value.trim();
        const employees = getList(EMPLOYEE_KEY).map(u => ({ ...u, role: u.role || "employee" }));
        const customers = getList(CUSTOMER_KEY).map(u => ({ ...u, role: "customer" }));
        const user = employees.find(u => normalizeEmail(u.email) === email && u.password === password)
            || customers.find(u => normalizeEmail(u.email) === email && u.password === password);

        if (!user) {
            alert("Email hoặc mật khẩu không đúng!");
            return;
        }

        saveSession({ id: user.id, name: user.name || user.ten || user.email, email: user.email, role: user.role, phone: user.phone || user.sdt || "", avatar: user.avatar || "" });
        if (user.role === "admin" || user.role === "employee") {
            window.location.href = "nhanvien.html";
        } else {
            alert("Đăng nhập thành công!");
            window.location.href = "TrangChu.html";
        }
    });
}
