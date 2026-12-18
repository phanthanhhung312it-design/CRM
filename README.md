# 1CRM – Customer Relationship Management

## 1. Giới thiệu

1CRM là prototype giao diện quản lý quan hệ khách hàng, hỗ trợ theo dõi khách hàng tiềm năng, khách hàng, cơ hội kinh doanh, báo giá và yêu cầu hỗ trợ. Các thay đổi demo được lưu trong trình duyệt bằng `localStorage`; dự án hiện chưa kết nối backend.

## 2. Chức năng chính

- **Dashboard (C00):** Tổng hợp KPI từ dữ liệu C01–C05, Pipeline theo giai đoạn, các hoạt động đã được ghi nhận và việc cần ưu tiên.
- **Lead Management (C01):** Theo dõi trạng thái, thông tin liên hệ và người phụ trách Lead.
- **Customer Management (C02):** Xem và quản lý hồ sơ khách hàng, trạng thái chăm sóc.
- **Opportunity Management (C03):** Theo dõi cơ hội, giá trị dự kiến và giai đoạn Pipeline.
- **Quotation Management (C04):** Tạo và cập nhật báo giá, theo dõi trạng thái, duyệt hoặc từ chối.
- **Support Management (C05):** Theo dõi Ticket, mức ưu tiên, người xử lý và trạng thái giải quyết.
- **Các khu vực khác:** C06 Marketing, C07 KPI doanh số, C08 OKR, C09 Tích hợp và C10 Cài đặt & RBAC.
- **Vai trò:** Giao diện mô phỏng các vai trò SALE, MGR và DIR. Đây không phải hệ thống xác thực/phân quyền bảo mật ở phía máy chủ.

Các page dùng chung giao diện và hỗ trợ tìm kiếm, lọc cùng các thao tác demo phù hợp với từng module. Mỗi module có chức năng khôi phục dữ liệu mẫu riêng.

## 3. Công nghệ sử dụng

- **Ngôn ngữ:** HTML5, CSS3 và JavaScript thuần.
- **Framework/thư viện:** Không sử dụng Bootstrap hoặc framework giao diện bên ngoài trong các page hiện tại.
- **Lưu trữ:** `localStorage` của trình duyệt.
- **Công cụ:** Visual Studio Code, Git và GitHub.
- **Chạy thử:** Có thể dùng Python để phục vụ các file tĩnh hoặc dùng tiện ích Live Server trong VS Code; Python không phải dependency của ứng dụng.

## 4. Giao diện hệ thống

Repository hiện chưa có ảnh chụp màn hình giao diện. Khi có ảnh, có thể lưu trong `docs/screenshots/` rồi nhúng tại đây, ví dụ:

```markdown
![Dashboard 1CRM](./docs/screenshots/dashboard.png)
```

## 5. Cài đặt và chạy dự án

1. Clone repository:

   ```bash
   git clone https://github.com/phanthanhhung312it-design/CRM.git
   cd CRM
   ```

2. Mở thư mục dự án bằng Visual Studio Code.
3. Chạy một static server từ thư mục dự án, ví dụ bằng Python:

   ```bash
   python -m http.server 8000
   ```

   Hoặc dùng Live Server trong VS Code.

4. Mở `http://localhost:8000/`. `index.html` sẽ chuyển đến Dashboard.

Hãy dùng cùng một origin (scheme, host và port) cho các page để chúng chia sẻ `localStorage`. Không mở trực tiếp bằng `file://`, vì trình duyệt có thể tách dữ liệu lưu trữ theo từng tệp.

## 6. Ghi chú

- Dữ liệu demo được lưu theo trình duyệt và origin hiện tại; không tự đồng bộ giữa máy tính hoặc hồ sơ trình duyệt khác.
- Nút **Khôi phục mẫu** của module khôi phục dữ liệu demo của module đó.
- Bộ chọn SALE/MGR/DIR và RBAC hiện chỉ mô phỏng giao diện; không thay thế xác thực hay kiểm soát quyền thực tế.
- Nhật ký Dashboard chỉ thể hiện các thao tác được ghi nhận; không suy diễn lịch sử cũ từ ngày cập nhật hoặc ngày dự kiến trong bản ghi.
