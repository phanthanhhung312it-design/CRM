# 1CRM · CRM Prototype

Bản prototype front-end gồm các màn hình CRM cho bán hàng, chăm sóc khách hàng, marketing, KPI, OKR, tích hợp và RBAC; vai trò và phạm vi quyền được mô phỏng trên giao diện.

Các page dùng chung giao diện, có dữ liệu minh họa, KPI, tìm kiếm, lọc và thao tác tạo, sửa, xóa bản ghi; các nghiệp vụ như duyệt báo giá, xử lý ticket và tạm dừng chiến dịch cũng có thể thao tác. Dashboard hỗ trợ tạo nhanh Lead; C07 hỗ trợ quản lý mục tiêu theo nhóm. Trình duyệt lưu thay đổi bằng `localStorage`; mỗi module có nút **Khôi phục mẫu**. Đây vẫn là prototype, chưa kết nối backend và dữ liệu chỉ có trên trình duyệt đang dùng.

## Chạy thử

Mở [trang chủ](./index.html) hoặc [C00 Dashboard](./c00-dashboard.html) để vào CRM. Trang chủ tự chuyển đến Dashboard. [C04](./c04-orders.html) là màn hình mẫu cho báo giá, đơn hàng và phê duyệt.

## Tệp chính

- `index.html` — chuyển hướng đến Dashboard để giữ trang chủ GitHub Pages hoạt động.
- `crm-pages.js` — giao diện và tương tác dùng chung cho các page C00-C03, C05-C10.
- `crm-logo.svg` — logo và favicon dùng chung cho toàn bộ trang.
- `c00-dashboard.html`, `c01-leads.html`, `c02-customers.html`, `c03-pipeline.html`, `c05-support.html`, `c06-marketing.html`, `c07-reports.html`, `c08-okr.html`, `c09-integrations.html`, `c10-settings.html` — các page CRM.
- `c04-orders.html` — module C04 quản lý báo giá, đơn hàng và phê duyệt.
