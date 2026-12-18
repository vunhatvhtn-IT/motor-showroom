# Web Quản Lý Cửa Hàng Bán Xe Máy (Motor Showroom)

Ứng dụng web tĩnh mô phỏng hệ thống bán hàng và quản lý cửa hàng xe máy, sử dụng `localStorage` của trình duyệt để lưu trữ và đồng bộ dữ liệu phía client (sản phẩm, giỏ hàng, đơn hàng, tài khoản khách hàng và nhân viên) mà không cần backend.

## Chức năng chính

### Dành cho Khách hàng
- **Xem & tìm kiếm xe**: Duyệt danh sách sản phẩm tại `sanpham.html` và xem chi tiết từng mẫu xe (`SP1.html` – `SP23.html`).
- **Giỏ hàng & đặt xe**: Thêm xe vào giỏ hàng (`giohang.html`), cập nhật số lượng và tiến hành đặt hàng/thanh toán (`ThanhToan.html`, `CamOn.html`).
- **Khuyến mãi & mã giảm giá**: Xem chương trình ưu đãi tại `khuyenmai.html` và áp dụng mã giảm giá khi thanh toán.
- **Tài khoản & thành viên VIP**: Đăng ký, đăng nhập (`dangky.html`, `dangnhap.html`) và đăng ký thành viên VIP (`dangkythanhvien.html`).
- **Thông tin & liên hệ**: Trang chủ (`TrangChu.html`), trang giới thiệu (`tìm hiểu thêm.html`) và liên hệ (`lienhe.html`).

### Dành cho Nhân viên / Admin
- **Đăng nhập / đăng ký nhân viên**: Quản lý phiên làm việc tại `dangnhap_nhanvien.html`, `dangky_nhanvien.html`.
- **Quản trị cửa hàng (`nhanvien.html`)**:
  - Quản lý đơn hàng.
  - Quản lý sản phẩm và kho hàng.
  - Thống kê doanh thu.
  - Phân quyền tài khoản nhân viên.

## Công nghệ sử dụng
- **HTML5** & **CSS3**
- **Bootstrap 5** (`css/bootstrap.min.css`, `js/bootstrap.bundle.min.js`)
- **JavaScript (ES6+)**
- **Web Storage API (`localStorage`)**

## Cấu trúc thư mục

```text
Nhom_New2/
├── TrangChu.html              # Trang chủ
├── sanpham.html               # Danh sách sản phẩm
├── SP1.html ... SP23.html     # Trang chi tiết từng sản phẩm (gồm Sp3.html)
├── giohang.html               # Giỏ hàng
├── ThanhToan.html             # Thanh toán & đặt xe
├── CamOn.html                 # Xác nhận sau khi đặt hàng
├── khuyenmai.html             # Khuyến mãi & mã giảm giá
├── lienhe.html                # Liên hệ
├── tìm hiểu thêm.html         # Thông tin giới thiệu thêm
├── dangky.html                # Đăng ký khách hàng
├── dangnhap.html              # Đăng nhập khách hàng
├── dangkythanhvien.html       # Đăng ký thành viên VIP
├── FormDky.html               # Biểu mẫu đăng ký
├── nhanvien.html              # Trang quản lý cho Nhân viên / Admin
├── dangnhap_nhanvien.html     # Đăng nhập nhân viên
├── dangky_nhanvien.html       # Đăng ký nhân viên
├── css/                       # Các file CSS giao diện & Bootstrap
├── js/                        # Xử lý logic (giỏ hàng, thanh toán, tài khoản, nhân viên...)
└── Images/                    # Hình ảnh sản phẩm, slide và thành viên
```

## Hướng dẫn chạy nhanh

1. Tải về hoặc clone repository:
   ```bash
   git clone https://github.com/vunhatvhtn-IT/motor-showroom.git
   ```
2. Mở thư mục dự án và mở trực tiếp file `TrangChu.html` bằng trình duyệt web, **hoặc** chạy qua tiện ích **Live Server** trên VS Code để có trải nghiệm ổn định nhất.
