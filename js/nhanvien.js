const EMPLOYEE_KEY = "employees_showroom";
const CUSTOMER_KEY = "customers_showroom";
const SESSION_KEY = "current_user_showroom";
const OLD_SESSION_KEY = "employee_logged_in";
const ORDER_KEY = "orders_showroom";
const MEMBER_KEY = "members_showroom";
const PRODUCT_KEY = "products_showroom";
const PRODUCT_OVERRIDE_KEY = "product_overrides_showroom";

function getData(key) { return JSON.parse(localStorage.getItem(key) || "[]"); }
function setData(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
function money(value) { return Number(value || 0).toLocaleString("vi-VN") + "₫"; }
function normalizeEmail(email) { return String(email || "").trim().toLowerCase(); }


const DEFAULT_PRODUCTS = [
    { id: "sp1", name: "Honda Vision 2023", price: 32000000, image: "images/sanpham_1.png", description: "Thanh lịch, siêu tiết kiệm xăng.", stock: "Xe có sẵn", link: "sp1.html", isDefault: true },
    { id: "sp2", name: "Yamaha Exciter 155 VVA", price: 48000000, image: "images/sanpham_2.png", description: "Côn tay thể thao, bứt tốc mạnh mẽ.", stock: "Xe có sẵn", link: "sp2.html", isDefault: true },
    { id: "sp3", name: "Honda SH 150i Cao Cấp", price: 98500000, image: "images/sanpham_3.png", description: "Đẳng cấp Châu Âu, vận hành êm ái.", stock: "Xe có sẵn", link: "sp3.html", isDefault: true },
    { id: "sp4", name: "Honda Lead 125 Đặc Biệt", price: 42500000, image: "images/sanpham_4.png", description: "Cốp siêu rộng, tiện ích vượt trội.", stock: "Xe có sẵn", link: "sp4.html", isDefault: true },
    { id: "sp5", name: "Yamaha Grande Hybrid", price: 49000000, image: "images/sanpham_5.png", description: "Động cơ Hybrid trợ lực, nhẹ nhàng.", stock: "Xe có sẵn", link: "sp5.html", isDefault: true },
    { id: "sp6", name: "Honda Air Blade 160 ABS", price: 56000000, image: "images/sanpham_6.png", description: "Uy lực thể thao, bứt tốc mạnh mẽ.", stock: "Xe có sẵn", link: "sp6.html", isDefault: true },
    { id: "sp7", name: "Vespa Sprint 125 ABS", price: 82000000, image: "images/sanpham_7.png", description: "Thiết kế cổ điển, đậm chất Ý.", stock: "Xe có sẵn", link: "sp7.html", isDefault: true },
    { id: "sp8", name: "Yamaha NVX 155 VVA", price: 55000000, image: "images/sanpham_8.png", description: "Hầm hố nam tính, kết nối Y-Connect.", stock: "Xe có sẵn", link: "sp8.html", isDefault: true },
    { id: "sp9", name: "Honda Winner X Đặc Biệt", price: 46000000, image: "images/sanpham_9.png", description: "Động cơ DOHC 6 số, bứt tốc đỉnh cao.", stock: "Xe có sẵn", link: "sp9.html", isDefault: true },
    { id: "sp10", name: "Piaggio Liberty 125", price: 39500000, image: "images/sanpham_10.png", description: "Cá tính, năng động, an toàn ABS.", stock: "Xe có sẵn", link: "sp10.html", isDefault: true },
    { id: "sp11", name: "Honda SH Mode 125", price: 63500000, image: "images/sanpham_11.png", description: "Sành điệu, thanh lịch cho phái nữ.", stock: "Xe có sẵn", link: "sp11.html", isDefault: true },
    { id: "sp12", name: "Yamaha Janus 125", price: 28500000, image: "images/sanpham_12.png", description: "Trẻ trung, linh hoạt trong đô thị.", stock: "Xe có sẵn", link: "sp12.html", isDefault: true },
    { id: "sp13", name: "Honda Vario 160", price: 51990000, image: "images/sanpham_13.png", description: "Phong cách thể thao, động cơ uy lực.", stock: "Xe có sẵn", link: "sp13.html", isDefault: true },
    { id: "sp14", name: "Vespa Primavera 125", price: 79000000, image: "images/sanpham_14.png", description: "Biểu tượng thời trang Ý vượt thời gian.", stock: "Xe có sẵn", link: "sp14.html", isDefault: true },
    { id: "sp15", name: "Yamaha FreeGo 125", price: 30500000, image: "images/sanpham_15.png", description: "Tiện lợi, tối đa hóa không gian trải nghiệm.", stock: "Xe có sẵn", link: "sp15.html", isDefault: true },
    { id: "sp16", name: "Honda PCX 160", price: 89000000, image: "images/sanpham_16.png", description: "Trường phái thiết kế Cruiser sang trọng.", stock: "Xe có sẵn", link: "sp16.html", isDefault: true },
    { id: "sp17", name: "Suzuki Burgman 125", price: 49500000, image: "images/sanpham_17.png", description: "Bền bỉ, cảm giác lái thể thao vững chắc.", stock: "Xe có sẵn", link: "sp17.html", isDefault: true },
    { id: "sp18", name: "Honda Super Cub C125", price: 86990000, image: "images/sanpham_18.png", description: "Huyền thoại hồi sinh, cổ điển sang trọng.", stock: "Xe có sẵn", link: "sp18.html", isDefault: true },
    { id: "sp19", name: "Yamaha MT-15", price: 69000000, image: "images/sanpham_19.png", description: "Naked bike thể thao, làm chủ đường phố.", stock: "Xe có sẵn", link: "sp19.html", isDefault: true },
    { id: "sp20", name: "Honda CBR150R", price: 72500000, image: "images/sanpham_20.png", description: "Sportbike 150cc linh hoạt và siêu uy lực.", stock: "Xe có sẵn", link: "sp20.html", isDefault: true },
    { id: "sp21", name: "Piaggio Medley 150", price: 95000000, image: "images/sanpham_21.png", description: "Tối ưu không gian, công nghệ phanh đỉnh cao.", stock: "Xe có sẵn", link: "sp21.html", isDefault: true },
    { id: "sp22", name: "Yamaha R15 V4", price: 78000000, image: "images/sanpham_22.png", description: "Gen siêu mô tô, thiết kế khí động học.", stock: "Xe có sẵn", link: "sp22.html", isDefault: true },
    { id: "sp23", name: "Honda Future 125 FI", price: 31000000, image: "images/sanpham_23.png", description: "Tiết kiệm nhiên liệu, bền bỉ qua năm tháng.", stock: "Xe có sẵn", link: "sp23.html", isDefault: true }
];
function getProductOverrides() {
    const raw = localStorage.getItem(PRODUCT_OVERRIDE_KEY);
    if (!raw) return {};
    try {
        const data = JSON.parse(raw);
        return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch (e) {
        return {};
    }
}

function setProductOverrides(data) { localStorage.setItem(PRODUCT_OVERRIDE_KEY, JSON.stringify(data)); }

function getAllProducts() {
    const overrides = getProductOverrides();
    const defaultProducts = DEFAULT_PRODUCTS.map(p => ({ ...p, ...(overrides[p.id] || {}), isDefault: true }));
    return defaultProducts.concat(getData(PRODUCT_KEY).map(p => ({ ...p, isDefault: false })));
}

function seedAdmin() {
    const employees = getData(EMPLOYEE_KEY);
    let admin = employees.find(e => normalizeEmail(e.email) === "admin@showroom.vn");
    if (!admin) {
        employees.push({ id: 1, name: "Quản trị showroom", email: "admin@showroom.vn", password: "1234", role: "admin", createdAt: new Date().toLocaleString("vi-VN") });
    } else {
        admin.role = "admin";
        admin.name = admin.name || "Quản trị showroom";
        admin.password = admin.password || "1234";
    }
    employees.forEach(e => { if (!e.role) e.role = normalizeEmail(e.email) === "admin@showroom.vn" ? "admin" : "employee"; });
    setData(EMPLOYEE_KEY, employees);
}
seedAdmin();

function getCurrentUser() {
    let session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!session) session = JSON.parse(localStorage.getItem(OLD_SESSION_KEY) || "null");
    return session;
}

function requireLogin() {
    if (!document.body.classList.contains("employee-dashboard")) return;
    const session = getCurrentUser();
    if (!session || (session.role !== "admin" && session.role !== "employee")) {
        window.location.href = "dangnhap.html";
        return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.setItem(OLD_SESSION_KEY, JSON.stringify(session));
    const nameEl = document.getElementById("employee-current-name");
    if (nameEl) nameEl.textContent = `${session.name || session.email} (${session.role === "admin" ? "Admin" : "Nhân viên"})`;
    const adminAreas = document.querySelectorAll(".admin-only");
    adminAreas.forEach(el => el.style.display = session.role === "admin" ? "" : "none");
}

function logoutEmployee() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(OLD_SESSION_KEY);
    window.location.href = "dangnhap.html";
}

function renderOrders() {
    const tbody = document.getElementById("orders-body");
    if (!tbody) return;
    const orders = getData(ORDER_KEY);
    const session = getCurrentUser();
    const isAdmin = session && session.role === "admin";
    if (!orders.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted">Chưa có đơn hàng.</td></tr>`;
        return;
    }
    tbody.innerHTML = orders.map((order, index) => `
        <tr>
            <td>${order.maDon || order.id || ""}</td>
            <td>${order.khachHang || order.fullname || ""}</td>
            <td>${order.soDienThoai || order.phone || ""}</td>
            <td>${(order.sanPham || order.items || []).map(p => `${p.name || p.ten || "Sản phẩm"} x${p.quantity || p.soLuong || 1}`).join("<br>")}</td>
            <td>${money(order.tongTien || order.total)}</td>
            <td>${order.ngayDat || order.createdAt || ""}</td>
            <td class="${order.trangThai === 'Đã xác nhận' ? 'status-ok' : order.trangThai === 'Đã hủy' ? 'status-cancel' : 'status-wait'}">${order.trangThai || "Chờ xác nhận"}</td>
            <td>
                <button class="btn btn-sm btn-success mb-1" onclick="confirmOrder(${index})">Xác nhận</button>
                <button class="btn btn-sm btn-outline-danger mb-1" onclick="cancelOrder(${index})">Hủy</button>
                ${isAdmin ? `<button class="btn btn-sm btn-danger mb-1" onclick="deleteOrder(${index})">Xóa</button>` : ""}
            </td>
        </tr>`).join("");
}

function confirmOrder(index) {
    const orders = getData(ORDER_KEY);
    if (orders[index]) orders[index].trangThai = "Đã xác nhận";
    setData(ORDER_KEY, orders);
    renderOrders(); renderRevenue();
}

function cancelOrder(index) {
    const orders = getData(ORDER_KEY);
    if (orders[index]) orders[index].trangThai = "Đã hủy";
    setData(ORDER_KEY, orders);
    renderOrders(); renderRevenue();
}

function deleteOrder(index) {
    const session = getCurrentUser();
    if (!session || session.role !== "admin") {
        alert("Chỉ tài khoản admin được xóa đơn hàng!");
        return;
    }
    if (!confirm("Xóa đơn hàng này?")) return;
    const orders = getData(ORDER_KEY);
    orders.splice(index, 1);
    setData(ORDER_KEY, orders);
    renderOrders();
    renderRevenue();
}

function renderMembers() {
    const tbody = document.getElementById("members-body");
    if (!tbody) return;
    const members = getData(MEMBER_KEY);
    if (!members.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Chưa có khách hàng đăng ký thành viên.</td></tr>`;
        return;
    }
    tbody.innerHTML = members.map((m, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${m.ten || m.name || ""}</td>
            <td>${m.sdt || m.phone || ""}</td>
            <td>${m.email || ""}</td>
            <td>${m.ngayDangKy || m.createdAt || ""}</td>
            <td><button class="btn btn-sm btn-danger" onclick="deleteMember(${i})">Xóa</button></td>
        </tr>
    `).join("");
}

function renderCustomers() {
    const tbody = document.getElementById("customers-body");
    if (!tbody) return;
    const customers = getData(CUSTOMER_KEY);
    if (!customers.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Chưa có tài khoản khách hàng.</td></tr>`;
        return;
    }
    tbody.innerHTML = customers.map((c, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${c.name || ""}</td>
            <td>${c.phone || ""}</td>
            <td>${c.email || ""}</td>
            <td>${c.createdAt || ""}</td>
            <td><button class="btn btn-sm btn-danger" onclick="deleteCustomer(${i})">Xóa</button></td>
        </tr>
    `).join("");
}

function deleteMember(index) {
    if (!confirm("Xóa khách hàng thành viên này?")) return;
    const members = getData(MEMBER_KEY);
    members.splice(index, 1);
    setData(MEMBER_KEY, members);
    renderMembers();
}

function deleteCustomer(index) {
    if (!confirm("Xóa tài khoản khách hàng này?")) return;
    const customers = getData(CUSTOMER_KEY);
    customers.splice(index, 1);
    setData(CUSTOMER_KEY, customers);
    renderCustomers();
}

function renderEmployees() {
    const tbody = document.getElementById("employees-body");
    if (!tbody) return;
    const employees = getData(EMPLOYEE_KEY);
    tbody.innerHTML = employees.map((e, i) => `
        <tr>
            <td>${i + 1}</td><td>${e.name || ""}</td><td>${e.email || ""}</td><td>${e.role === "admin" ? "Admin" : "Nhân viên"}</td><td>${e.createdAt || ""}</td>
            <td>${e.role === "admin" ? "Không thể xóa" : `<button class="btn btn-sm btn-danger" onclick="deleteEmployee(${i})">Xóa</button>`}</td>
        </tr>
    `).join("");
}

function renderRevenue() {
    const totalEl = document.getElementById("revenue-total");
    const countEl = document.getElementById("revenue-count");
    const pendingEl = document.getElementById("pending-count");
    if (!totalEl) return;
    const orders = getData(ORDER_KEY);
    const confirmed = orders.filter(o => o.trangThai === "Đã xác nhận");
    const revenue = confirmed.reduce((sum, o) => sum + Number(o.tongTien || o.total || 0), 0);
    totalEl.textContent = money(revenue);
    countEl.textContent = confirmed.length;
    pendingEl.textContent = orders.filter(o => !o.trangThai || o.trangThai === "Chờ xác nhận").length;
}

function renderProducts() {
    const tbody = document.getElementById("products-body");
    if (!tbody) return;
    const products = getAllProducts();
    if (!products.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">Chưa có xe trong danh sách hiện tại.</td></tr>`;
        return;
    }
    tbody.innerHTML = products.map((p, i) => {
        const customIndex = i - DEFAULT_PRODUCTS.length;
        const editKey = p.isDefault ? `default:${p.id}` : `custom:${customIndex}`;
        const actionHtml = p.isDefault
            ? `<button class="btn btn-sm btn-warning mb-1" onclick="editProduct('${editKey}')">Sửa</button>`
            : `<button class="btn btn-sm btn-warning mb-1" onclick="editProduct('${editKey}')">Sửa</button>
               <button class="btn btn-sm btn-danger mb-1" onclick="deleteProduct(${customIndex})">Xóa</button>`;
        return `
        <tr>
            <td>${i + 1}</td>
            <td><img src="${p.image || 'images/sanpham_1.png'}" onerror="this.src='images/sanpham_1.png'"></td>
            <td>${p.name}</td>
            <td>${money(p.price)}</td>
            <td><span class="badge ${p.stock === 'Hết hàng' ? 'bg-danger' : 'bg-success'}">${p.stock || 'Xe có sẵn'}</span></td>
            <td>${p.description || ""}</td>
            <td>${actionHtml}</td>
        </tr>`;
    }).join("");
}

const productForm = document.getElementById("product-form");
if (productForm) {
    productForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const products = getData(PRODUCT_KEY);
        const editKey = document.getElementById("product-index").value;
        const productData = {
            name: document.getElementById("product-name").value.trim(),
            price: Number(document.getElementById("product-price").value),
            image: document.getElementById("product-image").value.trim() || "images/sanpham_1.png",
            stock: document.getElementById("product-stock").value || "Xe có sẵn",
            description: document.getElementById("product-description").value.trim()
        };

        if (!productData.name || !productData.price) {
            alert("Vui lòng nhập đầy đủ tên xe và giá xe!");
            return;
        }

        if (editKey.startsWith("default:")) {
            const productId = editKey.split(":")[1];
            const overrides = getProductOverrides();
            overrides[productId] = { ...(overrides[productId] || {}), ...productData };
            setProductOverrides(overrides);
        } else if (editKey.startsWith("custom:")) {
            const index = Number(editKey.split(":")[1]);
            if (products[index]) {
                products[index] = { ...products[index], ...productData };
            }
            setData(PRODUCT_KEY, products);
        } else {
            products.push({ id: Date.now(), ...productData });
            setData(PRODUCT_KEY, products);
        }

        productForm.reset();
        document.getElementById("product-index").value = "";
        document.getElementById("product-submit").textContent = "Thêm xe";
        renderProducts();
        alert("Đã lưu thông tin xe!");
    });
}

