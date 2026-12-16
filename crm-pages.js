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
      filters: [["all", "Tất cả"], ["Đang chạy", "Đang chạy"], ["Bản nháp", "Bản nháp"], ["Đã kết thúc", "Đã kết thúc"]],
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
    .crm-brand{display:flex;align-items:center;gap:12px;padding-bottom:16px;margin-bottom:12px;border-bottom:1px solid #ffffff22}.crm-logo{display:grid;width:44px;height:44px;place-items:center;border-radius:10px;background:var(--primary);font-weight:800}.crm-brand strong{display:block;font-size:17px}.crm-brand small{color:#9fb0cc}
    .crm-group{margin:18px 8px 6px;color:#8fa0bd;font-size:12px;font-weight:600;letter-spacing:.08em}.crm-nav{display:flex;gap:8px;align-items:center;padding:10px;border-radius:10px;color:#dbe4f3;text-decoration:none}.crm-nav:hover{background:#ffffff16}.crm-nav.active{background:var(--primary);color:#fff;font-weight:600}.crm-nav code{color:#8fa0bd;font:11px ui-monospace,Consolas,monospace}.crm-nav.active code{color:#d6e6ff}.crm-nav-badge{margin-left:auto;background:#ffffff40;border-radius:99px;padding:1px 9px;font-size:13px}
    .crm-main{min-width:0}.crm-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 26px;background:var(--card);border-bottom:1px solid var(--line)}.crm-crumb{color:var(--muted)}.crm-crumb b{color:var(--text)}.crm-role{padding:7px 10px;border:1px solid #b9d4f7;border-radius:9px;background:var(--soft);color:var(--primary);font:600 13px inherit}
    .crm-content{padding:24px 26px}.crm-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:22px 24px;border:1px solid var(--line);border-radius:16px;background:var(--card)}.crm-heading h1{margin:0 0 5px;font-size:25px}.crm-heading p{margin:0;color:var(--muted)}.crm-code{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:var(--navy);color:white;font:700 12px ui-monospace,Consolas,monospace;vertical-align:middle}
    .crm-btn{padding:9px 13px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--text);font:600 13px inherit;cursor:pointer;white-space:nowrap}.crm-btn.primary{border-color:var(--primary);background:var(--primary);color:white}.crm-btn:hover{filter:brightness(.97)}.crm-btn:disabled{opacity:.55;cursor:not-allowed}
    .crm-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:16px 0}.crm-kpi{padding:17px 18px;border:1px solid var(--line);border-left:4px solid var(--primary);border-radius:13px;background:var(--card)}.crm-kpi span{color:var(--muted)}.crm-kpi strong{display:block;margin:4px 0;font-size:26px}.crm-kpi small{color:var(--green)}
    .crm-panel{border:1px solid var(--line);border-radius:15px;background:var(--card);overflow:hidden}.crm-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 16px}.crm-tabs{display:flex;flex-wrap:wrap;gap:5px}.crm-tab{padding:7px 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--text);font:600 13px inherit;cursor:pointer}.crm-tab.active{border-color:#bdd5f5;background:var(--soft);color:var(--primary)}.crm-spacer{flex:1}
    .crm-search,.crm-select{padding:8px 10px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--text);font:inherit}.crm-search{min-width:220px}.crm-scroll{overflow:auto}table{width:100%;min-width:800px;border-collapse:collapse}th{padding:12px 14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#f8fafc;color:var(--muted);font-size:11px;letter-spacing:.06em;text-align:left;white-space:nowrap}td{padding:13px 14px;border-bottom:1px solid var(--line);vertical-align:middle}tbody tr:last-child td{border-bottom:0}.crm-id{color:var(--primary);font:700 12px ui-monospace,Consolas,monospace}.crm-owner{display:flex;align-items:center;gap:8px;white-space:nowrap}.crm-avatar{display:grid;width:31px;height:31px;place-items:center;border:1px solid #bdd5f5;border-radius:50%;background:var(--soft);color:var(--primary);font-size:11px;font-weight:700}.crm-status{display:inline-block;padding:4px 9px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12px;font-weight:600;white-space:nowrap}.crm-status.good{background:var(--green-soft);color:var(--green)}.crm-status.warn{background:var(--amber-soft);color:var(--amber)}.crm-status.bad{background:var(--red-soft);color:var(--red)}.crm-row-action{padding:6px 9px;border:0;border-radius:7px;background:var(--soft);color:var(--primary);font:600 12px inherit;cursor:pointer}.crm-empty{padding:28px;text-align:center;color:var(--muted)}.crm-toast{position:fixed;right:20px;bottom:20px;padding:12px 16px;border-radius:10px;background:var(--navy);color:#fff;box-shadow:0 8px 30px #15233b33}
    .crm-section-title{display:flex;justify-content:space-between;align-items:center;margin:20px 0 12px}.crm-section-title h2{margin:0;font-size:17px}.crm-section-title span{color:var(--muted);font-size:13px}.crm-reports{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:16px}.crm-report-card{padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.crm-report-card h3{margin:0 0 14px;font-size:15px}.crm-bars{display:flex;align-items:flex-end;gap:14px;height:180px;padding:12px 5px 0;border-bottom:1px solid var(--line)}.crm-bar-col{display:flex;flex:1;height:100%;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;color:var(--muted);font-size:11px}.crm-bar{width:min(34px,70%);min-height:8px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#4a91e8,#1d6fd8)}.crm-funnel{display:grid;gap:10px}.crm-funnel-row{display:flex;justify-content:space-between;gap:10px;color:var(--muted);font-size:13px}.crm-funnel-track{height:8px;margin-top:5px;border-radius:99px;background:#edf1f7;overflow:hidden}.crm-funnel-fill{height:100%;border-radius:inherit;background:var(--primary)}.crm-report-list{display:grid;gap:12px}.crm-report-item{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--line)}.crm-report-item:last-child{padding:0;border:0}.crm-report-item small{display:block;color:var(--muted)}
    .crm-progress{display:flex;align-items:center;gap:8px;min-width:110px}.crm-progress-track{height:7px;flex:1;border-radius:99px;background:#edf1f7;overflow:hidden}.crm-progress-fill{height:100%;border-radius:inherit;background:var(--primary)}.crm-progress strong{font-size:12px}
    .crm-role-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}.crm-role-card{padding:16px;border:1px solid var(--line);border-radius:13px;background:var(--card)}.crm-role-card strong{display:block;margin-bottom:4px}.crm-role-card small{color:var(--muted)}.crm-permission{display:inline-block;padding:4px 8px;border-radius:99px;background:var(--green-soft);color:var(--green);font-size:12px;font-weight:700;white-space:nowrap}.crm-permission.team{background:var(--amber-soft);color:var(--amber)}.crm-permission.own{background:var(--soft);color:var(--primary)}.crm-permission.none{background:#f1f3f6;color:var(--muted)}
    .crm-approval-heading-actions{display:flex;flex-wrap:wrap;gap:8px}.crm-approval-table{min-width:860px}.crm-approval-table .crm-owner small{display:block;color:var(--muted);font-size:12px}.crm-approval-avatar{width:40px;height:40px;font-size:13px}.crm-approval-actions{display:flex;gap:8px;white-space:nowrap}.crm-approval-action{padding:6px 12px;border:0;border-radius:8px;font:600 13px inherit;cursor:pointer}.crm-approval-action.approve{background:var(--green-soft);color:var(--green)}.crm-approval-action.reject{background:var(--red-soft);color:var(--red)}.crm-approval-view{color:var(--muted);font-size:13px}.crm-approval-empty{padding:28px;text-align:center;color:var(--muted)}
    @media(max-width:1000px){.crm-app{grid-template-columns:1fr}.crm-side{display:none}.crm-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.crm-role-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.crm-content{padding:18px}.crm-reports{grid-template-columns:1fr}}
    @media(max-width:600px){.crm-top{padding:12px 16px}.crm-content{padding:14px}.crm-heading{display:block;padding:18px}.crm-heading .crm-btn{margin-top:14px}.crm-approval-heading-actions{margin-top:12px}.crm-approval-heading-actions .crm-btn{margin:0}.crm-kpis{grid-template-columns:1fr 1fr;gap:9px}.crm-kpi{padding:13px}.crm-kpi strong{font-size:22px}.crm-search{min-width:100%}.crm-spacer{display:none}.crm-toolbar{align-items:stretch}.crm-role{max-width:180px}.crm-crumb{font-size:12px}}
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
    if (/chờ|cần|cao|trung bình|rủi ro|đàm phán|liên hệ|đề xuất|bản nháp/i.test(value)) return "warn";
    return "";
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
      return "<tr>" + cells + '<td><button class="crm-row-action" data-row="' + page.rows.indexOf(row) + '">' + esc(page.action) + "</button></td></tr>";
    }).join("");
    document.getElementById("crm-table-body").innerHTML = body;
    document.getElementById("crm-empty").hidden = rows.length > 0;
  }

  function renderListPage(page) {
    var statHtml = page.stats.map(function (stat) {
      return '<article class="crm-kpi"><span>' + esc(stat[0]) + "</span><strong>" + esc(stat[1]) + "</strong><small>" + esc(stat[2]) + "</small></article>";
    }).join("");
    var tabHtml = page.filters.map(function (filter, index) {
      return '<button class="crm-tab' + (index === 0 ? " active" : "") + '" data-filter="' + esc(filter[0]) + '">' + esc(filter[1]) + "</button>";
    }).join("");
    var headHtml = page.columns.map(function (column) { return "<th>" + esc(column[1]) + "</th>"; }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>' + esc(page.title) + '<span class="crm-code">' + esc(page.code) + '</span></h1><p>' + esc(page.description) + '</p></div><button class="crm-btn primary" id="crm-create">+ Tạo mới</button></section>' +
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
      var action = event.target.closest(".crm-row-action");
      if (action) {
        showToast(page.action + " · " + page.rows[Number(action.dataset.row)][page.columns[0][0]]);
        return;
      }
      if (event.target.closest("#crm-create")) showToast("Đã mở biểu mẫu tạo mới " + page.title + ".");
    });
  }

  function renderQuotesOrders() {
    var orders = [
      { id: "BG-2612-01", name: "Nguyễn Minh Anh", employeeId: "NV0102", customer: "Công ty Hoàng Long", type: "Báo giá", value: "245.000.000 đ · 16/12/2026", status: "pending" },
      { id: "BG-2612-02", name: "Trần Quốc Bảo", employeeId: "NV0118", customer: "Tập đoàn An Phát", type: "Chiết khấu", value: "Giảm 12% · 14/12/2026", status: "pending" },
      { id: "BG-2612-03", name: "Lê Thu Hương", employeeId: "NV0145", customer: "Thiết bị Minh Châu", type: "Hợp đồng", value: "580.000.000 đ · 12/12/2026", status: "approved" },
      { id: "BG-2612-04", name: "Phạm Đức Long", employeeId: "NV0131", customer: "Vận tải Sao Việt", type: "Công nợ", value: "Gia hạn 15 ngày · 10/12/2026", status: "approved" }
    ];
    var statusLabels = { pending: "Chờ duyệt", approved: "Đã duyệt", rejected: "Từ chối" };
    var currentUserName = "Nguyễn Minh Anh";
    var filter = "all";
    var content = document.getElementById("crm-content");

    content.innerHTML =
      '<section class="crm-heading"><div><h1>Báo giá & Đơn hàng<span class="crm-code">C04</span></h1><p>Quản lý báo giá, chiết khấu, hợp đồng và công nợ; theo dõi trạng thái và phê duyệt theo vai trò trong nhóm kinh doanh.</p></div><div class="crm-approval-heading-actions"><a class="crm-btn" href="c03-pipeline.html">Pipeline Team (C03-01)</a><button class="crm-btn primary" id="approval-all">Duyệt nhanh tất cả</button></div></section>' +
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
        var actions = order.status === "pending" && canApprove
          ? '<div class="crm-approval-actions"><button class="crm-approval-action approve" data-approval-action="approved" data-order-id="' + esc(order.id) + '">Duyệt</button><button class="crm-approval-action reject" data-approval-action="rejected" data-order-id="' + esc(order.id) + '">Từ chối</button></div>'
          : '<span class="crm-approval-view">Chỉ xem</span>';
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
      var badge = document.querySelector('.crm-nav[href="c04-orders.html"] .crm-nav-badge');
      if (badge) {
        badge.textContent = canApprove ? counts.pending : "";
        badge.hidden = !canApprove;
      }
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
        }
        return;
      }
      if (event.target.closest("#approval-all")) {
        var roleCode = document.querySelector(".crm-role").value;
        if (roleCode !== "MGR" && roleCode !== "DIR") return;
        orders.forEach(function (order) {
          if (order.status === "pending") order.status = "approved";
        });
        renderOrders();
      }
    });
    document.getElementById("approval-search").addEventListener("input", renderOrders);
    document.getElementById("approval-type").addEventListener("change", renderOrders);
    document.querySelector(".crm-role").addEventListener("change", renderOrders);
    renderOrders();
  }

  function renderReports() {
    var months = [["T7", 44], ["T8", 58], ["T9", 51], ["T10", 72], ["T11", 66], ["T12", 88]];
    var bars = months.map(function (item) {
      return '<div class="crm-bar-col"><div class="crm-bar" style="height:' + item[1] + '%"></div><span>' + item[0] + "</span></div>";
    }).join("");
    var teams = [["Kinh doanh B2B", 92, "4,6 / 5 tỷ"], ["Kinh doanh SME", 78, "2,3 / 3 tỷ"], ["Khách hàng chiến lược", 67, "2 / 3 tỷ"]];
    var teamHtml = teams.map(function (item) {
      return '<div><div class="crm-funnel-row"><span>' + item[0] + "</span><strong>" + item[2] + '</strong></div><div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:' + item[1] + '%"></div></div></div>';
    }).join("");
    var ranking = [["Nguyễn Minh Anh", "2,45 tỷ"], ["Trần Quốc Bảo", "1,92 tỷ"], ["Lê Thu Hương", "1,68 tỷ"], ["Phạm Đức Long", "1,24 tỷ"]];
    var rankingHtml = ranking.map(function (item, index) {
      return '<div class="crm-report-item"><div><strong>' + (index + 1) + ". " + item[0] + "</strong><small>Doanh số ghi nhận kỳ này</small></div><strong>" + item[1] + "</strong></div>";
    }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>KPI Doanh số<span class="crm-code">C07</span></h1><p>Theo dõi doanh thu thực đạt, mức hoàn thành chỉ tiêu và hiệu suất theo nhóm kinh doanh.</p></div><select class="crm-role" id="report-period" aria-label="Kỳ báo cáo"><option value="month">Tháng 12/2026</option><option value="quarter">Quý 4/2026</option><option value="year">Năm 2026</option></select></section>' +
      '<section class="crm-kpis"><article class="crm-kpi"><span>Doanh thu thực đạt</span><strong id="kpi-revenue">6,84 tỷ</strong><small>↑ 16% so với kỳ trước</small></article><article class="crm-kpi"><span>Hoàn thành chỉ tiêu</span><strong id="kpi-attainment">82%</strong><small id="kpi-target">8,2 / 10 tỷ đồng</small></article><article class="crm-kpi"><span>Lợi nhuận gộp</span><strong id="kpi-margin">1,97 tỷ</strong><small>Biên lợi nhuận 28,8%</small></article><article class="crm-kpi"><span>Tỷ lệ thắng cơ hội</span><strong id="kpi-win">24%</strong><small>↑ 3 điểm phần trăm</small></article></section>' +
      '<div class="crm-reports"><section class="crm-report-card"><h3>Doanh thu theo tháng · tỷ đồng</h3><div class="crm-bars">' + bars + '</div></section><section class="crm-report-card"><h3>Hoàn thành chỉ tiêu theo nhóm</h3><div class="crm-funnel">' + teamHtml + '</div></section><section class="crm-report-card"><h3>Top nhân viên theo doanh số</h3><div class="crm-report-list">' + rankingHtml + '</div></section><section class="crm-report-card"><h3>Cần chú ý</h3><div class="crm-report-list"><div class="crm-report-item"><div><strong>14 cơ hội sắp đến hạn</strong><small>Cập nhật kế hoạch chốt trong 7 ngày tới</small></div><span class="crm-status warn">Theo dõi</span></div><div class="crm-report-item"><div><strong>3 nhóm dưới 70% chỉ tiêu</strong><small>Rà soát pipeline và kế hoạch bán hàng</small></div><span class="crm-status bad">Cảnh báo</span></div><div class="crm-report-item"><div><strong>22 khách hàng giảm tương tác</strong><small>Chưa có hoạt động chăm sóc trong 30 ngày</small></div><span class="crm-status warn">Chăm sóc</span></div></div></section></div>';
    var periodValues = {
      month: ["6,84 tỷ", "82%", "1,97 tỷ", "24%", "8,2 / 10 tỷ đồng"],
      quarter: ["18,6 tỷ", "91%", "5,42 tỷ", "27%", "27,3 / 30 tỷ đồng"],
      year: ["62,4 tỷ", "87%", "18,1 tỷ", "26%", "104,4 / 120 tỷ đồng"]
    };
    document.getElementById("report-period").addEventListener("change", function () {
      var values = periodValues[this.value];
      document.getElementById("kpi-revenue").textContent = values[0];
      document.getElementById("kpi-attainment").textContent = values[1];
      document.getElementById("kpi-margin").textContent = values[2];
      document.getElementById("kpi-win").textContent = values[3];
      document.getElementById("kpi-target").textContent = values[4];
    });
  }

  function renderAccessControl() {
    var roles = [
      ["SYSADMIN", "Quản trị hệ thống", "Cấu hình toàn hệ thống", "2 người dùng"],
      ["DIR", "Giám đốc", "Toàn công ty", "4 người dùng"],
      ["MGR", "Trưởng nhóm", "Nhóm phụ trách", "12 người dùng"],
      ["SALE", "Nhân viên kinh doanh", "Dữ liệu cá nhân", "48 người dùng"]
    ];
    var roleCards = roles.map(function (role) {
      return '<article class="crm-role-card"><strong>' + role[1] + ' <span class="crm-code">' + role[0] + '</span></strong><small>' + role[2] + " · " + role[3] + '</small><div style="margin-top:12px"><button class="crm-btn crm-rbac-action" data-role="' + role[0] + '">Chỉnh sửa quyền</button></div></article>';
    }).join("");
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
    var permissionRows = rights.map(function (row) {
      var cells = row[1].map(function (value) {
        return '<td><span class="crm-permission ' + permissionClass(value) + '">' + value + "</span></td>";
      }).join("");
      return "<tr><td><strong>" + row[0] + "</strong></td>" + cells + "</tr>";
    }).join("");
    var users = [
      ["Nguyễn Minh Anh", "minhanh@1crm.vn", "SALE", "Kinh doanh B2B", "Đang hoạt động"],
      ["Trần Quốc Bảo", "quocbao@1crm.vn", "MGR", "Kinh doanh B2B", "Đang hoạt động"],
      ["Lê Thu Hương", "thuhuong@1crm.vn", "SALE", "Khách hàng chiến lược", "Đang hoạt động"],
      ["Phạm Đức Long", "duclong@1crm.vn", "DIR", "Ban điều hành", "Chờ kích hoạt"]
    ];
    var userRows = users.map(function (user) {
      return "<tr><td><strong>" + user[0] + "</strong><br><small>" + user[1] + "</small></td><td>" + user[2] + "</td><td>" + user[3] + '</td><td><span class="crm-status ' + statusClass(user[4]) + '">' + user[4] + '</span></td><td><button class="crm-row-action crm-rbac-action" data-role="' + user[2] + '">Quản lý</button></td></tr>';
    }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>Cài đặt & Phân quyền<span class="crm-code">C10</span></h1><p>Quản lý vai trò, phạm vi dữ liệu và quyền thao tác theo RBAC.</p></div><button class="crm-btn primary" id="rbac-create">+ Tạo vai trò</button></section>' +
      '<div class="crm-section-title"><h2>Vai trò hệ thống</h2><span>4 vai trò · phân quyền theo phạm vi dữ liệu</span></div><section class="crm-role-cards">' + roleCards + "</section>" +
      '<div class="crm-section-title"><h2>Ma trận quyền</h2><span>R · Xem &nbsp; U · Cập nhật &nbsp; A · Tạo mới &nbsp; D · Xóa</span></div><section class="crm-panel crm-scroll"><table class="crm-permission-table"><thead><tr><th>MODULE / TÁC VỤ</th><th>SYSADMIN</th><th>DIR</th><th>MGR</th><th>SALE</th></tr></thead><tbody>' + permissionRows + "</tbody></table></section>" +
      '<div class="crm-section-title"><h2>Người dùng & vai trò</h2><span>66 tài khoản trong workspace</span></div><section class="crm-panel crm-scroll"><table class="crm-user-table"><thead><tr><th>NGƯỜI DÙNG</th><th>VAI TRÒ</th><th>PHẠM VI</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody>' + userRows + "</tbody></table></section>";
    document.getElementById("crm-content").addEventListener("click", function (event) {
      var action = event.target.closest(".crm-rbac-action");
      if (action) showToast("Mở cấu hình vai trò " + action.dataset.role + ".");
      if (event.target.closest("#rbac-create")) showToast("Đã mở biểu mẫu tạo vai trò mới.");
    });
  }

  function renderDashboard() {
    var activities = [
      ["Nguyễn Minh Anh", "đã cập nhật cơ hội Mở rộng hệ thống ERP", "5 phút trước"],
      ["Trần Quốc Bảo", "đã gửi báo giá cho Tập đoàn An Phát", "32 phút trước"],
      ["Lê Thu Hương", "đã ghi nhận cuộc gọi với Thiết bị Minh Châu", "1 giờ trước"],
      ["Phạm Đức Long", "đã chuyển lead VinaTech thành cơ hội", "2 giờ trước"]
    ];
    var activityHtml = activities.map(function (item) {
      return '<div class="crm-report-item"><div><strong>' + esc(item[0]) + "</strong><small>" + esc(item[1]) + '</small></div><small>' + esc(item[2]) + "</small></div>";
    }).join("");
    document.getElementById("crm-content").innerHTML =
      '<section class="crm-heading"><div><h1>Xin chào, Minh Anh <span class="crm-code">C00-02</span></h1><p>Tổng quan hoạt động kinh doanh và các việc cần ưu tiên hôm nay.</p></div><a class="crm-btn primary" href="c01-leads.html">+ Tạo lead</a></section>' +
      '<section class="crm-kpis"><article class="crm-kpi"><span>Doanh số tháng</span><strong>1,64 tỷ</strong><small>82% chỉ tiêu · ↑ 12%</small></article><article class="crm-kpi"><span>Cơ hội đang mở</span><strong>42</strong><small>8 cơ hội cần theo dõi</small></article><article class="crm-kpi"><span>Lead mới tuần này</span><strong>26</strong><small>9 lead chưa liên hệ</small></article><article class="crm-kpi"><span>Việc cần xử lý</span><strong>7</strong><small>2 báo giá chờ phê duyệt</small></article></section>' +
      '<div class="crm-reports"><section class="crm-report-card"><h3>Pipeline theo giai đoạn</h3><div class="crm-funnel"><div><div class="crm-funnel-row"><span>Khám phá</span><strong>14 · 2,1 tỷ</strong></div><div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:82%"></div></div></div><div><div class="crm-funnel-row"><span>Đề xuất</span><strong>12 · 2,8 tỷ</strong></div><div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:67%"></div></div></div><div><div class="crm-funnel-row"><span>Đàm phán</span><strong>9 · 2,4 tỷ</strong></div><div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:49%"></div></div></div><div><div class="crm-funnel-row"><span>Chốt thành công</span><strong>7 · 1,3 tỷ</strong></div><div class="crm-funnel-track"><div class="crm-funnel-fill" style="width:35%"></div></div></div></div><div class="crm-section-title"><span>Phân tích nhanh theo giá trị cơ hội</span><a href="c03-pipeline.html">Mở pipeline →</a></div></section><section class="crm-report-card"><h3>Hoạt động gần đây</h3><div class="crm-report-list">' + activityHtml + '</div></section><section class="crm-report-card"><h3>Việc cần ưu tiên</h3><div class="crm-report-list"><div class="crm-report-item"><div><strong>Phê duyệt 2 báo giá</strong><small>Đang chờ xử lý trong nhóm</small></div><a href="c04-orders.html">Xem</a></div><div class="crm-report-item"><div><strong>Liên hệ 9 lead mới</strong><small>Chưa có hoạt động chăm sóc</small></div><a href="c01-leads.html">Xem</a></div><div class="crm-report-item"><div><strong>Phản hồi 3 ticket</strong><small>Sắp đến hạn SLA</small></div><a href="c05-support.html">Xem</a></div></div></section><section class="crm-report-card"><h3>Lối tắt</h3><div class="crm-report-list"><div class="crm-report-item"><strong>Quản lý khách hàng</strong><a href="c02-customers.html">Mở danh sách →</a></div><div class="crm-report-item"><strong>Chiến dịch Marketing</strong><a href="c06-marketing.html">Theo dõi →</a></div><div class="crm-report-item"><strong>Báo cáo doanh số</strong><a href="c07-reports.html">Xem báo cáo →</a></div></div></section></div>';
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
    document.title = "1CRM · " + (page ? page.title : pageCode === "C00" ? "Dashboard" : pageCode === "C04" ? "C04 Báo giá & Đơn hàng" : pageCode === "C10" ? "Cài đặt & RBAC" : "KPI Doanh số");
    var nav = "";
    var activeGroup = "";
    navigation.forEach(function (item) {
      if (item[3] !== activeGroup) {
        activeGroup = item[3];
        nav += '<div class="crm-group">' + activeGroup + "</div>";
      }
      var active = item[0] === pageCode || (pageCode === "C00" && item[0] === "C00-02") ? " active" : "";
      var badge = item[0] === "C04" ? '<span class="crm-nav-badge">2</span>' : "";
      nav += '<a class="crm-nav' + active + '" href="' + item[2] + '"><code>' + item[0] + "</code> " + item[1] + (badge ? " " + badge : "") + "</a>";
    });
    var currentTitle = page ? esc(page.title) : pageCode === "C00" ? "Dashboard" : pageCode === "C04" ? "C04 Báo giá & Đơn hàng" : pageCode === "C10" ? "Cài đặt & RBAC" : "KPI Doanh số";
    app.innerHTML = '<aside class="crm-side"><div class="crm-brand"><div class="crm-logo">1C</div><div><strong>1Office · 1CRM</strong><small>C04 · Báo giá & Đơn hàng</small></div></div>' + nav + '</aside><main class="crm-main"><header class="crm-top"><div class="crm-crumb"><a href="index.html">1CRM</a> / <b>' + currentTitle + '</b></div><label class="crm-crumb">Vai trò: <select class="crm-role" aria-label="Vai trò"><option value="SALE">SALE · Cá nhân</option><option value="MGR" selected>MGR · Nhóm kinh doanh</option><option value="DIR">DIR · Toàn công ty</option></select></label></header><div class="crm-content" id="crm-content"></div></main>';
    var style = document.createElement("style");
    style.textContent = styles;
    document.head.appendChild(style);
    if (page) renderListPage(page);
    else if (pageCode === "C00") renderDashboard();
    else if (pageCode === "C04") renderQuotesOrders();
    else if (pageCode === "C10") renderAccessControl();
    else renderReports();
  }

  init();
}());
