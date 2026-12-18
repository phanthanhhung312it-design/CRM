(function () {
  "use strict";

  var pages = {
    C01: {
      code: "C01", title: "Quản lý Lead", group: "Bán hàng & Khách hàng",
      description: "Tiếp nhận, phân loại và theo dõi các đầu mối tiềm năng trước khi chuyển thành cơ hội.",
      stats: [["Lead mới", "48", "+12 tuần này"], ["Đang chăm sóc", "126", "Trong phạm vi của bạn"], ["Tỷ lệ đủ điều kiện", "38%", "+4% so với tháng trước"], ["Chuyển đổi tháng này", "24", "Mục tiêu: 30"]],
      columns: [["lead", "LEAD"], ["contact", "NGƯỜI LIÊN HỆ"], ["source", "NGUỒN"], ["owner", "PHỤ TRÁCH"], ["score", "ĐIỂM"], ["status", "TRẠNG THÁI"], ["date", "CẬP NHẬT"]],
      filters: [["all", "Tất cả"], ["Mới", "Mới"], ["Đang liên hệ", "Đang liên hệ"], ["Đủ điều kiện", "Đủ điều kiện"], ["Đã chuyển đổi", "Đã chuyển đổi"]],
      action: "Tiếp tục",
      rows: [
        { lead: "Công ty Minh Phát", contact: "Nguyễn Hoàng Nam", source: "Website", owner: "Lê Minh", score: "92", status: "Mới", date: "15/12/2026" },
        { lead: "An Bình Logistics", contact: "Trần Thu Hà", source: "Sự kiện", owner: "Phạm Thảo", score: "86", status: "Đang liên hệ", date: "15/12/2026" },
        { lead: "VinaTech Solutions", contact: "Đỗ Quốc Việt", source: "Giới thiệu", owner: "Lê Minh", score: "78", status: "Đủ điều kiện", date: "14/12/2026" },
        { lead: "Nội thất Gia Khang", contact: "Vũ Ngọc Anh", source: "Facebook", owner: "Nguyễn An", score: "54", status: "Mới", date: "14/12/2026" },
        { lead: "Thực phẩm Đại Nam", contact: "Bùi Đức Long", source: "Website", owner: "Phạm Thảo", score: "71", status: "Đã chuyển đổi", date: "13/12/2026" }
      ]
    },
    C02: {
      code: "C02", title: "Khách hàng", group: "Bán hàng & Khách hàng",
      description: "Quản lý hồ sơ doanh nghiệp, đầu mối liên hệ và lịch sử tương tác tập trung.",
      stats: [["Tổng khách hàng", "1.284", "+36 trong tháng"], ["Đang hoạt động", "968", "75% danh mục"], ["Khách hàng trọng điểm", "86", "Phân khúc Strategic"], ["Cần chăm sóc", "23", "Không tương tác >30 ngày"]],
      columns: [["account", "KHÁCH HÀNG"], ["industry", "NGÀNH"], ["owner", "PHỤ TRÁCH"], ["revenue", "DOANH THU NĂM"], ["health", "SỨC KHỎE"], ["status", "TRẠNG THÁI"], ["updated", "CẬP NHẬT"]],
      filters: [["all", "Tất cả"], ["Hoạt động", "Hoạt động"], ["Tiềm năng", "Tiềm năng"], ["Cần chăm sóc", "Cần chăm sóc"]],
      action: "Xem hồ sơ",
      rows: [
        { account: "Tập đoàn An Phát", industry: "Sản xuất", owner: "Nguyễn Minh", revenue: "2,4 tỷ", health: "Tốt", status: "Hoạt động", updated: "Hôm nay" },
        { account: "Công ty Hoàng Long", industry: "Logistics", owner: "Trần Quốc", revenue: "1,8 tỷ", health: "Ổn định", status: "Hoạt động", updated: "Hôm qua" },
        { account: "Thiết bị Minh Châu", industry: "Thương mại", owner: "Lê Thu", revenue: "860 triệu", health: "Cần chú ý", status: "Cần chăm sóc", updated: "08/12/2026" },
        { account: "Vận tải Sao Việt", industry: "Vận tải", owner: "Phạm Đức", revenue: "—", health: "Mới", status: "Tiềm năng", updated: "12/12/2026" },
        { account: "Nội thất Gia Khang", industry: "Nội thất", owner: "Nguyễn Minh", revenue: "420 triệu", health: "Ổn định", status: "Hoạt động", updated: "10/12/2026" }
      ]
    },
    C03: {
      code: "C03", title: "Cơ hội & Pipeline", group: "Bán hàng & Khách hàng",
      description: "Theo dõi cơ hội theo từng giai đoạn bán hàng, giá trị dự kiến và khả năng chốt.",
      filterKey: "stage",
      stats: [["Cơ hội đang mở", "42", "Toàn pipeline"], ["Giá trị pipeline", "8,64 tỷ", "+18% quý này"], ["Dự báo doanh thu", "3,12 tỷ", "Theo xác suất chốt"], ["Tỷ lệ thắng", "31%", "Mục tiêu: 35%"]],
      columns: [["opportunity", "CƠ HỘI"], ["account", "KHÁCH HÀNG"], ["stage", "GIAI ĐOẠN"], ["value", "GIÁ TRỊ"], ["probability", "XÁC SUẤT"], ["owner", "PHỤ TRÁCH"], ["close", "NGÀY DỰ KIẾN"]],
      filters: [["all", "Tất cả"], ["Khám phá", "Khám phá"], ["Đề xuất", "Đề xuất"], ["Đàm phán", "Đàm phán"], ["Thắng", "Thắng"]],
      action: "Cập nhật",
      rows: [
        { opportunity: "Mở rộng hệ thống ERP", account: "Tập đoàn An Phát", stage: "Đàm phán", value: "1,25 tỷ", probability: "75%", owner: "Nguyễn Minh", close: "28/12/2026" },
        { opportunity: "Gói vận hành kho", account: "Hoàng Long Logistics", stage: "Đề xuất", value: "860 triệu", probability: "50%", owner: "Trần Quốc", close: "05/01/2027" },
        { opportunity: "Thiết bị chi nhánh mới", account: "Minh Châu", stage: "Khám phá", value: "420 triệu", probability: "25%", owner: "Lê Thu", close: "18/01/2027" },
        { opportunity: "Gia hạn dịch vụ 2027", account: "Vận tải Sao Việt", stage: "Thắng", value: "580 triệu", probability: "100%", owner: "Phạm Đức", close: "12/12/2026" }
      ]
    },
    C05: {
      code: "C05", title: "Ticket hỗ trợ", group: "Chăm sóc & Marketing",
      description: "Tiếp nhận, phân loại và phối hợp xử lý yêu cầu hỗ trợ sau bán hàng.",
      stats: [["Ticket đang mở", "28", "8 ticket ưu tiên cao"], ["Chờ phản hồi", "11", "Từ khách hàng"], ["SLA đúng hạn", "94%", "Mục tiêu: 95%"], ["Thời gian phản hồi", "2,4 giờ", "Trung bình tháng này"]],
      columns: [["ticket", "MÃ TICKET"], ["subject", "YÊU CẦU"], ["account", "KHÁCH HÀNG"], ["priority", "ƯU TIÊN"], ["assignee", "NGƯỜI XỬ LÝ"], ["status", "TRẠNG THÁI"], ["due", "HẠN SLA"]],
      filters: [["all", "Tất cả"], ["Mới", "Mới"], ["Đang xử lý", "Đang xử lý"], ["Chờ khách hàng", "Chờ khách hàng"], ["Đã giải quyết", "Đã giải quyết"]],
      action: "Giải quyết",
      rows: [
        { ticket: "TK-2612-084", subject: "Không đồng bộ dữ liệu đơn hàng", account: "Tập đoàn An Phát", priority: "Cao", assignee: "Hoàng Phúc", status: "Mới", due: "Còn 1 giờ" },
        { ticket: "TK-2612-083", subject: "Yêu cầu hướng dẫn báo cáo", account: "Hoàng Long Logistics", priority: "Trung bình", assignee: "Ngọc Mai", status: "Đang xử lý", due: "Còn 5 giờ" },
        { ticket: "TK-2612-080", subject: "Cập nhật thông tin người dùng", account: "Minh Châu", priority: "Thấp", assignee: "Hoàng Phúc", status: "Chờ khách hàng", due: "Còn 1 ngày" },
        { ticket: "TK-2612-076", subject: "Lỗi xuất file PDF", account: "Vận tải Sao Việt", priority: "Cao", assignee: "Ngọc Mai", status: "Đã giải quyết", due: "Đúng hạn" }
      ]
    },
    C06: {
      code: "C06", title: "Marketing", group: "Chăm sóc & Marketing",
      description: "Lập chiến dịch đa kênh, theo dõi ngân sách và đo lường lead tạo mới.",
      stats: [["Chiến dịch hoạt động", "8", "Trên 3 kênh"], ["Lead từ Marketing", "326", "+22% tháng trước"], ["Ngân sách đã dùng", "68%", "Trong kế hoạch"], ["Chi phí / Lead", "184.000 đ", "Giảm 8%"]],
      columns: [["campaign", "CHIẾN DỊCH"], ["channel", "KÊNH"], ["audience", "ĐỐI TƯỢNG"], ["budget", "NGÂN SÁCH"], ["leads", "LEAD"], ["status", "TRẠNG THÁI"], ["period", "THỜI GIAN"]],
      filters: [["all", "Tất cả"], ["Đang chạy", "Đang chạy"], ["Tạm dừng", "Tạm dừng"], ["Bản nháp", "Bản nháp"], ["Đã kết thúc", "Đã kết thúc"]],
      action: "Tạm dừng",
      rows: [
        { campaign: "Giải pháp CRM cho sản xuất", channel: "Email · Ads", audience: "SME ngành sản xuất", budget: "45 triệu", leads: "126", status: "Đang chạy", period: "01–31/12/2026" },
        { campaign: "Webinar chuyển đổi số Q4", channel: "Sự kiện", audience: "Quản lý vận hành", budget: "28 triệu", leads: "84", status: "Đang chạy", period: "10–20/12/2026" },
        { campaign: "Ưu đãi cuối năm", channel: "Facebook", audience: "Khách hàng hiện hữu", budget: "32 triệu", leads: "116", status: "Bản nháp", period: "20–31/12/2026" },
        { campaign: "Bản tin sản phẩm tháng 11", channel: "Email", audience: "Toàn bộ khách hàng", budget: "12 triệu", leads: "92", status: "Đã kết thúc", period: "01–30/11/2026" }
      ]
    },
    C08: {
      code: "C08", title: "Mục tiêu & OKR", group: "Quản trị & Hiệu suất",
      description: "Liên kết mục tiêu công ty, nhóm và cá nhân; theo dõi kết quả then chốt theo chu kỳ.",
      stats: [["Mục tiêu quý", "12", "Toàn công ty"], ["Tiến độ trung bình", "72%", "Tăng 8% trong tháng"], ["Kết quả then chốt", "38 / 52", "Đã cập nhật"], ["Có rủi ro", "3", "Cần hỗ trợ từ quản lý"]],
      columns: [["objective", "MỤC TIÊU"], ["owner", "CHỦ SỞ HỮU"], ["keyResult", "KẾT QUẢ THEN CHỐT"], ["progress", "TIẾN ĐỘ"], ["status", "TRẠNG THÁI"], ["due", "HẠN"]],
      filters: [["all", "Tất cả"], ["Đang triển khai", "Đang triển khai"], ["Có rủi ro", "Có rủi ro"], ["Hoàn thành", "Hoàn thành"]],
      action: "Cập nhật",
      rows: [
        { objective: "Tăng trưởng doanh thu B2B", owner: "Nguyễn Minh", keyResult: "Đạt 8,3 tỷ doanh thu", progress: 82, status: "Đang triển khai", due: "31/12/2026" },
        { objective: "Cải thiện tỷ lệ chuyển đổi", owner: "Trần Quốc", keyResult: "Nâng win-rate lên 35%", progress: 64, status: "Có rủi ro", due: "31/12/2026" },
        { objective: "Mở rộng tệp khách hàng trọng điểm", owner: "Lê Thu", keyResult: "Ký mới 12 khách hàng Strategic", progress: 75, status: "Đang triển khai", due: "31/12/2026" },
        { objective: "Rút ngắn thời gian phản hồi hỗ trợ", owner: "Phạm Đức", keyResult: "SLA phản hồi dưới 2 giờ", progress: 100, status: "Hoàn thành", due: "15/12/2026" }
      ]
    },
    C09: {
      code: "C09", title: "Tích hợp & Kết nối", group: "Quản trị & Hiệu suất",
      description: "Quản lý các kết nối CRM với email, lịch, tổng đài, kế toán và hệ thống bên ngoài.",
      stats: [["Tích hợp", "12", "Trong workspace"], ["Đang hoạt động", "10", "Đồng bộ bình thường"], ["Cần xử lý", "2", "Kiểm tra cấu hình"], ["Đồng bộ gần nhất", "13:12", "Hôm nay"]],
      columns: [["integration", "TÍCH HỢP"], ["category", "NHÓM"], ["direction", "CHIỀU DỮ LIỆU"], ["status", "TRẠNG THÁI"], ["lastSync", "ĐỒNG BỘ GẦN NHẤT"]],
      filters: [["all", "Tất cả"], ["Đang kết nối", "Đang kết nối"], ["Cần kiểm tra", "Cần kiểm tra"], ["Chưa kết nối", "Chưa kết nối"]],
      action: "Cấu hình",
      rows: [
        { integration: "Microsoft 365", category: "Email & Lịch", direction: "Hai chiều", status: "Đang kết nối", lastSync: "13:12 hôm nay" },
        { integration: "Zalo OA", category: "Chăm sóc khách hàng", direction: "Gửi / nhận", status: "Đang kết nối", lastSync: "13:08 hôm nay" },
        { integration: "Tổng đài Cloud", category: "Điện thoại", direction: "Đồng bộ cuộc gọi", status: "Cần kiểm tra", lastSync: "12:45 hôm nay" },
        { integration: "Phần mềm kế toán", category: "Kế toán", direction: "CRM → Kế toán", status: "Đang kết nối", lastSync: "12:30 hôm nay" },
        { integration: "Webhook đối tác", category: "API", direction: "Hai chiều", status: "Chưa kết nối", lastSync: "Chưa đồng bộ" }
      ]
    }
  };

  var navigation = [
    ["C00-02", "Dashboard", "c00-dashboard.html", "C00 · NỀN TẢNG"],
    ["C01", "Lead", "c01-leads.html", "BÁN HÀNG & KHÁCH HÀNG"],
    ["C02", "Khách hàng", "c02-customers.html", "BÁN HÀNG & KHÁCH HÀNG"],
    ["C03", "Cơ hội · Pipeline", "c03-pipeline.html", "BÁN HÀNG & KHÁCH HÀNG"],
    ["C04", "Báo giá & Đơn hàng", "c04-orders.html", "BÁN HÀNG & KHÁCH HÀNG"],
    ["C05", "Ticket hỗ trợ", "c05-support.html", "CHĂM SÓC & MARKETING"],
    ["C06", "Marketing", "c06-marketing.html", "CHĂM SÓC & MARKETING"],
    ["C07", "KPI Doanh số", "c07-reports.html", "QUẢN TRỊ & HIỆU SUẤT"],
    ["C08", "Mục tiêu OKR", "c08-okr.html", "QUẢN TRỊ & HIỆU SUẤT"],
    ["C09", "Tích hợp", "c09-integrations.html", "QUẢN TRỊ & HIỆU SUẤT"],
    ["C10", "Cài đặt & RBAC", "c10-settings.html", "QUẢN TRỊ & HIỆU SUẤT"]
  ];

  var styles = `
    :root{--bg:#f4f7fb;--card:#fff;--text:#172033;--muted:#667085;--line:#dce4ef;--primary:#1d6fd8;--soft:#e8f1fd;--navy:#0f1b33;--green:#087a55;--green-soft:#e6f7ef;--amber:#9a6700;--amber-soft:#fff4d6;--red:#b42318;--red-soft:#feeceb}
    @media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--primary:#3b82f6;--navy:#070d1a}}
    :root[data-theme="dark"]{--primary:#3b82f6;--navy:#070d1a}
    *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 "Segoe UI",system-ui,-apple-system,sans-serif}
    .crm-app{display:grid;grid-template-columns:260px minmax(0,1fr);min-height:100vh}.crm-side{min-height:100vh;padding:18px 14px;background:var(--navy);color:#e8ecf4;font:15px/1.45 "Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif}
    .crm-brand{display:flex;align-items:center;gap:12px;padding-bottom:16px;margin-bottom:12px;border-bottom:1px solid #ffffff22}.crm-logo{display:block;width:46px;height:46px;border-radius:13px;box-shadow:0 6px 16px #07152f66}.crm-brand strong{display:block;font-size:17px;letter-spacing:-.02em}.crm-brand small{color:#9fb0cc;font-size:10px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
    .crm-group{margin:18px 8px 6px;color:#8fa0bd;font-size:12px;font-weight:600;letter-spacing:.08em}.crm-nav{display:flex;gap:8px;align-items:center;padding:10px;border-radius:10px;color:#dbe4f3;text-decoration:none}.crm-nav:hover{background:#ffffff16}.crm-nav.active{background:var(--primary);color:#fff;font-weight:600}.crm-nav code{color:#8fa0bd;font:11px ui-monospace,Consolas,monospace}.crm-nav.active code{color:#d6e6ff}.crm-nav-badge{margin-left:auto;background:#ffffff40;border-radius:99px;padding:1px 9px;font-size:13px}
    .crm-main{min-width:0}.crm-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 26px;background:var(--card);border-bottom:1px solid var(--line)}.crm-crumb{color:var(--muted)}.crm-crumb b{color:var(--text)}.crm-role{padding:7px 10px;border:1px solid #b9d4f7;border-radius:9px;background:var(--soft);color:var(--primary);font:600 13px inherit}
    .crm-content{padding:24px 26px}.crm-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:22px 24px;border:1px solid var(--line);border-radius:16px;background:var(--card)}.crm-heading h1{margin:0 0 5px;font-size:25px}.crm-heading p{margin:0;color:var(--muted)}.crm-code{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:var(--navy);color:white;font:700 12px ui-monospace,Consolas,monospace;vertical-align:middle}
    .crm-btn{padding:9px 13px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--text);font:600 13px inherit;cursor:pointer;white-space:nowrap}.crm-btn.primary{border-color:var(--primary);background:var(--primary);color:white}.crm-btn:hover{filter:brightness(.97)}.crm-btn:disabled{opacity:.55;cursor:not-allowed}.crm-heading-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
    .crm-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:16px 0}.crm-kpi{padding:17px 18px;border:1px solid var(--line);border-left:4px solid var(--primary);border-radius:13px;background:var(--card)}.crm-kpi span{color:var(--muted)}.crm-kpi strong{display:block;margin:4px 0;font-size:26px}.crm-kpi small{color:var(--green)}
    .crm-panel{border:1px solid var(--line);border-radius:15px;background:var(--card);overflow:hidden}.crm-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 16px}.crm-tabs{display:flex;flex-wrap:wrap;gap:5px}.crm-tab{padding:7px 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--text);font:600 13px inherit;cursor:pointer}.crm-tab.active{border-color:#bdd5f5;background:var(--soft);color:var(--primary)}.crm-spacer{flex:1}
    .crm-search,.crm-select{padding:8px 10px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--text);font:inherit}.crm-search{min-width:220px}.crm-scroll{overflow:auto}table{width:100%;min-width:800px;border-collapse:collapse}th{padding:12px 14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#f8fafc;color:var(--muted);font-size:11px;letter-spacing:.06em;text-align:left;white-space:nowrap}td{padding:13px 14px;border-bottom:1px solid var(--line);vertical-align:middle}tbody tr:last-child td{border-bottom:0}.crm-id{color:var(--primary);font:700 12px ui-monospace,Consolas,monospace}.crm-owner{display:flex;align-items:center;gap:8px;white-space:nowrap}.crm-avatar{display:grid;width:31px;height:31px;place-items:center;border:1px solid #bdd5f5;border-radius:50%;background:var(--soft);color:var(--primary);font-size:11px;font-weight:700}.crm-status{display:inline-block;padding:4px 9px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12px;font-weight:600;white-space:nowrap}.crm-status.good{background:var(--green-soft);color:var(--green)}.crm-status.warn{background:var(--amber-soft);color:var(--amber)}.crm-status.bad{background:var(--red-soft);color:var(--red)}    .crm-row-action{padding:6px 9px;border:0;border-radius:7px;background:var(--soft);color:var(--primary);font:600 12px inherit;cursor:pointer}.crm-row-delete{padding:6px 9px;border:0;border-radius:7px;background:var(--red-soft);color:var(--red);font:600 12px inherit;cursor:pointer}.crm-row-action:disabled,.crm-row-delete:disabled{opacity:.55;cursor:not-allowed}.crm-empty{padding:28px;text-align:center;color:var(--muted)}.crm-toast{position:fixed;right:20px;bottom:20px;padding:12px 16px;border-radius:10px;background:var(--navy);color:#fff;box-shadow:0 8px 30px #15233b33}
    .crm-dialog{width:min(560px,calc(100vw - 28px));max-height:calc(100vh - 32px);padding:0;border:1px solid var(--line);border-radius:15px;background:var(--card);color:var(--text);box-shadow:0 24px 80px #0f1b3355}.crm-dialog::backdrop{background:#0f1b3370}.crm-dialog form{padding:20px}.crm-dialog h2{margin:0 0 5px;font-size:19px}.crm-dialog p{margin:0 0 16px;color:var(--muted);font-size:13px}.crm-dialog-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-height:55vh;overflow:auto;padding:2px}.crm-dialog-field{display:grid;gap:5px;color:var(--muted);font-size:12px;font-weight:600}.crm-dialog-field input,.crm-dialog-field select{width:100%;min-width:0;padding:9px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--text);font:inherit;font-weight:400}.crm-dialog-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}.crm-permission-button{border:0;cursor:pointer;font:inherit}.crm-permission-button:hover{filter:brightness(.96)}.crm-permission-button:focus-visible,.crm-btn:focus-visible,.crm-row-action:focus-visible{outline:3px solid #78aef8;outline-offset:2px}
    .crm-section-title{display:flex;justify-content:space-between;align-items:center;margin:20px 0 12px}.crm-section-title h2{margin:0;font-size:17px}.crm-section-title span{color:var(--muted);font-size:13px}.crm-reports{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:16px}.crm-report-card{padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.crm-report-card h3{margin:0 0 14px;font-size:15px}.crm-bars{display:flex;align-items:flex-end;gap:14px;height:180px;padding:12px 5px 0;border-bottom:1px solid var(--line)}.crm-bar-col{display:flex;flex:1;height:100%;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;color:var(--muted);font-size:11px}.crm-bar{width:min(34px,70%);min-height:8px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#4a91e8,#1d6fd8)}.crm-funnel{display:grid;gap:10px}.crm-funnel-row{display:flex;justify-content:space-between;gap:10px;color:var(--muted);font-size:13px}.crm-funnel-track{height:8px;margin-top:5px;border-radius:99px;background:#edf1f7;overflow:hidden}.crm-funnel-fill{height:100%;border-radius:inherit;background:var(--primary)}.crm-report-list{display:grid;gap:12px}.crm-report-item{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--line)}.crm-report-item:last-child{padding:0;border:0}.crm-report-item small{display:block;color:var(--muted)}
    .crm-progress{display:flex;align-items:center;gap:8px;min-width:110px}.crm-progress-track{height:7px;flex:1;border-radius:99px;background:#edf1f7;overflow:hidden}.crm-progress-fill{height:100%;border-radius:inherit;background:var(--primary)}.crm-progress strong{font-size:12px}
    .crm-role-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}.crm-role-card{padding:16px;border:1px solid var(--line);border-radius:13px;background:var(--card)}.crm-role-card strong{display:block;margin-bottom:4px}.crm-role-card small{color:var(--muted)}.crm-permission{display:inline-block;padding:4px 8px;border-radius:99px;background:var(--green-soft);color:var(--green);font-size:12px;font-weight:700;white-space:nowrap}.crm-permission.team{background:var(--amber-soft);color:var(--amber)}.crm-permission.own{background:var(--soft);color:var(--primary)}.crm-permission.none{background:#f1f3f6;color:var(--muted)}
    .crm-approval-heading-actions{display:flex;flex-wrap:wrap;gap:8px}.crm-approval-table{min-width:860px}.crm-approval-table .crm-owner small{display:block;color:var(--muted);font-size:12px}.crm-approval-avatar{width:40px;height:40px;font-size:13px}.crm-approval-actions{display:flex;gap:8px;white-space:nowrap}.crm-approval-action{padding:6px 12px;border:0;border-radius:8px;font:600 13px inherit;cursor:pointer}.crm-approval-action.approve{background:var(--green-soft);color:var(--green)}.crm-approval-action.reject{background:var(--red-soft);color:var(--red)}.crm-approval-view{color:var(--muted);font-size:13px}.crm-approval-empty{padding:28px;text-align:center;color:var(--muted)}
    .crm-dashboard-shortcuts{display:flex;flex-wrap:wrap;gap:8px}.crm-dashboard-activity-time{flex-shrink:0;color:var(--muted);font-size:12px}
    .crm-dashboard-activity-link,.crm-dashboard-priority-link{color:inherit;text-decoration:none}.crm-dashboard-activity-link:hover,.crm-dashboard-priority-link:hover{background:var(--soft)}.crm-dashboard-activity-link:focus-visible,.crm-dashboard-priority-link:focus-visible{outline:2px solid #78aef8;outline-offset:2px}.crm-dashboard-activity-link>div{min-width:0;flex:1}.crm-dashboard-activity-link small{overflow-wrap:anywhere}.crm-dashboard-priority-link{align-items:flex-start}.crm-dashboard-priority-copy{min-width:0;flex:1}.crm-dashboard-priority-copy strong{display:block}.crm-dashboard-priority-copy small{line-height:1.45;overflow-wrap:anywhere}.crm-dashboard-priority-summary{color:var(--muted);font-size:12px}.crm-dashboard-kpis .crm-kpi strong{font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
    .crm-dashboard-pipeline-link{display:block;color:inherit;text-decoration:none}.crm-dashboard-pipeline-link:focus-visible{outline:3px solid #78aef8;outline-offset:3px}.crm-dashboard-pipeline-cta{color:var(--primary);font-weight:600;white-space:nowrap}
    @media(max-width:1000px){.crm-app{grid-template-columns:1fr}.crm-side{display:none}.crm-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.crm-role-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.crm-content{padding:18px}.crm-reports{grid-template-columns:1fr}}
    @media(max-width:600px){.crm-top{padding:12px 16px}.crm-content{padding:14px}.crm-heading{display:block;padding:18px}.crm-heading-actions{margin-top:14px}.crm-heading-actions .crm-btn{margin:0}.crm-heading .crm-btn{margin-top:14px}.crm-approval-heading-actions{margin-top:12px}.crm-approval-heading-actions .crm-btn{margin:0}.crm-kpis{grid-template-columns:1fr 1fr;gap:9px}.crm-dashboard-kpis{grid-template-columns:1fr}.crm-kpi{padding:13px}.crm-kpi strong{font-size:22px}.crm-search{min-width:100%}.crm-spacer{display:none}.crm-toolbar{align-items:stretch}.crm-role{max-width:180px}.crm-crumb{font-size:12px}.crm-dialog-fields{grid-template-columns:1fr}}
  `;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
  }

  function statusClass(value) {
    if (/chưa kết nối|quá hạn|từ chối|thua|lỗi/i.test(value)) return "bad";
    if (/đã|thắng|tốt|ổn định|hoàn thành|đang hoạt động|đang chạy|đang kết nối/i.test(value)) return "good";
    if (/chờ|cần|cao|trung bình|rủi ro|tạm dừng|tạm khóa|đàm phán|liên hệ|đề xuất|bản nháp/i.test(value)) return "warn";
    return "";
  }

  var demoStoragePrefix = "crm-demo-v1:";

  function cloneDemoData(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadDemoData(key, fallback, isValid) {
    try {
      var stored = window.localStorage.getItem(demoStoragePrefix + key);
      if (stored === null) return cloneDemoData(fallback);
      var parsed = JSON.parse(stored);
      if (isValid && !isValid(parsed)) {
        showToast("Dữ liệu demo " + key + " không hợp lệ; đã khôi phục dữ liệu mẫu.");
        return cloneDemoData(fallback);
      }
      return parsed;
    } catch (error) {
      showToast("Không thể đọc dữ liệu demo " + key + ": " + error.message);
      return cloneDemoData(fallback);
    }
  }

  function saveDemoData(key, value) {
    try {
      window.localStorage.setItem(demoStoragePrefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      showToast("Không thể lưu dữ liệu demo " + key + ": " + error.message);
      return false;
    }
  }

  function removeDemoData(key) {
    try {
      window.localStorage.removeItem(demoStoragePrefix + key);
      return true;
    } catch (error) {
      showToast("Không thể khôi phục dữ liệu demo " + key + ": " + error.message);
      return false;
    }
  }

  function defaultQuoteOrders() {
    return [
      { id: "BG-2612-01", name: "Nguyễn Minh Anh", employeeId: "NV0102", customer: "Công ty Hoàng Long", type: "Báo giá", value: "245.000.000 đ · 16/12/2026", status: "pending" },
      { id: "BG-2612-02", name: "Trần Quốc Bảo", employeeId: "NV0118", customer: "Tập đoàn An Phát", type: "Chiết khấu", value: "Giảm 12% · 14/12/2026", status: "pending" },
      { id: "BG-2612-03", name: "Lê Thu Hương", employeeId: "NV0145", customer: "Thiết bị Minh Châu", type: "Hợp đồng", value: "580.000.000 đ · 12/12/2026", status: "approved" },
      { id: "BG-2612-04", name: "Phạm Đức Long", employeeId: "NV0131", customer: "Vận tải Sao Việt", type: "Công nợ", value: "Gia hạn 15 ngày · 10/12/2026", status: "approved" }
    ];
  }

  function isQuoteOrderList(value) {
    var validStatuses = ["pending", "approved", "rejected"];
    return Array.isArray(value) && value.every(function (order) {
      return order && typeof order.id === "string" && typeof order.name === "string" &&
        typeof order.employeeId === "string" && typeof order.customer === "string" &&
        typeof order.type === "string" && typeof order.value === "string" &&
        validStatuses.indexOf(order.status) !== -1;
    });
  }

  function updateQuoteOrderBadge(pendingCount, roleCode) {
    var badge = document.querySelector('.crm-nav[href="c04-orders.html"] .crm-nav-badge');
    if (!badge) return;
    var canApprove = roleCode === "MGR" || roleCode === "DIR";
    badge.textContent = canApprove ? formatDemoCount(pendingCount) : "";
    badge.hidden = !canApprove;
  }

  function loadDashboardActivities() {
    try {
      var stored = window.localStorage.getItem("C00-activities");
      if (stored === null) return [];
      var activities = JSON.parse(stored);
      var valid = Array.isArray(activities) && activities.every(function (activity) {
        return activity && typeof activity.actor === "string" && typeof activity.message === "string" &&
          typeof activity.timestamp === "string" && Number.isFinite(Date.parse(activity.timestamp));
      });
      if (!valid) {
        showToast("Nhật ký C00-activities không hợp lệ; không ghi đè dữ liệu hiện có.");
        return null;
      }
      return activities.sort(function (a, b) { return Date.parse(b.timestamp) - Date.parse(a.timestamp); });
    } catch (error) {
      showToast("Không thể đọc nhật ký C00-activities: " + error.message);
      return null;
    }
  }

  function saveDashboardActivities(activities) {
    try {
      window.localStorage.setItem("C00-activities", JSON.stringify(activities));
      return true;
    } catch (error) {
      showToast("Không thể lưu nhật ký C00-activities: " + error.message);
      return false;
    }
  }

  function currentActivityActor() {
    var roleSelect = document.querySelector(".crm-top .crm-role");
    var role = roleSelect ? roleSelect.value : "MGR";
    return role === "SALE" ? "SALE · Cá nhân" : role === "DIR" ? "DIR · Toàn công ty" : "MGR · Nhóm kinh doanh";
  }

  function recordDashboardActivity(message) {
    var activities = loadDashboardActivities();
    if (!activities) return false;
    activities.unshift({
      actor: currentActivityActor(),
      message: message,
      timestamp: new Date().toISOString()
    });
    activities.sort(function (a, b) { return Date.parse(b.timestamp) - Date.parse(a.timestamp); });
    return saveDashboardActivities(activities);
  }

  function recordPageActivity(page, action, row) {
    var labels = { C01: "Lead", C02: "khách hàng", C03: "cơ hội", C05: "ticket" };
    if (!labels[page.code]) return;
    var key = page.columns[0][0];
    recordDashboardActivity(action + " " + labels[page.code] + " " + (row[key] || "(không tên)"));
  }

  function dashboardActivityModule(message) {
    var modules = [
      { pattern: /^(?:Tạo|Cập nhật|Xóa)\s+Lead(?:\s|$)/i, code: "C01", label: "Lead", href: "c01-leads.html" },
      { pattern: /^(?:Tạo|Cập nhật|Xóa)\s+khách hàng(?:\s|$)/i, code: "C02", label: "Khách hàng", href: "c02-customers.html" },
      { pattern: /^(?:Tạo|Cập nhật|Xóa)\s+cơ hội(?:\s|$)/i, code: "C03", label: "Cơ hội", href: "c03-pipeline.html" },
      { pattern: /^(?:Tạo|Cập nhật|Xóa)\s+ticket(?:\s|$)/i, code: "C05", label: "Ticket", href: "c05-support.html" },
      { pattern: /^(?:Tạo|Cập nhật|Xóa|Duyệt|Từ chối)\s+báo giá(?:\s|$)/i, code: "C04", label: "Báo giá", href: "c04-orders.html" }
    ];
    for (var index = 0; index < modules.length; index += 1) {
      if (modules[index].pattern.test(message)) return modules[index];
    }
    return null;
  }

  function formatActivityTime(timestamp) {
    return new Date(timestamp).toLocaleString("vi-VN", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  }

  function isRecordList(value, template) {
    var keys = Object.keys(template[0] || {});
    return Array.isArray(value) && value.every(function (row) {
      return row && typeof row === "object" && !Array.isArray(row) &&
        keys.every(function (key) { return Object.prototype.hasOwnProperty.call(row, key); });
    });
  }

  function prepareListPage(page) {
    if (!page.defaultRows) page.defaultRows = cloneDemoData(page.rows);
    page.rows = loadDemoData("rows:" + page.code, page.defaultRows, function (value) {
      return isRecordList(value, page.defaultRows);
    });
  }

  function parseDemoNumber(value) {
    var normalized = String(value).replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "");
    if (!/\d/.test(normalized)) return null;
    var number = Number(normalized);
    return Number.isFinite(number) ? number : null;
  }

  function parsePipelineValue(value) {
    if (typeof value !== "string") return null;
    var amountMatch = value.trim().match(/^(\d[\d.,]*)\s*(tỷ|triệu)$/i);
    if (amountMatch) {
      var amount = parseDemoNumber(amountMatch[1]);
      if (amount === null || amount <= 0) return null;
      return /tỷ/i.test(amountMatch[2]) ? amount : amount / 1000;
    }
    var currencyMatch = value.trim().match(/^(\d[\d.,]*)\s*(?:đ|₫|vnd)$/i);
    if (!currencyMatch) return null;
    var currencyAmount = parseDemoNumber(currencyMatch[1]);
    return currencyAmount !== null && currencyAmount > 0 ? currencyAmount / 1000000000 : null;
  }

  function parseApprovedQuoteAmount(value, month, year) {
    if (typeof value !== "string") return null;
    var dateMatch = value.match(/·\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/);
    if (!dateMatch) return null;
    var quoteDate = parseDashboardDate(dateMatch[1] + "/" + dateMatch[2] + "/" + dateMatch[3]);
    if (!quoteDate || quoteDate.getDate() !== Number(dateMatch[1]) ||
        quoteDate.getMonth() !== Number(dateMatch[2]) - 1 || quoteDate.getFullYear() !== Number(dateMatch[3]) ||
        quoteDate.getMonth() !== month || quoteDate.getFullYear() !== year) return null;

    var amountText = value.slice(0, dateMatch.index).trim();
    var unitMatch = amountText.match(/(\d[\d.,]*)\s*(tỷ|triệu)(?=\s|$)/i);
    if (unitMatch) {
      var unitAmount = parseDemoNumber(unitMatch[1]);
      if (unitAmount === null || unitAmount <= 0) return null;
      return unitAmount * (/tỷ/i.test(unitMatch[2]) ? 1000000000 : 1000000);
    }

    var currencyMatch = amountText.match(/(\d[\d.,]*)\s*(?:đ|₫|vnd)(?=\s|$)/i);
    if (!currencyMatch) return null;
    var currencyAmount = parseDemoNumber(currencyMatch[1]);
    return currencyAmount !== null && currencyAmount > 0 ? currencyAmount : null;
  }

  function formatDashboardCurrency(value) {
    if (!Number.isFinite(value) || value <= 0) return "0 đ";
    if (value >= 1000000000) {
      return (value / 1000000000).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " tỷ";
    }
    if (value >= 1000000) {
      return (value / 1000000).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " triệu";
    }
    return Math.round(value).toLocaleString("vi-VN") + " đ";
  }

  function formatPipelineValue(value) {
    return Number(value || 0).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " tỷ";
  }

  function parseDashboardDate(value) {
    var text = String(value == null ? "" : value).trim();
    var match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    var date;
    if (match) date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
    else date = new Date(text);
    return Number.isFinite(date.getTime()) ? date : null;
  }

  function formatDemoCount(value) {
    return Math.max(0, Math.round(value)).toLocaleString("vi-VN");
  }

  function pageStats(page) {
    var stats = cloneDemoData(page.stats);
    var rules = {
      C01: [
        { index: 0, count: function (row) { return row.status === "Mới"; } },
        { index: 1, count: function (row) { return row.status === "Đang liên hệ"; } },
        { index: 3, count: function (row) { return row.status === "Đã chuyển đổi"; } }
      ],
      C02: [
        { index: 0, count: function () { return true; } },
        { index: 1, count: function (row) { return row.status === "Hoạt động"; } },
        { index: 3, count: function (row) { return row.status === "Cần chăm sóc"; } }
      ],
      C03: [{ index: 0, count: function (row) { return row.stage !== "Thắng"; } }],
      C05: [
        { index: 0, count: function (row) { return row.status !== "Đã giải quyết"; } },
        { index: 1, count: function (row) { return row.status === "Chờ khách hàng"; } }
      ],
      C06: [{ index: 0, count: function (row) { return row.status === "Đang chạy"; } }],
      C08: [{ index: 0, count: function () { return true; } }],
      C09: [
        { index: 0, count: function () { return true; } },
        { index: 1, count: function (row) { return row.status === "Đang kết nối"; } },
        { index: 2, count: function (row) { return row.status === "Cần kiểm tra" || row.status === "Chưa kết nối"; } }
      ]
    };
    (rules[page.code] || []).forEach(function (rule) {
      var original = parseDemoNumber(stats[rule.index][1]);
      if (original === null) return;
      var initialCount = page.defaultRows.filter(rule.count).length;
      var currentCount = page.rows.filter(rule.count).length;
      stats[rule.index][1] = formatDemoCount(original + currentCount - initialCount);
    });
    if (page.code === "C08") {
      var baseAverage = parseDemoNumber(stats[1][1]);
      if (baseAverage !== null) {
        var initialTotal = page.defaultRows.reduce(function (total, row) { return total + Number(row.progress || 0); }, 0);
        var currentTotal = page.rows.reduce(function (total, row) { return total + Number(row.progress || 0); }, 0);
        var objectiveCount = 12 + page.rows.length - page.defaultRows.length;
        stats[1][1] = Math.round((baseAverage * 12 + currentTotal - initialTotal) / Math.max(1, objectiveCount)) + "%";
      }
    }
    return stats;
  }

  function resetConfirmed(message) {
    return window.confirm(message);
  }

  function openRecordDialog(title, fields, values, submitLabel, onSave, readOnly) {
    var dialog = document.createElement("dialog");
    dialog.className = "crm-dialog";
    var fieldHtml = fields.map(function (field) {
      var value = values[field.key] == null ? "" : values[field.key];
      var control;
      if (field.options) {
        control = '<select name="' + esc(field.key) + '"' + (field.required && !readOnly ? " required" : "") + (readOnly ? " disabled" : "") + '>' +
          field.options.map(function (option) {
            return '<option value="' + esc(option) + '"' + (String(value) === option ? " selected" : "") + ">" + esc(option) + "</option>";
          }).join("") + "</select>";
      } else {
        var type = field.type || "text";
        control = '<input name="' + esc(field.key) + '" type="' + type + '" value="' + esc(value) + '"' +
          (field.required && !readOnly ? " required" : "") +
          (type === "number" ? ' min="' + (field.min == null ? 0 : field.min) + '"' + (field.max == null ? "" : ' max="' + field.max + '"') + ' step="' + (field.step || "any") + '"' : "") +
          (readOnly ? " readonly" : "") + ">";
      }
      return '<label class="crm-dialog-field">' + esc(field.label) + control + "</label>";
    }).join("");
    dialog.innerHTML =
      '<form method="dialog"><h2>' + esc(title) + "</h2><p>" + (readOnly ? "Thông tin bản ghi." : "Thay đổi được lưu trên trình duyệt này; chưa đồng bộ với máy chủ.") + '</p><div class="crm-dialog-fields">' + fieldHtml + '</div><div class="crm-dialog-actions"><button type="button" class="crm-btn" data-dialog-cancel>Đóng</button>' +
      (readOnly ? "" : '<button type="submit" class="crm-btn primary">' + esc(submitLabel || "Lưu thay đổi") + "</button>") + "</div></form>";
    document.body.appendChild(dialog);
    dialog.addEventListener("click", function (event) {
      if (event.target.closest("[data-dialog-cancel]")) dialog.close();
    });
    dialog.addEventListener("close", function () { dialog.remove(); });
    dialog.querySelector("form").addEventListener("submit", function (event) {
      event.preventDefault();
      if (readOnly) {
        dialog.close();
        return;
      }
      var formData = new FormData(event.currentTarget);
      var nextValues = {};
      fields.forEach(function (field) { nextValues[field.key] = formData.get(field.key); });
      if (onSave(nextValues) !== false) dialog.close();
    });
    dialog.showModal();
  }

  function recordFields(page, row, requireAll) {
    return page.columns.map(function (column, index) {
      var key = column[0];
      var isNumber = key === "progress" || key === "score" || typeof row[key] === "number" || typeof page.defaultRows[0][key] === "number";
      var isStatusField = key === "status" || key === "stage" || key === "health" || key === "priority";
      var options = isStatusField
        ? page.defaultRows.map(function (item) { return item[key]; }).concat(page.rows.map(function (item) { return item[key]; })).filter(function (value, optionIndex, all) { return value && all.indexOf(value) === optionIndex; })
        : null;
      return {
        key: key,
        label: column[1],
        required: Boolean(requireAll) || index < 2,
        options: options && options.length ? options : null,
        type: isNumber ? "number" : "text",
        min: isNumber ? 0 : null,
        max: key === "progress" || key === "score" ? 100 : null
      };
    });
  }

  function renderTable(page) {
    var query = document.getElementById("crm-search").value.toLocaleLowerCase("vi");
    var filter = document.querySelector(".crm-tab.active").dataset.filter;
    var rows = page.rows.filter(function (row) {
      var matchesFilter = filter === "all" || row[page.filterKey || "status"] === filter;
      var matchesQuery = Object.keys(row).some(function (key) {
        return String(row[key]).toLocaleLowerCase("vi").indexOf(query) !== -1;
      });
      return matchesFilter && matchesQuery;
    });
    var body = rows.map(function (row, index) {
      var cells = page.columns.map(function (column) {
        var key = column[0], value = row[key];
        if (key === "owner" || key === "assignee") {
          return '<td><div class="crm-owner"><span class="crm-avatar">' + esc(initials(value)) + '</span>' + esc(value) + '</div></td>';
        }
        if (key === "status" || key === "health" || key === "priority" || key === "stage") {
          return '<td><span class="crm-status ' + statusClass(value) + '">' + esc(value) + '</span></td>';
        }
        if (key === "progress") {
          var progress = Math.max(0, Math.min(100, Number(value) || 0));
          return '<td><div class="crm-progress"><div class="crm-progress-track"><div class="crm-progress-fill" style="width:' + progress + '%"></div></div><strong>' + progress + '%</strong></div></td>';
        }
        if (index === 0 && (key === "lead" || key === "account" || key === "opportunity" || key === "ticket" || key === "campaign")) {
          return '<td><strong>' + esc(value) + '</strong></td>';
        }
        return '<td>' + esc(value) + '</td>';
      }).join("");
      var actionLabel = page.action;
      if (page.code === "C01") actionLabel = "Sửa";
      if (page.code === "C06") actionLabel = row.status === "Đang chạy" ? "Tạm dừng" : row.status === "Tạm dừng" ? "Tiếp tục" : row.status === "Bản nháp" ? "Chỉnh sửa" : "Xem";
      if (page.code === "C05" && row.status === "Đã giải quyết") actionLabel = "Xem";
      var rowIndex = page.rows.indexOf(row);
      var needsEditAction = page.code === "C02" ||
        (page.code === "C05" && row.status === "Đã giải quyết") ||
        (page.code === "C06" && row.status === "Đã kết thúc");
      var editAction = needsEditAction ? '<button class="crm-row-action crm-row-edit" data-row="' + rowIndex + '">Sửa</button>' : "";
      return "<tr>" + cells + '<td><div class="crm-heading-actions"><button class="crm-row-action" data-row="' + rowIndex + '">' + esc(actionLabel) + "</button>" + editAction +
        '<button class="crm-row-delete" data-row="' + rowIndex + '">Xóa</button></div></td></tr>';
    }).join("");
    document.getElementById("crm-table-body").innerHTML = body;
    document.getElementById("crm-empty").hidden = rows.length > 0;
    pageStats(page).forEach(function (stat, index) {
      var value = document.querySelectorAll("#crm-content .crm-kpis .crm-kpi strong")[index];
      if (value) value.textContent = stat[1];
    });
  }

  function renderListPage(page) {
    var statHtml = pageStats(page).map(function (stat) {
      return '<article class="crm-kpi"><span>' + esc(stat[0]) + "</span><strong>" + esc(stat[1]) + "</strong><small>" + esc(stat[2]) + "</small></article>";
    }).join("");
    var tabHtml = page.filters.map(function (filter, index) {
      return '<button class="crm-tab' + (index === 0 ? " active" : "") + '" data-filter="' + esc(filter[0]) + '">' + esc(filter[1]) + "</button>";
    }).join("");
    var headHtml = page.columns.map(function (column) { return "<th>" + esc(column[1]) + "</th>"; }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>' + esc(page.title) + '<span class="crm-code">' + esc(page.code) + '</span></h1><p>' + esc(page.description) + '</p></div><div class="crm-heading-actions"><button class="crm-btn primary" id="crm-create">+ Tạo mới</button><button class="crm-btn" id="crm-reset-demo">Khôi phục mẫu</button></div></section>' +
      '<section class="crm-kpis">' + statHtml + "</section>" +
      '<section class="crm-panel"><div class="crm-toolbar"><div class="crm-tabs">' + tabHtml + '</div><span class="crm-spacer"></span><input id="crm-search" class="crm-search" type="search" placeholder="Tìm kiếm trong danh sách..." aria-label="Tìm kiếm"></div>' +
      '<div class="crm-scroll"><table><thead><tr>' + headHtml + "<th>THAO TÁC</th></tr></thead><tbody id=\"crm-table-body\"></tbody></table></div><div class=\"crm-empty\" id=\"crm-empty\" hidden>Không tìm thấy dữ liệu phù hợp.</div></section>";
    renderTable(page);
    document.getElementById("crm-search").addEventListener("input", function () { renderTable(page); });
    document.querySelector(".crm-tabs").addEventListener("click", function (event) {
      var tab = event.target.closest(".crm-tab");
      if (!tab) return;
      document.querySelectorAll(".crm-tab").forEach(function (item) { item.classList.toggle("active", item === tab); });
      renderTable(page);
    });
    document.getElementById("crm-content").addEventListener("click", function (event) {
      if (event.target.closest("#crm-reset-demo")) {
        if (!resetConfirmed("Khôi phục dữ liệu mẫu cho " + page.title + "? Các thay đổi demo của module này sẽ bị xóa.")) return;
        page.rows = cloneDemoData(page.defaultRows);
        renderTable(page);
        if (removeDemoData("rows:" + page.code)) showToast("Đã khôi phục dữ liệu mẫu " + page.code + ".");
        return;
      }
      var deleteAction = event.target.closest(".crm-row-delete");
      if (deleteAction) {
        var deleteIndex = Number(deleteAction.dataset.row);
        var deleteRow = page.rows[deleteIndex];
        if (!deleteRow) return;
        var deleteName = deleteRow[page.columns[0][0]];
        if (!resetConfirmed("Xóa bản ghi \"" + deleteName + "\" khỏi " + page.title + "?")) return;
        page.rows.splice(deleteIndex, 1);
        renderTable(page);
        if (saveDemoData("rows:" + page.code, page.rows)) {
          recordPageActivity(page, "Xóa", deleteRow);
          showToast("Đã xóa bản ghi " + deleteName + ".");
        }
        return;
      }
      var action = event.target.closest(".crm-row-action");
      if (action) {
        var row = page.rows[Number(action.dataset.row)];
        if (!row) return;
        if (action.classList.contains("crm-row-edit")) {
          openRecordDialog("Cập nhật · " + row[page.columns[0][0]], recordFields(page, row), row, "Lưu thay đổi", function (updatedRow) {
            Object.keys(updatedRow).forEach(function (key) {
              row[key] = typeof row[key] === "number" ? Number(updatedRow[key]) : updatedRow[key];
            });
            renderTable(page);
            if (saveDemoData("rows:" + page.code, page.rows)) {
              recordPageActivity(page, "Cập nhật", row);
              showToast("Đã cập nhật " + row[page.columns[0][0]] + ".");
            }
          });
          return;
        }
        if (page.code === "C05" && row.status !== "Đã giải quyết") {
          row.status = "Đã giải quyết";
          renderTable(page);
          if (saveDemoData("rows:" + page.code, page.rows)) {
            recordPageActivity(page, "Cập nhật", row);
            showToast("Ticket " + row.ticket + " đã được giải quyết.");
          }
          return;
        }
        if (page.code === "C06" && row.status === "Đang chạy") {
          row.status = "Tạm dừng";
          renderTable(page);
          if (saveDemoData("rows:" + page.code, page.rows)) showToast("Đã tạm dừng chiến dịch " + row.campaign + ".");
          return;
        }
        if (page.code === "C06" && row.status === "Tạm dừng") {
          row.status = "Đang chạy";
          renderTable(page);
          if (saveDemoData("rows:" + page.code, page.rows)) showToast("Đã tiếp tục chiến dịch " + row.campaign + ".");
          return;
        }
        if (page.code === "C02" || (page.code === "C05" && row.status === "Đã giải quyết") || (page.code === "C06" && row.status === "Đã kết thúc")) {
          openRecordDialog(page.action + " · " + row[page.columns[0][0]], recordFields(page, row), row, "", function () {}, true);
          return;
        }
        openRecordDialog("Cập nhật · " + row[page.columns[0][0]], recordFields(page, row), row, "Lưu thay đổi", function (updatedRow) {
          Object.keys(updatedRow).forEach(function (key) {
            row[key] = typeof row[key] === "number" ? Number(updatedRow[key]) : updatedRow[key];
          });
          renderTable(page);
          if (saveDemoData("rows:" + page.code, page.rows)) {
            recordPageActivity(page, "Cập nhật", row);
            showToast("Đã cập nhật " + row[page.columns[0][0]] + ".");
          }
        });
        return;
      }
      if (event.target.closest("#crm-create")) {
        var newRow = {};
        page.columns.forEach(function (column) { newRow[column[0]] = ""; });
        openRecordDialog("Tạo mới · " + page.title, recordFields(page, newRow, true), newRow, "Tạo bản ghi", function (createdRow) {
          page.columns.forEach(function (column) {
            var key = column[0];
            if (typeof page.defaultRows[0][key] === "number") createdRow[key] = Number(createdRow[key]) || 0;
          });
          page.rows.unshift(createdRow);
          document.querySelectorAll(".crm-tab").forEach(function (tab) { tab.classList.toggle("active", tab.dataset.filter === "all"); });
          document.getElementById("crm-search").value = "";
          renderTable(page);
          if (saveDemoData("rows:" + page.code, page.rows)) {
            recordPageActivity(page, "Tạo", createdRow);
            showToast("Đã tạo bản ghi mới trong " + page.title + ".");
          }
        });
      }
    });
  }

  function renderQuotesOrders() {
    var orders = defaultQuoteOrders();
    var statusLabels = { pending: "Chờ duyệt", approved: "Đã duyệt", rejected: "Từ chối" };
    var defaultOrders = cloneDemoData(orders);
    orders = loadDemoData("C04", orders, isQuoteOrderList);
    var currentUserName = "Nguyễn Minh Anh";
    var filter = "all";
    var content = document.getElementById("crm-content");

    content.innerHTML =
      '<section class="crm-heading"><div><h1>Báo giá & Đơn hàng<span class="crm-code">C04</span></h1><p>Quản lý báo giá, chiết khấu, hợp đồng và công nợ; theo dõi trạng thái và phê duyệt theo vai trò trong nhóm kinh doanh.</p></div><div class="crm-approval-heading-actions"><a class="crm-btn" href="c03-pipeline.html">Pipeline Team (C03-01)</a><button class="crm-btn" id="approval-create">+ Tạo báo giá</button><button class="crm-btn" id="approval-reset">Khôi phục mẫu</button><button class="crm-btn primary" id="approval-all">Duyệt nhanh tất cả</button></div></section>' +
      '<section class="crm-kpis"><article class="crm-kpi"><span id="approval-pending-label">Đơn chờ tôi duyệt</span><strong id="approval-pending-count">2</strong><small id="approval-scope">Phạm vi: Nhóm Kinh doanh B2B</small></article><article class="crm-kpi"><span>Đã duyệt trong tháng</span><strong id="approval-approved-count">2</strong><small>Tự động cập nhật C03 Pipeline</small></article><article class="crm-kpi"><span>Tổng giá trị báo giá Team</span><strong>1,28 tỷ</strong><small>Trong hạn mức cho phép</small></article><article class="crm-kpi"><span>Doanh số tháng / Chỉ tiêu</span><strong>18 / 20</strong><small>2 cơ hội sắp chốt</small></article></section>' +
      '<section class="crm-panel"><div class="crm-toolbar"><div class="crm-tabs" id="approval-tabs"></div><span class="crm-spacer"></span><input id="approval-search" class="crm-search" type="search" placeholder="Tìm mã đơn, nhân sự, khách hàng…" aria-label="Tìm đơn hàng"><select id="approval-type" class="crm-select" aria-label="Lọc loại đơn"><option value="">Tất cả loại đơn</option><option>Báo giá</option><option>Chiết khấu</option><option>Hợp đồng</option><option>Công nợ</option></select></div><div class="crm-scroll"><table class="crm-approval-table"><thead><tr><th>MÃ ĐƠN</th><th>NHÂN SỰ</th><th>KHÁCH HÀNG</th><th>LOẠI ĐƠN</th><th>GIÁ TRỊ · NGÀY</th><th>TRẠNG THÁI</th><th>THAO TÁC (RBAC)</th></tr></thead><tbody id="approval-table-body"></tbody></table></div><div class="crm-approval-empty" id="approval-empty" hidden>Không có đơn phù hợp.</div></section>';

    function renderOrders() {
      var query = document.getElementById("approval-search").value.toLocaleLowerCase("vi");
      var type = document.getElementById("approval-type").value;
      var roleCode = document.querySelector(".crm-role").value;
      var canApprove = roleCode === "MGR" || roleCode === "DIR";
      var scopedOrders = roleCode === "SALE"
        ? orders.filter(function (order) { return order.name === currentUserName; })
        : orders;
      var visibleOrders = scopedOrders.filter(function (order) {
        var matchesFilter = filter === "all" || order.status === filter;
        var searchable = [order.id, order.name, order.employeeId, order.customer, order.type, order.value].join(" ").toLocaleLowerCase("vi");
        return matchesFilter && (!type || order.type === type) && searchable.indexOf(query) !== -1;
      });
      var rows = visibleOrders.map(function (order) {
        var initialsText = initials(order.name);
        var statusClassName = order.status === "approved" ? "good" : order.status === "rejected" ? "bad" : "warn";
        var canManage = canApprove || order.name === currentUserName;
        var actions = '<div class="crm-approval-actions">' +
          (order.status === "pending" && canApprove
            ? '<button class="crm-approval-action approve" data-approval-action="approved" data-order-id="' + esc(order.id) + '">Duyệt</button><button class="crm-approval-action reject" data-approval-action="rejected" data-order-id="' + esc(order.id) + '">Từ chối</button>'
            : "") +
          (canManage && order.status === "pending"
            ? '<button class="crm-row-action" data-order-edit="' + esc(order.id) + '">Sửa</button>'
            : '<span class="crm-approval-view">Chỉ xem</span>') +
          (canManage ? '<button class="crm-row-delete" data-order-delete="' + esc(order.id) + '">Xóa</button>' : "") +
          "</div>";
        return '<tr><td class="crm-id">' + esc(order.id) + '</td><td><div class="crm-owner"><span class="crm-avatar crm-approval-avatar">' + esc(initialsText) + '</span><div><strong>' + esc(order.name) + '</strong><small>' + esc(order.employeeId) + '</small></div></div></td><td>' + esc(order.customer) + '</td><td><strong>' + esc(order.type) + '</strong></td><td>' + esc(order.value) + '</td><td><span class="crm-status ' + statusClassName + '">' + statusLabels[order.status] + '</span></td><td>' + actions + '</td></tr>';
      }).join("");
      var counts = { all: scopedOrders.length, pending: 0, approved: 0, rejected: 0 };
      scopedOrders.forEach(function (order) { counts[order.status] += 1; });

      document.getElementById("approval-table-body").innerHTML = rows;
      document.getElementById("approval-empty").hidden = visibleOrders.length > 0;
      document.getElementById("approval-pending-count").textContent = counts.pending;
      document.getElementById("approval-approved-count").textContent = counts.approved;
      document.getElementById("approval-pending-label").textContent = roleCode === "SALE" ? "Đơn của tôi chờ duyệt" : roleCode === "DIR" ? "Đơn chờ phê duyệt" : "Đơn chờ tôi duyệt";
      document.getElementById("approval-scope").textContent = roleCode === "SALE" ? "Phạm vi: Cá nhân" : roleCode === "DIR" ? "Phạm vi: Toàn công ty" : "Phạm vi: Nhóm Kinh doanh B2B";
      document.getElementById("approval-all").disabled = !canApprove;
      document.getElementById("approval-tabs").innerHTML = [
        ["all", "Tất cả"], ["pending", "Chờ duyệt"], ["approved", "Đã duyệt"], ["rejected", "Từ chối"]
      ].map(function (item) {
        return '<button class="crm-tab' + (filter === item[0] ? " active" : "") + '" data-approval-filter="' + item[0] + '">' + item[1] + " (" + counts[item[0]] + ")</button>";
      }).join("");
      updateQuoteOrderBadge(counts.pending, roleCode);
    }

    content.addEventListener("click", function (event) {
      var filterButton = event.target.closest("[data-approval-filter]");
      if (filterButton) {
        filter = filterButton.dataset.approvalFilter;
        renderOrders();
        return;
      }
      var actionButton = event.target.closest("[data-approval-action]");
      if (actionButton) {
        var roleCode = document.querySelector(".crm-role").value;
        if (roleCode !== "MGR" && roleCode !== "DIR") return;
        var order = orders.find(function (item) { return item.id === actionButton.dataset.orderId; });
        if (order && order.status === "pending") {
          order.status = actionButton.dataset.approvalAction;
          renderOrders();
          if (saveDemoData("C04", orders)) {
            recordDashboardActivity((order.status === "approved" ? "Duyệt" : "Từ chối") + " báo giá " + order.id + " · " + order.customer);
            showToast((order.status === "approved" ? "Đã duyệt " : "Đã từ chối ") + order.id + ".");
          }
        }
        return;
      }
      var editOrderButton = event.target.closest("[data-order-edit]");
      if (editOrderButton) {
        var orderToEdit = orders.find(function (item) { return item.id === editOrderButton.dataset.orderEdit; });
        if (!orderToEdit || orderToEdit.status !== "pending") return;
        openRecordDialog("Cập nhật báo giá · " + orderToEdit.id, [
          { key: "customer", label: "Khách hàng", required: true },
          { key: "type", label: "Loại đơn", options: ["Báo giá", "Chiết khấu", "Hợp đồng", "Công nợ"] },
          { key: "value", label: "Giá trị / nội dung", required: true }
        ], orderToEdit, "Lưu thay đổi", function (formValues) {
          orderToEdit.customer = formValues.customer;
          orderToEdit.type = formValues.type;
          orderToEdit.value = formValues.value;
          renderOrders();
          if (saveDemoData("C04", orders)) {
            recordDashboardActivity("Cập nhật báo giá " + orderToEdit.id + " · " + orderToEdit.customer);
            showToast("Đã cập nhật " + orderToEdit.id + ".");
          }
        });
        return;
      }
      var deleteOrderButton = event.target.closest("[data-order-delete]");
      if (deleteOrderButton) {
        var orderToDelete = orders.find(function (item) { return item.id === deleteOrderButton.dataset.orderDelete; });
        if (!orderToDelete) return;
        if (!resetConfirmed("Xóa báo giá " + orderToDelete.id + "?")) return;
        orders.splice(orders.indexOf(orderToDelete), 1);
        renderOrders();
        if (saveDemoData("C04", orders)) {
          recordDashboardActivity("Xóa báo giá " + orderToDelete.id + " · " + orderToDelete.customer);
          showToast("Đã xóa " + orderToDelete.id + ".");
        }
        return;
      }
      if (event.target.closest("#approval-create")) {
        var roleCodeForCreate = document.querySelector(".crm-role").value;
        var creator = roleCodeForCreate === "DIR"
          ? ["Phạm Đức Long", "NV0131"]
          : roleCodeForCreate === "MGR"
            ? ["Trần Quốc Bảo", "NV0118"]
            : [currentUserName, "NV0102"];
        var newOrder = {
          id: (function () {
            var sequence = orders.length + 1;
            var id;
            do {
              id = "BG-DEMO-" + String(sequence++).padStart(2, "0");
            } while (orders.some(function (order) { return order.id === id; }));
            return id;
          }()),
          name: creator[0],
          employeeId: creator[1],
          customer: "",
          type: "Báo giá",
          value: "",
          status: "pending"
        };
        openRecordDialog("Tạo báo giá", [
          { key: "customer", label: "Khách hàng", required: true },
          { key: "type", label: "Loại đơn", options: ["Báo giá", "Chiết khấu", "Hợp đồng", "Công nợ"] },
          { key: "value", label: "Giá trị / nội dung", required: true }
        ], newOrder, "Gửi phê duyệt", function (formValues) {
          newOrder.customer = formValues.customer;
          newOrder.type = formValues.type;
          newOrder.value = formValues.value;
          orders.unshift(newOrder);
          filter = "all";
          renderOrders();
          if (saveDemoData("C04", orders)) {
            recordDashboardActivity("Tạo báo giá " + newOrder.id + " · " + newOrder.customer);
            showToast("Đã gửi " + newOrder.id + " để phê duyệt.");
          }
        });
        return;
      }
      if (event.target.closest("#approval-reset")) {
        if (!resetConfirmed("Khôi phục báo giá mẫu? Các thay đổi demo của C04 sẽ bị xóa.")) return;
        orders = cloneDemoData(defaultOrders);
        filter = "all";
        renderOrders();
        if (removeDemoData("C04")) showToast("Đã khôi phục dữ liệu mẫu C04.");
        return;
      }
      if (event.target.closest("#approval-all")) {
        var roleCode = document.querySelector(".crm-role").value;
        if (roleCode !== "MGR" && roleCode !== "DIR") return;
        var approvedCount = 0;
        var approvedOrders = [];
        orders.forEach(function (order) {
          if (order.status === "pending") {
            order.status = "approved";
            approvedCount += 1;
            approvedOrders.push(order);
          }
        });
        renderOrders();
        if (approvedCount && saveDemoData("C04", orders)) {
          approvedOrders.forEach(function (order) {
            recordDashboardActivity("Duyệt báo giá " + order.id + " · " + order.customer);
          });
          showToast("Đã duyệt " + approvedCount + " báo giá.");
        }
      }
    });
    document.getElementById("approval-search").addEventListener("input", renderOrders);
    document.getElementById("approval-type").addEventListener("change", renderOrders);
    document.querySelector(".crm-role").addEventListener("change", renderOrders);
    renderOrders();
  }

  function renderReports() {
    var chartPeriods = {
      month: [["T7", 44], ["T8", 58], ["T9", 51], ["T10", 72], ["T11", 66], ["T12", 88]],
      quarter: [["T10", 72], ["T11", 66], ["T12", 88]],
      year: [["T1", 36], ["T2", 42], ["T3", 48], ["T4", 45], ["T5", 54], ["T6", 61], ["T7", 44], ["T8", 58], ["T9", 51], ["T10", 72], ["T11", 66], ["T12", 88]]
    };
    function renderBars(period) {
      return chartPeriods[period].map(function (item) {
        return '<div class="crm-bar-col"><div class="crm-bar" style="height:' + item[1] + '%"></div><span>' + item[0] + "</span></div>";
      }).join("");
    }
    var defaultGoals = [
      { team: "Kinh doanh B2B", actual: 4.6, target: 5 },
      { team: "Kinh doanh SME", actual: 2.3, target: 3 },
      { team: "Khách hàng chiến lược", actual: 2, target: 3 }
    ];
    var goals = loadDemoData("C07-goals", defaultGoals, function (value) {
      return Array.isArray(value) && value.every(function (goal) {
        return goal && typeof goal.team === "string" && goal.team.trim() &&
          Number.isFinite(Number(goal.actual)) && Number(goal.actual) >= 0 &&
          Number.isFinite(Number(goal.target)) && Number(goal.target) > 0;
      });
    });
    function renderGoals() {
      return goals.map(function (goal, index) {
        var progress = Math.max(0, Math.min(100, Math.round(Number(goal.actual) / Number(goal.target) * 100)));
        return '<div><div class="crm-funnel-row"><strong>' + esc(goal.team) + '</strong><span>' +
          esc(Number(goal.actual).toLocaleString("vi-VN")) + " / " + esc(Number(goal.target).toLocaleString("vi-VN")) +
          ' tỷ <button class="crm-row-action" data-goal-edit="' + index + '">Sửa</button> <button class="crm-row-delete" data-goal-delete="' + index + '">Xóa</button></span></div>' +
          '<div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:' + progress + '%"></div></div></div>';
      }).join("") || '<div class="crm-empty">Chưa có mục tiêu cho kỳ này.</div>';
    }
    var ranking = [["Nguyễn Minh Anh", "2,45 tỷ"], ["Trần Quốc Bảo", "1,92 tỷ"], ["Lê Thu Hương", "1,68 tỷ"], ["Phạm Đức Long", "1,24 tỷ"]];
    var rankingHtml = ranking.map(function (item, index) {
      return '<div class="crm-report-item"><div><strong>' + (index + 1) + ". " + item[0] + "</strong><small>Doanh số ghi nhận kỳ này</small></div><strong>" + item[1] + "</strong></div>";
    }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>KPI Doanh số<span class="crm-code">C07</span></h1><p>Theo dõi doanh thu thực đạt, mức hoàn thành chỉ tiêu và hiệu suất theo nhóm kinh doanh.</p></div><select class="crm-role" id="report-period" aria-label="Kỳ báo cáo"><option value="month">Tháng 12/2026</option><option value="quarter">Quý 4/2026</option><option value="year">Năm 2026</option></select></section>' +
      '<section class="crm-kpis"><article class="crm-kpi"><span>Doanh thu thực đạt</span><strong id="kpi-revenue">6,84 tỷ</strong><small>↑ 16% so với kỳ trước</small></article><article class="crm-kpi"><span>Hoàn thành chỉ tiêu</span><strong id="kpi-attainment">82%</strong><small id="kpi-target">8,2 / 10 tỷ đồng</small></article><article class="crm-kpi"><span>Lợi nhuận gộp</span><strong id="kpi-margin">1,97 tỷ</strong><small>Biên lợi nhuận 28,8%</small></article><article class="crm-kpi"><span>Tỷ lệ thắng cơ hội</span><strong id="kpi-win">24%</strong><small>↑ 3 điểm phần trăm</small></article></section>' +
      '<div class="crm-reports"><section class="crm-report-card"><h3 id="report-chart-title">Doanh thu theo tháng · tỷ đồng</h3><div class="crm-bars" id="report-chart">' + renderBars("month") + '</div></section><section class="crm-report-card"><div class="crm-section-title"><h3>Hoàn thành chỉ tiêu theo nhóm</h3><div class="crm-heading-actions"><button class="crm-btn primary" id="goal-create">+ Tạo mục tiêu</button><button class="crm-btn" id="goal-reset">Khôi phục mẫu</button></div></div><div class="crm-funnel" id="report-goals">' + renderGoals() + '</div></section><section class="crm-report-card"><h3>Top nhân viên theo doanh số</h3><div class="crm-report-list">' + rankingHtml + '</div></section><section class="crm-report-card"><h3>Cần chú ý</h3><div class="crm-report-list"><div class="crm-report-item"><div><strong>14 cơ hội sắp đến hạn</strong><small>Cập nhật kế hoạch chốt trong 7 ngày tới</small></div><span class="crm-status warn">Theo dõi</span></div><div class="crm-report-item"><div><strong>3 nhóm dưới 70% chỉ tiêu</strong><small>Rà soát pipeline và kế hoạch bán hàng</small></div><span class="crm-status bad">Cảnh báo</span></div><div class="crm-report-item"><div><strong>22 khách hàng giảm tương tác</strong><small>Chưa có hoạt động chăm sóc trong 30 ngày</small></div><span class="crm-status warn">Chăm sóc</span></div></div></section></div>';
    var periodValues = {
      month: ["6,84 tỷ", "82%", "1,97 tỷ", "24%", "8,2 / 10 tỷ đồng"],
      quarter: ["18,6 tỷ", "91%", "5,42 tỷ", "27%", "27,3 / 30 tỷ đồng"],
      year: ["62,4 tỷ", "87%", "18,1 tỷ", "26%", "104,4 / 120 tỷ đồng"]
    };
    var reportPeriod = loadDemoData("C07-period", "month", function (value) {
      return value === "month" || value === "quarter" || value === "year";
    });
    document.getElementById("report-period").value = reportPeriod;
    function updateReportPeriod(period) {
      var values = periodValues[period];
      document.getElementById("kpi-revenue").textContent = values[0];
      document.getElementById("kpi-attainment").textContent = values[1];
      document.getElementById("kpi-margin").textContent = values[2];
      document.getElementById("kpi-win").textContent = values[3];
      document.getElementById("kpi-target").textContent = values[4];
      document.getElementById("report-chart").innerHTML = renderBars(period);
      document.getElementById("report-chart-title").textContent =
        period === "quarter" ? "Doanh thu theo tháng · Quý 4 · tỷ đồng" :
          period === "year" ? "Doanh thu theo tháng · Năm 2026 · tỷ đồng" :
            "Doanh thu theo tháng · tỷ đồng";
    }
    updateReportPeriod(reportPeriod);
    document.getElementById("report-period").addEventListener("change", function () {
      updateReportPeriod(this.value);
      saveDemoData("C07-period", this.value);
    });
    document.getElementById("crm-content").addEventListener("click", function (event) {
      if (event.target.closest("#goal-create")) {
        openRecordDialog("Tạo mục tiêu doanh số", [
          { key: "team", label: "Nhóm kinh doanh", required: true },
          { key: "actual", label: "Thực đạt (tỷ đồng)", type: "number", min: 0, required: true },
          { key: "target", label: "Chỉ tiêu (tỷ đồng)", type: "number", min: 0.01, required: true }
        ], { team: "", actual: 0, target: 1 }, "Tạo mục tiêu", function (values) {
          goals.push({ team: values.team.trim(), actual: Number(values.actual), target: Number(values.target) });
          renderGoalsIntoPage();
          if (saveDemoData("C07-goals", goals)) showToast("Đã tạo mục tiêu cho " + values.team + ".");
        });
        return;
      }
      var editGoalButton = event.target.closest("[data-goal-edit]");
      if (editGoalButton) {
        var goalIndex = Number(editGoalButton.dataset.goalEdit);
        var goal = goals[goalIndex];
        if (!goal) return;
        openRecordDialog("Cập nhật mục tiêu doanh số", [
          { key: "team", label: "Nhóm kinh doanh", required: true },
          { key: "actual", label: "Thực đạt (tỷ đồng)", type: "number", min: 0, required: true },
          { key: "target", label: "Chỉ tiêu (tỷ đồng)", type: "number", min: 0.01, required: true }
        ], goal, "Lưu thay đổi", function (values) {
          goal.team = values.team.trim();
          goal.actual = Number(values.actual);
          goal.target = Number(values.target);
          renderGoalsIntoPage();
          if (saveDemoData("C07-goals", goals)) showToast("Đã cập nhật mục tiêu cho " + goal.team + ".");
        });
        return;
      }
      var deleteGoalButton = event.target.closest("[data-goal-delete]");
      if (deleteGoalButton) {
        var deleteIndex = Number(deleteGoalButton.dataset.goalDelete);
        var deleteGoal = goals[deleteIndex];
        if (!deleteGoal || !resetConfirmed("Xóa mục tiêu của nhóm " + deleteGoal.team + "?")) return;
        goals.splice(deleteIndex, 1);
        renderGoalsIntoPage();
        if (saveDemoData("C07-goals", goals)) showToast("Đã xóa mục tiêu của nhóm " + deleteGoal.team + ".");
        return;
      }
      if (event.target.closest("#goal-reset")) {
        if (!resetConfirmed("Khôi phục các mục tiêu doanh số mẫu?")) return;
        goals = cloneDemoData(defaultGoals);
        renderGoalsIntoPage();
        if (removeDemoData("C07-goals")) showToast("Đã khôi phục mục tiêu mẫu C07.");
      }
    });
    function renderGoalsIntoPage() {
      document.getElementById("report-goals").innerHTML = renderGoals();
    }
  }

  function renderAccessControl() {
    var roles = [
      ["SYSADMIN", "Quản trị hệ thống", "Cấu hình toàn hệ thống", 2],
      ["DIR", "Giám đốc", "Toàn công ty", 4],
      ["MGR", "Trưởng nhóm", "Nhóm phụ trách", 12],
      ["SALE", "Nhân viên kinh doanh", "Dữ liệu cá nhân", 48]
    ];
    var rights = [
      ["Dashboard & KPI", ["Đầy đủ", "Đầy đủ", "Theo nhóm", "Cá nhân"]],
      ["Lead & khách hàng", ["Đầy đủ", "Đầy đủ", "Theo nhóm", "Cá nhân"]],
      ["Cơ hội & báo giá", ["Đầy đủ", "Đầy đủ", "Theo nhóm", "Cá nhân"]],
      ["Phê duyệt chiết khấu", ["Đầy đủ", "Toàn công ty", "Theo nhóm", "—"]],
      ["Tích hợp hệ thống", ["Đầy đủ", "Chỉ xem", "—", "—"]],
      ["Người dùng & RBAC", ["Đầy đủ", "Chỉ xem", "—", "—"]]
    ];
    function permissionClass(value) {
      if (value === "Đầy đủ" || value === "Toàn công ty") return "";
      if (value === "Theo nhóm") return "team";
      if (value === "Cá nhân" || value === "Chỉ xem") return "own";
      return "none";
    }
    var users = [
      ["Nguyễn Minh Anh", "minhanh@1crm.vn", "SALE", "Kinh doanh B2B", "Đang hoạt động"],
      ["Trần Quốc Bảo", "quocbao@1crm.vn", "MGR", "Kinh doanh B2B", "Đang hoạt động"],
      ["Lê Thu Hương", "thuhuong@1crm.vn", "SALE", "Khách hàng chiến lược", "Đang hoạt động"],
      ["Phạm Đức Long", "duclong@1crm.vn", "DIR", "Ban điều hành", "Chờ kích hoạt"]
    ];
    var defaultState = cloneDemoData({ roles: roles, rights: rights, users: users });
    var savedState = loadDemoData("C10", defaultState, function (value) {
      return value && Array.isArray(value.roles) && Array.isArray(value.rights) && Array.isArray(value.users) &&
        value.roles.every(function (role) { return Array.isArray(role) && role.length === 4 && typeof role[0] === "string" && typeof role[1] === "string" && typeof role[2] === "string" && Number.isFinite(Number(role[3])); }) &&
        value.rights.every(function (right) { return Array.isArray(right) && typeof right[0] === "string" && Array.isArray(right[1]) && right[1].length === value.roles.length; }) &&
        value.users.every(function (user) { return Array.isArray(user) && user.length === 5 && value.roles.some(function (role) { return role[0] === user[2]; }); });
    });
    roles = savedState.roles;
    rights = savedState.rights;
    users = savedState.users;
    var content = document.getElementById("crm-content");
    var permissionOptions = ["—", "Chỉ xem", "Cá nhân", "Theo nhóm", "Toàn công ty", "Đầy đủ"];

    function render() {
      var roleCards = roles.map(function (role, index) {
        return '<article class="crm-role-card"><strong>' + esc(role[1]) + ' <span class="crm-code">' + esc(role[0]) + '</span></strong><small>' + esc(role[2]) + " · " + role[3] + ' người dùng</small><div style="margin-top:12px"><button class="crm-btn crm-rbac-action" data-role-index="' + index + '">Chỉnh sửa vai trò</button></div></article>';
      }).join("");
      var roleHeaders = roles.map(function (role) { return "<th>" + esc(role[0]) + "</th>"; }).join("");
      var permissionRows = rights.map(function (row, rowIndex) {
        var cells = roles.map(function (role, roleIndex) {
          var value = row[1][roleIndex] || "—";
          return '<td><button type="button" class="crm-permission crm-permission-button ' + permissionClass(value) + '" data-right-row="' + rowIndex + '" data-right-role="' + roleIndex + '" aria-label="' + esc(row[0] + ", " + role[0] + ": " + value + ", nhấn để đổi quyền") + '">' + esc(value) + "</button></td>";
        }).join("");
        return "<tr><td><strong>" + esc(row[0]) + "</strong></td>" + cells + "</tr>";
      }).join("");
      var userRows = users.map(function (user, index) {
        return "<tr><td><strong>" + esc(user[0]) + "</strong><br><small>" + esc(user[1]) + "</small></td><td>" + esc(user[2]) + "</td><td>" + esc(user[3]) + '</td><td><span class="crm-status ' + statusClass(user[4]) + '">' + esc(user[4]) + '</span></td><td><div class="crm-heading-actions"><button class="crm-row-action crm-rbac-action" data-user-index="' + index + '">Sửa</button><button class="crm-row-delete" data-user-delete="' + index + '">Xóa</button></div></td></tr>';
      }).join("");
      var userCount = users.reduce(function (total, user) { return total + (user[4] === "Đang hoạt động" ? 1 : 0); }, 0);
      content.innerHTML =
        '<section class="crm-heading"><div><h1>Cài đặt & Phân quyền<span class="crm-code">C10</span></h1><p>Quản lý vai trò, phạm vi dữ liệu và quyền thao tác theo RBAC. Nhấn vào quyền trong ma trận để thay đổi quyền demo.</p></div><div class="crm-heading-actions"><button class="crm-btn primary" id="rbac-create">+ Tạo vai trò</button><button class="crm-btn" id="rbac-reset">Khôi phục mẫu</button></div></section>' +
        '<div class="crm-section-title"><h2>Vai trò hệ thống</h2><span>' + roles.length + ' vai trò · phân quyền theo phạm vi dữ liệu</span></div><section class="crm-role-cards">' + roleCards + "</section>" +
        '<div class="crm-section-title"><h2>Ma trận quyền</h2><span>Nhấn một mức quyền để chuyển sang mức tiếp theo</span></div><section class="crm-panel crm-scroll"><table class="crm-permission-table"><thead><tr><th>MODULE / TÁC VỤ</th>' + roleHeaders + '</tr></thead><tbody>' + permissionRows + "</tbody></table></section>" +
        '<div class="crm-section-title"><h2>Người dùng & vai trò</h2><span>' + userCount + ' tài khoản đang hoạt động trong dữ liệu mẫu</span><button class="crm-btn primary" id="rbac-user-create">+ Thêm người dùng</button></div><section class="crm-panel crm-scroll"><table class="crm-user-table"><thead><tr><th>NGƯỜI DÙNG</th><th>VAI TRÒ</th><th>PHẠM VI</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody>' + userRows + "</tbody></table></section>";
    }

    render();
    content.addEventListener("click", function (event) {
      if (event.target.closest("#rbac-user-create")) {
        openRecordDialog("Thêm người dùng", [
          { key: "name", label: "Họ tên", required: true },
          { key: "email", label: "Email", type: "email", required: true },
          { key: "role", label: "Vai trò", options: roles.map(function (role) { return role[0]; }), required: true },
          { key: "scope", label: "Phạm vi dữ liệu", required: true },
          { key: "status", label: "Trạng thái", options: ["Đang hoạt động", "Chờ kích hoạt", "Tạm khóa"], required: true }
        ], { name: "", email: "", role: roles[0] ? roles[0][0] : "", scope: "", status: "Chờ kích hoạt" }, "Thêm người dùng", function (newUser) {
          var normalizedEmail = newUser.email.trim().toLocaleLowerCase("vi");
          if (users.some(function (user) { return user[1].toLocaleLowerCase("vi") === normalizedEmail; })) {
            showToast("Email này đã được sử dụng.");
            return false;
          }
          newUser.name = newUser.name.trim();
          newUser.email = newUser.email.trim();
          newUser.scope = newUser.scope.trim();
          var role = roles.find(function (item) { return item[0] === newUser.role; });
          if (!role) {
            showToast("Vui lòng chọn một vai trò hợp lệ.");
            return false;
          }
          users.push([newUser.name, newUser.email, newUser.role, newUser.scope, newUser.status]);
          role[3] = Number(role[3]) + 1;
          render();
          if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) showToast("Đã thêm người dùng " + newUser.name + ".");
        });
        return;
      }

      var deleteUserButton = event.target.closest("[data-user-delete]");
      if (deleteUserButton) {
        var deleteUserIndex = Number(deleteUserButton.dataset.userDelete);
        var deleteUser = users[deleteUserIndex];
        if (!deleteUser || !resetConfirmed("Xóa người dùng " + deleteUser[0] + "?")) return;
        var deleteUserRole = roles.find(function (role) { return role[0] === deleteUser[2]; });
        if (deleteUserRole) deleteUserRole[3] = Math.max(0, Number(deleteUserRole[3]) - 1);
        users.splice(deleteUserIndex, 1);
        render();
        if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) showToast("Đã xóa người dùng " + deleteUser[0] + ".");
        return;
      }

      var permissionButton = event.target.closest("[data-right-row]");
      if (permissionButton) {
        var rightRow = rights[Number(permissionButton.dataset.rightRow)];
        var roleIndex = Number(permissionButton.dataset.rightRole);
        var currentIndex = permissionOptions.indexOf(rightRow[1][roleIndex] || "—");
        rightRow[1][roleIndex] = permissionOptions[(currentIndex + 1) % permissionOptions.length];
        render();
        if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) {
          showToast("Đã cập nhật quyền " + roles[roleIndex][0] + " · " + rightRow[0] + ".");
        }
        return;
      }

      var userButton = event.target.closest("[data-user-index]");
      if (userButton) {
        var userIndex = Number(userButton.dataset.userIndex);
        var user = users[userIndex];
        openRecordDialog("Quản lý người dùng", [
          { key: "name", label: "Họ tên", required: true },
          { key: "email", label: "Email", type: "email", required: true },
          { key: "role", label: "Vai trò", options: roles.map(function (role) { return role[0]; }), required: true },
          { key: "scope", label: "Phạm vi dữ liệu", required: true },
          { key: "status", label: "Trạng thái", options: ["Đang hoạt động", "Chờ kích hoạt", "Tạm khóa"], required: true }
        ], { name: user[0], email: user[1], role: user[2], scope: user[3], status: user[4] }, "Lưu người dùng", function (updatedUser) {
          var normalizedEmail = updatedUser.email.trim().toLocaleLowerCase("vi");
          if (users.some(function (item, index) { return index !== userIndex && item[1].toLocaleLowerCase("vi") === normalizedEmail; })) {
            showToast("Email này đã được sử dụng.");
            return false;
          }
          var previousRoleCode = user[2];
          updatedUser.name = updatedUser.name.trim();
          updatedUser.email = updatedUser.email.trim();
          updatedUser.scope = updatedUser.scope.trim();
          if (previousRoleCode !== updatedUser.role) {
            var previousRole = roles.find(function (role) { return role[0] === previousRoleCode; });
            var updatedRole = roles.find(function (role) { return role[0] === updatedUser.role; });
            if (!updatedRole) {
              showToast("Vui lòng chọn một vai trò hợp lệ.");
              return false;
            }
            if (previousRole) previousRole[3] = Math.max(0, Number(previousRole[3]) - 1);
            updatedRole[3] = Number(updatedRole[3]) + 1;
          }
          users[userIndex] = [updatedUser.name, updatedUser.email, updatedUser.role, updatedUser.scope, updatedUser.status];
          render();
          if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) showToast("Đã cập nhật người dùng " + updatedUser.name + ".");
        });
        return;
      }

      var roleButton = event.target.closest("[data-role-index]");
      if (roleButton) {
        var roleIndexToEdit = Number(roleButton.dataset.roleIndex);
        var role = roles[roleIndexToEdit];
        openRecordDialog("Chỉnh sửa vai trò", [
          { key: "code", label: "Mã vai trò", required: true },
          { key: "name", label: "Tên vai trò", required: true },
          { key: "scope", label: "Phạm vi", required: true },
          { key: "users", label: "Số người dùng", type: "number", min: 0, required: true }
        ], { code: role[0], name: role[1], scope: role[2], users: role[3] }, "Lưu vai trò", function (updatedRole) {
          var previousCode = role[0];
          var nextCode = updatedRole.code.trim().toUpperCase();
          if (!/^[A-Z][A-Z0-9_-]*$/.test(nextCode) || roles.some(function (item, index) { return index !== roleIndexToEdit && item[0] === nextCode; })) {
            showToast("Mã vai trò không hợp lệ hoặc đã tồn tại.");
            return false;
          }
          role[0] = nextCode;
          role[1] = updatedRole.name;
          role[2] = updatedRole.scope;
          role[3] = Number(updatedRole.users);
          users.forEach(function (user) {
            if (user[2] === previousCode) user[2] = role[0];
          });
          render();
          if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) showToast("Đã cập nhật vai trò " + role[0] + ".");
        });
        return;
      }

      if (event.target.closest("#rbac-create")) {
        openRecordDialog("Tạo vai trò", [
          { key: "code", label: "Mã vai trò", required: true },
          { key: "name", label: "Tên vai trò", required: true },
          { key: "scope", label: "Phạm vi", required: true },
          { key: "users", label: "Số người dùng", type: "number", min: 0, required: true }
        ], { code: "", name: "", scope: "", users: 0 }, "Tạo vai trò", function (newRole) {
          var code = newRole.code.trim().toUpperCase();
          if (!/^[A-Z][A-Z0-9_-]*$/.test(code) || roles.some(function (role) { return role[0] === code; })) {
            showToast("Mã vai trò không hợp lệ hoặc đã tồn tại.");
            return false;
          }
          roles.push([code, newRole.name, newRole.scope, Number(newRole.users)]);
          rights.forEach(function (right) { right[1].push("—"); });
          render();
          if (saveDemoData("C10", { roles: roles, rights: rights, users: users })) showToast("Đã tạo vai trò " + code + ".");
        });
        return;
      }

      if (event.target.closest("#rbac-reset")) {
        if (!resetConfirmed("Khôi phục cài đặt mẫu C10? Các thay đổi demo về vai trò và quyền sẽ bị xóa.")) return;
        roles = cloneDemoData(defaultState.roles);
        rights = cloneDemoData(defaultState.rights);
        users = cloneDemoData(defaultState.users);
        render();
        if (removeDemoData("C10")) showToast("Đã khôi phục dữ liệu mẫu C10.");
      }
    });
  }

  function renderDashboard(quoteOrders) {
    var leadPage = pages.C01;
    var dashboardOrders = quoteOrders || loadDemoData("C04", defaultQuoteOrders(), isQuoteOrderList);
    ["C01", "C02", "C03", "C05"].forEach(function (code) { prepareListPage(pages[code]); });
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>Xin chào, Minh Anh <span class="crm-code">C00-02</span></h1><p>Tổng quan hoạt động kinh doanh và các việc cần ưu tiên hôm nay.</p></div><button class="crm-btn primary" id="dashboard-create-lead">+ Tạo lead</button></section>' +
      '<section class="crm-kpis crm-dashboard-kpis">' +
      '<article class="crm-kpi"><span>Giá trị báo giá đã duyệt</span><strong id="dashboard-kpi-approved-value">0 đ</strong><small id="dashboard-kpi-approved-period"></small></article>' +
      '<article class="crm-kpi"><span>Cơ hội đang mở</span><strong id="dashboard-kpi-opportunities">0</strong><small id="dashboard-kpi-opportunities-note"></small></article>' +
      '<article class="crm-kpi"><span>Lead mới</span><strong id="dashboard-kpi-leads">0</strong><small id="dashboard-kpi-leads-note"></small></article>' +
      '<article class="crm-kpi"><span>Việc cần xử lý</span><strong id="dashboard-kpi-tasks">0</strong><small id="dashboard-kpi-tasks-note"></small></article></section>' +
      '<div class="crm-reports">' +
      '<a class="crm-report-card crm-dashboard-pipeline-link" href="c03-pipeline.html"><h3>Pipeline theo giai đoạn</h3><div class="crm-funnel" id="dashboard-pipeline"></div><div class="crm-section-title"><span>Giá trị được tính từ C03</span><span class="crm-dashboard-pipeline-cta">Mở Pipeline →</span></div></a>' +
      '<section class="crm-report-card"><h3>Hoạt động gần đây</h3><div class="crm-report-list" id="dashboard-activities"></div></section>' +
      '<section class="crm-report-card"><h3>Việc cần ưu tiên</h3><div class="crm-report-list" id="dashboard-priorities"></div></section>' +
      '<section class="crm-report-card"><h3>Lối tắt</h3><div class="crm-dashboard-shortcuts">' +
      '<a class="crm-btn" href="c01-leads.html?create=1">+ Tạo Lead</a><a class="crm-btn" href="c02-customers.html?create=1">+ Tạo khách hàng</a>' +
      '<a class="crm-btn" href="c03-pipeline.html?create=1">+ Tạo cơ hội</a><a class="crm-btn" href="c04-orders.html?create=1">+ Tạo báo giá</a></div>' +
      '<div class="crm-section-title"><span>Quản lý các khu vực khác</span></div><div class="crm-report-list">' +
      '<div class="crm-report-item"><strong>Chiến dịch Marketing</strong><a href="c06-marketing.html">Theo dõi →</a></div>' +
      '<div class="crm-report-item"><strong>Báo cáo doanh số</strong><a href="c07-reports.html">Xem báo cáo →</a></div></div></section></div>';

    function records(code, key) {
      return pages[code].rows.filter(function (row) {
        return row && typeof row === "object" && !Array.isArray(row) &&
          typeof row[key] === "string" && row[key].trim() !== "";
      });
    }

    function renderDashboardData() {
      var leads = records("C01", "lead").filter(function (row) { return typeof row.status === "string"; });
      var customers = records("C02", "account");
      var opportunities = records("C03", "opportunity").filter(function (row) { return typeof row.stage === "string"; });
      var tickets = records("C05", "ticket").filter(function (row) { return typeof row.status === "string"; });
      var orders = dashboardOrders;
      var newLeads = leads.filter(function (row) { return row.status === "Mới"; });
      var openOpportunities = opportunities.filter(function (row) {
        return row.stage !== "Thắng" && row.stage !== "Thua";
      });
      var pendingQuotes = orders.filter(function (order) { return order.status === "pending"; });
      var openTickets = tickets.filter(function (row) { return row.status !== "Đã giải quyết"; });
      var customersToCare = customers.filter(function (row) { return row.status === "Cần chăm sóc"; });
      var now = new Date();
      var approvedQuoteValue = orders.reduce(function (total, order) {
        if (order.status !== "approved") return total;
        var amount = parseApprovedQuoteAmount(order.value, now.getMonth(), now.getFullYear());
        return total + (amount === null ? 0 : amount);
      }, 0);
      var totalTasks = newLeads.length + customersToCare.length + pendingQuotes.length + openTickets.length;
      var pipelineOpportunities = opportunities.filter(function (row) { return row.stage.trim() !== ""; });
      var pipelineStages = pages.C03.filters.filter(function (filter) { return filter[0] !== "all"; }).map(function (filter) { return filter[0]; });
      if (pipelineOpportunities.some(function (row) { return row.stage === "Thua"; }) && pipelineStages.indexOf("Thua") === -1) {
        pipelineStages.push("Thua");
      }
      pipelineOpportunities.forEach(function (row) {
        if (row.stage && pipelineStages.indexOf(row.stage) === -1) pipelineStages.push(row.stage);
      });
      var stageTotals = pipelineStages.map(function (stage) {
        var stageRows = pipelineOpportunities.filter(function (row) { return row.stage === stage; });
        var amount = stageRows.reduce(function (total, row) {
          var parsed = parsePipelineValue(row.value);
          return total + (parsed === null ? 0 : parsed);
        }, 0);
        return { stage: stage, count: stageRows.length, amount: amount };
      });
      var pipelineOpportunityCount = pipelineOpportunities.length;
      var priorityTasks = [];
      var priorityScores = { "cao": 3, "trung bình": 2, "thấp": 1 };
      function addPriorityTask(task) {
        var priority = typeof task.priority === "string" ? task.priority.trim().toLocaleLowerCase("vi") : "";
        task.priorityScore = priorityScores[priority] || 0;
        task.position = priorityTasks.length;
        priorityTasks.push(task);
      }
      function displayValue(value, fallback) {
        return typeof value === "string" && value.trim() ? value.trim() : fallback;
      }
      newLeads.forEach(function (row) {
        addPriorityTask({
          title: "Liên hệ Lead",
          object: displayValue(row.lead, "Lead chưa có tên"),
          module: "C01 · Lead",
          status: "Mới",
          href: "c01-leads.html"
        });
      });
      customersToCare.forEach(function (row) {
        addPriorityTask({
          title: "Chăm sóc khách hàng",
          object: displayValue(row.account, "Khách hàng chưa có tên"),
          module: "C02 · Khách hàng",
          status: "Cần chăm sóc",
          href: "c02-customers.html"
        });
      });
      openOpportunities.forEach(function (row) {
        if (!row.stage.trim()) return;
        addPriorityTask({
          title: "Theo dõi cơ hội",
          object: displayValue(row.opportunity, "Cơ hội chưa có tên"),
          module: "C03 · Cơ hội",
          status: row.stage.trim(),
          href: "c03-pipeline.html"
        });
      });
      pendingQuotes.forEach(function (order) {
        addPriorityTask({
          title: "Xem xét báo giá",
          object: displayValue(order.id, "Báo giá") + " · " + displayValue(order.customer, "Chưa có khách hàng"),
          module: "C04 · Báo giá",
          status: "Chờ duyệt",
          href: "c04-orders.html"
        });
      });
      openTickets.forEach(function (row) {
        var ticketObject = [row.ticket, row.subject, row.account].filter(function (value) {
          return typeof value === "string" && value.trim();
        }).join(" · ");
        addPriorityTask({
          title: "Xử lý ticket",
          object: displayValue(ticketObject, "Ticket chưa có thông tin"),
          module: "C05 · Ticket",
          status: row.status,
          priority: row.priority,
          href: "c05-support.html"
        });
      });
      priorityTasks.sort(function (a, b) {
        return b.priorityScore - a.priorityScore || a.position - b.position;
      });
      var activities = loadDashboardActivities() || [];

      document.getElementById("dashboard-kpi-approved-value").textContent = formatDashboardCurrency(approvedQuoteValue);
      document.getElementById("dashboard-kpi-approved-period").textContent =
        "Trong tháng " + String(now.getMonth() + 1).padStart(2, "0") + "/" + now.getFullYear();
      document.getElementById("dashboard-kpi-opportunities").textContent = formatDemoCount(openOpportunities.length);
      document.getElementById("dashboard-kpi-opportunities-note").textContent =
        formatDemoCount(opportunities.length) + " cơ hội trong Pipeline";
      document.getElementById("dashboard-kpi-leads").textContent = formatDemoCount(newLeads.length);
      document.getElementById("dashboard-kpi-leads-note").textContent = formatDemoCount(leads.length) + " Lead trong danh sách";
      document.getElementById("dashboard-kpi-tasks").textContent = formatDemoCount(totalTasks);
      document.getElementById("dashboard-kpi-tasks-note").textContent =
        "Lead " + formatDemoCount(newLeads.length) +
        " · Khách hàng " + formatDemoCount(customersToCare.length) +
        " · Báo giá " + formatDemoCount(pendingQuotes.length) +
        " · Ticket " + formatDemoCount(openTickets.length);

      document.getElementById("dashboard-pipeline").innerHTML = pipelineOpportunityCount
        ? stageTotals.map(function (item) {
          var progress = item.count / pipelineOpportunityCount * 100;
          return '<div><div class="crm-funnel-row"><strong>' + esc(item.stage) + '</strong><span>' +
            formatDemoCount(item.count) + " cơ hội · " + esc(formatPipelineValue(item.amount)) +
            '</span></div><div class="crm-funnel-track" role="progressbar" aria-label="' + esc(item.stage) +
            '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(progress) +
            '"><div class="crm-funnel-fill" style="width:' + Math.max(0, Math.min(100, progress)) + '%"></div></div></div>';
        }).join("")
        : '<div class="crm-empty">Chưa có dữ liệu cơ hội trong C03.</div>';

      document.getElementById("dashboard-activities").innerHTML = activities.length
        ? activities.slice(0, 8).map(function (activity) {
          var module = dashboardActivityModule(activity.message);
          var content = '<div><strong>' + esc(activity.actor) + '</strong><small>' +
            esc(activity.message) + '</small><small>' +
            esc(module ? module.code + " · " + module.label : "Module chưa xác định") +
            '</small></div><time class="crm-dashboard-activity-time" datetime="' +
            esc(activity.timestamp) + '">' + esc(formatActivityTime(activity.timestamp)) + "</time>";
          return module
            ? '<a class="crm-report-item crm-dashboard-activity-link" href="' + module.href + '">' + content + "</a>"
            : '<div class="crm-report-item">' + content + "</div>";
        }).join("")
        : '<div class="crm-empty">Chưa có hoạt động được ghi nhận.</div>';

      var visiblePriorityTasks = priorityTasks.slice(0, 8);
      document.getElementById("dashboard-priorities").innerHTML = priorityTasks.length
        ? '<div class="crm-dashboard-priority-summary">Hiển thị ' + formatDemoCount(visiblePriorityTasks.length) +
          " / " + formatDemoCount(priorityTasks.length) + " công việc</div>" +
          visiblePriorityTasks.map(function (task) {
            var priorityNote = task.priority
              ? '<small>Ưu tiên: ' + esc(task.priority) + '</small>'
              : "";
            return '<a class="crm-report-item crm-dashboard-priority-link" href="' + task.href +
              '"><div class="crm-dashboard-priority-copy"><strong>' + esc(task.title) + '</strong><small>' +
              esc(task.object) + " · " + esc(task.module) + '</small>' + priorityNote +
              '</div><span class="crm-status ' + statusClass(task.status) + '">' +
              esc(task.status) + "</span></a>";
          }).join("")
        : '<div class="crm-empty">Hiện không có công việc cần ưu tiên.</div>';
    }

    renderDashboardData();
    document.getElementById("dashboard-create-lead").addEventListener("click", function () {
      var newLead = {};
      leadPage.columns.forEach(function (column) { newLead[column[0]] = ""; });
      openRecordDialog("Tạo lead mới", recordFields(leadPage, newLead, true), newLead, "Tạo lead", function (values) {
        leadPage.columns.forEach(function (column) {
          var key = column[0];
          newLead[key] = typeof leadPage.defaultRows[0][key] === "number" ? Number(values[key]) || 0 : values[key];
        });
        leadPage.rows.unshift(newLead);
        if (saveDemoData("rows:C01", leadPage.rows)) {
          recordPageActivity(leadPage, "Tạo", newLead);
          renderDashboardData();
          showToast("Đã tạo lead " + newLead.lead + ".");
        }
      });
    });
  }

  function showToast(message) {
    var previous = document.querySelector(".crm-toast");
    if (previous) previous.remove();
    var toast = document.createElement("div");
    toast.className = "crm-toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(function () { toast.remove(); }, 2600);
  }

  function init() {
    var app = document.getElementById("crm-app");
    if (!app) return;
    app.classList.add("crm-app");
    var pageCode = app.dataset.page;
    var page = pages[pageCode];
    if (!page && pageCode !== "C07" && pageCode !== "C00" && pageCode !== "C04" && pageCode !== "C10") {
      app.textContent = "Không tìm thấy trang CRM được yêu cầu.";
      return;
    }
    if (page) {
      page.defaultRows = cloneDemoData(page.rows);
      page.rows = loadDemoData("rows:" + pageCode, page.rows, function (value) {
        return isRecordList(value, page.defaultRows);
      });
    }
    document.title = "1CRM | " + (page ? page.title : pageCode === "C00" ? "Dashboard" : pageCode === "C04" ? "Báo giá & Đơn hàng" : pageCode === "C10" ? "Cài đặt & Phân quyền" : "KPI Doanh số");
    var nav = "";
    var activeGroup = "";
    navigation.forEach(function (item) {
      if (item[3] !== activeGroup) {
        activeGroup = item[3];
        nav += '<div class="crm-group">' + activeGroup + "</div>";
      }
      var active = item[0] === pageCode || (pageCode === "C00" && item[0] === "C00-02") ? " active" : "";
      var badge = item[0] === "C04" ? '<span class="crm-nav-badge" hidden></span>' : "";
      nav += '<a class="crm-nav' + active + '" href="' + item[2] + '"><code>' + item[0] + "</code> " + item[1] + (badge ? " " + badge : "") + "</a>";
    });
    var currentTitle = page ? esc(page.title) : pageCode === "C00" ? "Dashboard" : pageCode === "C04" ? "Báo giá & Đơn hàng" : pageCode === "C10" ? "Cài đặt & Phân quyền" : "KPI Doanh số";
    app.innerHTML = '<aside class="crm-side"><div class="crm-brand"><img class="crm-logo" src="crm-logo.svg" alt=""><div><strong>1CRM</strong><small>CRM Workspace</small></div></div>' + nav + '</aside><main class="crm-main"><header class="crm-top"><div class="crm-crumb"><a href="index.html">1CRM</a> / <b>' + currentTitle + '</b></div><label class="crm-crumb">Vai trò: <select class="crm-role" aria-label="Vai trò"><option value="SALE">SALE · Cá nhân</option><option value="MGR" selected>MGR · Nhóm kinh doanh</option><option value="DIR">DIR · Toàn công ty</option></select></label></header><div class="crm-content" id="crm-content"></div></main>';
    var style = document.createElement("style");
    style.textContent = styles;
    document.head.appendChild(style);
    var roleSelect = app.querySelector(".crm-top .crm-role");
    var activeRole = loadDemoData("active-role", "MGR", function (value) {
      return value === "SALE" || value === "MGR" || value === "DIR";
    });
    roleSelect.value = activeRole;
    var quoteOrdersForBadge = pageCode === "C04"
      ? null
      : loadDemoData("C04", defaultQuoteOrders(), isQuoteOrderList);
    var pendingQuoteCountForBadge = quoteOrdersForBadge
      ? quoteOrdersForBadge.filter(function (order) { return order.status === "pending"; }).length
      : 0;
    if (quoteOrdersForBadge) updateQuoteOrderBadge(pendingQuoteCountForBadge, roleSelect.value);
    roleSelect.addEventListener("change", function () {
      saveDemoData("active-role", this.value);
      if (quoteOrdersForBadge) updateQuoteOrderBadge(pendingQuoteCountForBadge, this.value);
    });
    if (page) renderListPage(page);
    else if (pageCode === "C00") renderDashboard(quoteOrdersForBadge);
    else if (pageCode === "C04") renderQuotesOrders();
    else if (pageCode === "C10") renderAccessControl();
    else renderReports();
    if (new URLSearchParams(window.location.search).get("create") === "1") {
      var createButton = document.getElementById(pageCode === "C04" ? "approval-create" : pageCode === "C00" ? "dashboard-create-lead" : "crm-create");
      if (createButton) {
        createButton.click();
        window.history.replaceState(null, "", window.location.pathname + window.location.hash);
      }
    }
  }

  init();
}());