const employeeForm = document.getElementById("employee-create-form");
if (employeeForm) {
    employeeForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const session = getCurrentUser();
        if (!session || session.role !== "admin") { alert("Chỉ tài khoản admin được cấp tài khoản nhân viên!"); return; }
        const name = document.getElementById("new-employee-name").value.trim();
        const email = normalizeEmail(document.getElementById("new-employee-email").value);
        const password = document.getElementById("new-employee-password").value.trim();
        const employees = getData(EMPLOYEE_KEY);
        const customers = getData(CUSTOMER_KEY);
        if (employees.some(e => normalizeEmail(e.email) === email) || customers.some(c => normalizeEmail(c.email) === email)) {
            alert("Email này đã tồn tại!");
            return;
        }
        employees.push({ id: Date.now(), name, email, password, role: "employee", createdAt: new Date().toLocaleString("vi-VN") });
        setData(EMPLOYEE_KEY, employees);
        employeeForm.reset();
        renderEmployees();
        alert("Đã cấp tài khoản nhân viên!");
    });
}

function deleteEmployee(index) {
    const session = getCurrentUser();
    if (!session || session.role !== "admin") { alert("Chỉ admin được xóa tài khoản nhân viên!"); return; }
    const employees = getData(EMPLOYEE_KEY);
    if (!employees[index] || employees[index].role === "admin") return;
    if (!confirm("Xóa tài khoản nhân viên này?")) return;
    employees.splice(index, 1);
    setData(EMPLOYEE_KEY, employees);
    renderEmployees();
}

