# 1CRM · Phác thảo Sitemap & Template

Bản prototype front-end mô tả sitemap CRM, phạm vi phân quyền theo vai trò và các màn hình mẫu cho quy trình bán hàng, chăm sóc khách hàng và marketing.

Các page còn lại dùng chung giao diện, có dữ liệu minh họa, KPI, tìm kiếm, lọc trạng thái và thao tác demo. Dữ liệu hiện chạy phía trình duyệt, chưa kết nối backend.

## Chạy thử

Mở [trang chủ](./index.html) hoặc [C00 Dashboard](./c00-dashboard.html) để vào CRM. Trang chủ tự chuyển đến Dashboard; sitemap cũ đã được bỏ. [C04](./c04-orders.html) là template được chọn để minh họa.

## Live Demo

- [Mở Dashboard CRM](https://phanthanhhung312it-design.github.io/CRM/)
- [Mở Lead](https://phanthanhhung312it-design.github.io/CRM/c01-leads.html)
- [Mở Khách hàng](https://phanthanhhung312it-design.github.io/CRM/c02-customers.html)
- [Mở Cơ hội & Pipeline](https://phanthanhhung312it-design.github.io/CRM/c03-pipeline.html)
- [Mở C04 · Báo giá & Đơn hàng](https://phanthanhhung312it-design.github.io/CRM/c04-orders.html)
- [Mở Ticket hỗ trợ](https://phanthanhhung312it-design.github.io/CRM/c05-support.html)
- [Mở Marketing](https://phanthanhhung312it-design.github.io/CRM/c06-marketing.html)
- [Mở C07 · KPI Doanh số](https://phanthanhhung312it-design.github.io/CRM/c07-reports.html)
- [Mở C08 · Mục tiêu OKR](https://phanthanhhung312it-design.github.io/CRM/c08-okr.html)
- [Mở C09 · Tích hợp & Kết nối](https://phanthanhhung312it-design.github.io/CRM/c09-integrations.html)
- [Mở C10 · Cài đặt & RBAC](https://phanthanhhung312it-design.github.io/CRM/c10-settings.html)


## Tệp chính

- `index.html` — chuyển hướng đến Dashboard để giữ trang chủ GitHub Pages hoạt động.
- `crm-pages.js` — giao diện và tương tác dùng chung cho các page C00-C03, C05-C10.
- `c00-dashboard.html`, `c01-leads.html`, `c02-customers.html`, `c03-pipeline.html`, `c05-support.html`, `c06-marketing.html`, `c07-reports.html`, `c08-okr.html`, `c09-integrations.html`, `c10-settings.html` — các page CRM.
- `c04-orders.html` — module C04 quản lý báo giá, đơn hàng và phê duyệt.
