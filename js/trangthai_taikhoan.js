(function () {
    const SESSION_KEY = "current_user_showroom";
    const OLD_EMPLOYEE_SESSION_KEY = "employee_logged_in";

    function readJson(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
        catch (e) { return fallback; }
    }

    function getCurrentUser() {
        return readJson(SESSION_KEY, null) || readJson(OLD_EMPLOYEE_SESSION_KEY, null);
    }

    function escapeHtml(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function getInitials(nameOrEmail) {
        const text = String(nameOrEmail || "KH").trim();
        if (!text) return "KH";
        const words = text.split(/\s+/).filter(Boolean);
        if (words.length >= 2) return (words[0][0] + words[words.length - 1][0]).toUpperCase();
        return text.substring(0, 2).toUpperCase();
    }

    function isVipCustomer(user) {
        if (!user || user.role !== "customer") return false;
        if (user.isVip === true || user.vip === true) return true;

        const members = readJson("members_showroom", []);
        const email = String(user.email || "").trim().toLowerCase();
        const phone = String(user.phone || user.sdt || user.soDienThoai || "").trim();
        return members.some(m =>
            (email && String(m.email || "").trim().toLowerCase() === email) ||
            (phone && String(m.sdt || m.phone || m.soDienThoai || "").trim() === phone)
        );
    }

    function isLink(a, fileName) {
        const href = (a.getAttribute("href") || "").toLowerCase();
        return href.indexOf(fileName.toLowerCase()) !== -1;
    }

    function hideNavItem(a) {
        const li = a.closest("li");
        if (li) li.style.display = "none";
        else a.style.display = "none";
    }

    function showNavItem(a) {
        const li = a.closest("li");
        if (li) li.style.display = "";
        else a.style.display = "";
    }

    function logoutUser() {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(OLD_EMPLOYEE_SESSION_KEY);
        window.location.href = "dangnhap.html";
    }

    function injectAccountStyle() {
        if (document.getElementById("account-avatar-style")) return;
        const style = document.createElement("style");
        style.id = "account-avatar-style";
        style.textContent = `
            .account-avatar-box {
                position: relative !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                margin-left: 10px !important;
                width: 40px !important;
                height: 40px !important;
                flex: 0 0 auto !important;
            }
            .account-avatar-btn {
                width: 38px !important;
                height: 38px !important;
                min-width: 38px !important;
                min-height: 38px !important;
                max-width: 38px !important;
                max-height: 38px !important;
                border-radius: 50% !important;
                border: 2px solid #ffd17b !important;
                background: #fff4df !important;
                color: #4b2e1e !important;
                font-weight: 700 !important;
                font-size: 13px !important;
                line-height: 1 !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                overflow: hidden !important;
                cursor: pointer !important;
                padding: 0 !important;
                box-sizing: border-box !important;
                text-decoration: none !important;
                outline: none !important;
                box-shadow: none !important;
            }
            .account-avatar-btn img {
                width: 100% !important;
                height: 100% !important;
                border-radius: 50% !important;
                object-fit: cover !important;
                display: block !important;
            }
            .account-dropdown {
                display: none !important;
                position: absolute !important;
                right: 0 !important;
                top: 44px !important;
                min-width: 240px !important;
                background: #fff !important;
                color: #333 !important;
                border-radius: 12px !important;
                box-shadow: 0 8px 22px rgba(0,0,0,.22) !important;
                padding: 12px !important;
                z-index: 99999 !important;
                text-align: left !important;
                font-family: Arial, sans-serif !important;
            }
            .account-avatar-box:hover .account-dropdown,
            .account-avatar-box:focus-within .account-dropdown {
                display: block !important;
            }
            .account-dropdown:before {
                content: "";
                position: absolute;
                top: -10px;
                right: 9px;
                border-left: 9px solid transparent;
                border-right: 9px solid transparent;
                border-bottom: 10px solid #fff;
            }
            .account-name {
                font-weight: 700 !important;
                color: #4b2e1e !important;
                font-size: 15px !important;
                margin-bottom: 6px !important;
                white-space: normal !important;
                word-break: break-word !important;
            }
            .account-vip-text {
                color: #d08a00 !important;
                font-weight: 800 !important;
            }
            .account-info-row {
                font-size: 13px !important;
                color: #555 !important;
                margin: 4px 0 !important;
                line-height: 1.35 !important;
                word-break: break-word !important;
            }
            .account-info-row strong { color: #4b2e1e !important; }
            .account-dropdown-line {
                border-top: 1px solid #eee !important;
                margin: 10px 0 !important;
            }
            .account-logout-btn {
                width: 100% !important;
                display: block !important;
                border: 0 !important;
                border-radius: 8px !important;
                background: #4b2e1e !important;
                color: #fff !important;
                text-align: center !important;
                padding: 8px 10px !important;
                font-size: 14px !important;
                cursor: pointer !important;
            }
            .account-logout-btn:hover { background: #6b3e2a !important; }
        `;
        document.head.appendChild(style);
    }

    function buildAvatar(user) {
        injectAccountStyle();
        const box = document.createElement("div");
        box.className = "account-avatar-box";
        const name = user.name || user.ten || user.email || "Khách hàng";
        const email = user.email || "Chưa có email";
        const phone = user.phone || user.sdt || user.soDienThoai || "Chưa có số điện thoại";
        const img = user.avatar
            ? `<img src="${escapeHtml(user.avatar)}" alt="Avatar">`
            : `<span>${escapeHtml(getInitials(name))}</span>`;
        const vipText = isVipCustomer(user) ? " - VIP" : "";

        box.innerHTML = `
            <button type="button" class="account-avatar-btn" title="${escapeHtml(name)}">${img}</button>
            <div class="account-dropdown">
                <div class="account-name">${escapeHtml(name)}${vipText ? `<span class="account-vip-text">${vipText}</span>` : ""}</div>
                <div class="account-info-row"><strong>Email:</strong> ${escapeHtml(email)}</div>
                <div class="account-info-row"><strong>SĐT:</strong> ${escapeHtml(phone)}</div>
                <div class="account-dropdown-line"></div>
                <button type="button" class="account-logout-btn">Đăng xuất</button>
            </div>
        `;
        box.querySelector(".account-logout-btn").addEventListener("click", logoutUser);
        return box;
    }

    function findCartButton() {
        const links = Array.from(document.querySelectorAll("a[href]"));
        return links.find(a => isLink(a, "giohang.html")) || null;
    }


    function updateStaffManageLink(user) {
        document.querySelectorAll(".staff-manage-link-item").forEach(el => el.remove());
        if (!user || (user.role !== "admin" && user.role !== "employee")) return;

        const navLinks = Array.from(document.querySelectorAll(".navbar a[href]"));
        const maintenanceLink = navLinks.find(a => isLink(a, "tìm hiểu thêm.html") || isLink(a, "tìm hiểu thêm.html"));
        const contactLink = navLinks.find(a => isLink(a, "lienhe.html"));
        const targetLink = maintenanceLink || contactLink;
        if (!targetLink) return;

        const li = document.createElement("li");
        li.className = "nav-item staff-manage-link-item";
        li.innerHTML = `<a class="nav-link" href="nhanvien.html">Trang quản lý nhân viên</a>`;

        const targetLi = targetLink.closest("li");
        if (targetLi && targetLi.parentNode) {
            targetLi.insertAdjacentElement("afterend", li);
        } else {
            targetLink.insertAdjacentElement("afterend", li.querySelector("a"));
        }
    }

    function updateAccountUI() {
        injectAccountStyle();
        const user = getCurrentUser();
        const path = window.location.pathname.toLowerCase();

        if (path.endsWith("dangkythanhvien.html") && (!user || user.role !== "customer")) {
            alert("Vui lòng đăng nhập tài khoản khách hàng trước khi đăng ký thành viên VIP!");
            window.location.href = "dangnhap.html";
            return;
        }

        if ((path.endsWith("dangnhap.html") || path.endsWith("dangky.html")) && user) {
            window.location.href = (user.role === "admin" || user.role === "employee") ? "nhanvien.html" : "TrangChu.html";
            return;
        }

        document.querySelectorAll(".account-avatar-box").forEach(el => el.remove());
        updateStaffManageLink(user);

        const navLinks = document.querySelectorAll(".navbar a[href]");
        navLinks.forEach(a => {
            if (isLink(a, "dangkythanhvien.html")) {
                a.textContent = "Đăng ký thành viên VIP";
                if (user && user.role === "customer") showNavItem(a); else hideNavItem(a);
            }
            if (isLink(a, "dangnhap.html") || isLink(a, "dangky.html")) {
                if (user) hideNavItem(a); else showNavItem(a);
            }
        });

        if (user) {
            const avatar = buildAvatar(user);
            const cart = findCartButton();
            if (cart && cart.parentNode) {
                cart.insertAdjacentElement("afterend", avatar);
            } else {
                const nav = document.querySelector(".navbar .navbar-collapse") || document.querySelector(".navbar .container") || document.querySelector(".navbar");
                if (nav) nav.appendChild(avatar);
            }
        }
    }

    window.capNhatTrangThaiTaiKhoan = updateAccountUI;
    document.addEventListener("DOMContentLoaded", updateAccountUI);
    window.addEventListener("load", updateAccountUI);
})();