function editProduct(editKey) {
    let product = null;
    if (String(editKey).startsWith("default:")) {
        const productId = String(editKey).split(":")[1];
        product = getAllProducts().find(p => p.id === productId);
    } else if (String(editKey).startsWith("custom:")) {
        const index = Number(String(editKey).split(":")[1]);
        product = getData(PRODUCT_KEY)[index];
    } else {
        // Tương thích dữ liệu cũ: nếu còn truyền số index thì xem là xe nhân viên thêm.
        product = getData(PRODUCT_KEY)[Number(editKey)];
        editKey = `custom:${editKey}`;
    }
    if (!product) return;
    document.getElementById("product-index").value = editKey;
    document.getElementById("product-name").value = product.name || "";
    document.getElementById("product-price").value = product.price || 0;
    document.getElementById("product-image").value = product.image || "";
    document.getElementById("product-description").value = product.description || "";
    document.getElementById("product-stock").value = product.stock || "Xe có sẵn";
    document.getElementById("product-submit").textContent = "Cập nhật xe";
    document.getElementById("product-form").scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteProduct(index) {
    if (!confirm("Xóa xe này?")) return;
    const products = getData(PRODUCT_KEY);
    products.splice(index, 1);
    setData(PRODUCT_KEY, products);
    renderProducts();
}

requireLogin();
renderOrders();
renderMembers();
renderCustomers();
renderRevenue();
renderProducts();
renderEmployees();
