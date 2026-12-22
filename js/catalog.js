/* =========================================================
   12/26 LAB — Scalable Academic Catalog
   Hierarchy: Subject (Môn học) > Grade (Lớp) > Topic (Chủ đề) > Module (Chuyên đề)
   To add a new subject, grade, topic, or module in the future, simply add an object below!
   ========================================================= */

window.LAB_1226_CATALOG = [
  // =======================================================
  // MÔN 1: TIN HỌC
  // =======================================================
  {
    id: "tin-hoc",
    name: "Tin học",
    icon: "💻",
    tagline: "Lập trình Web, Khoa học máy tính, Mạng & Cơ sở dữ liệu — học bằng phòng thí nghiệm trực quan.",
    grades: [
      {
        grade: 12,
        label: "Lớp 12",
        topics: [
          {
            id: "lap-trinh-web",
            name: "Chủ đề: Lập trình Web",
            description: "Nắm trọn bộ nền tảng xây dựng trang web hiện đại từ con số 0: cấu trúc HTML, định dạng CSS và tư duy tương tác.",
            modules: [
              {
                id: "html-co-ban",
                name: "Chuyên đề: HTML Cơ bản",
                status: "ready",
                href: "modules/tin-hoc/lop-12/lap-trinh-web/html-co-ban/index.html",
                storageKey: "html_lab_progress_v1",
                totalLessons: 10,
                summary: "10 bài học từ nhập môn đến thông thạo: Thẻ & phần tử, cấu trúc tệp, văn bản, phông chữ, danh sách, bảng (colspan/rowspan), đường dẫn mọi cấp thư mục, ảnh/video/audio/iframe.",
                highlights: ["10 Bài học bản chất", "10 Phòng Thí Nghiệm", "Đấu Trường 5 chế độ", "Chấm code tự động"]
              },
              {
                id: "css-giao-dien",
                name: "Chuyên đề: CSS & Thiết kế Giao diện",
                status: "soon",
                summary: "Bộ chọn CSS, Box Model trực quan, Flexbox, Grid Layout và Responsive cho điện thoại.",
                highlights: ["Box Model Lab", "Flexbox Visualizer", "Dự kiến mở rộng"]
              },
              {
                id: "bieu-mau-html-form",
                name: "Chuyên đề: Biểu mẫu HTML (Form & Input)",
                status: "soon",
                summary: "Tạo biểu mẫu đăng ký, khảo sát, kiểm tra dữ liệu đầu vào và kết nối sự kiện cơ bản.",
                highlights: ["Form Builder", "Validation Lab", "Dự kiến mở rộng"]
              }
            ]
          },
          {
            id: "mang-may-tinh",
            name: "Chủ đề: Mạng máy tính & Internet",
            description: "Hiểu trực quan cách gói tin đi qua Router, địa chỉ IP, DNS và giao thức HTTP/HTTPS.",
            modules: [
              {
                id: "thiet-bi-giao-thuc-mang",
                name: "Chuyên đề: Thiết bị mạng & Giao thức truyền thông",
                status: "soon",
                summary: "Mô phỏng mạng LAN/WAN, Switch, Access Point, Router và đường đi của yêu cầu Web.",
                highlights: ["Mô phỏng gói tin", "Sơ đồ mạng", "Dự kiến mở rộng"]
              }
            ]
          }
        ]
      },
      {
        grade: 11,
        label: "Lớp 11",
        topics: [
          {
            id: "co-so-du-lieu",
            name: "Chủ đề: Hệ Cơ sở dữ liệu & SQL",
            description: "Tư duy thiết kế bảng quan hệ, khóa chính, khóa ngoại và truy vấn SQL trực quan.",
            modules: [
              {
                id: "sql-truc-quan",
                name: "Chuyên đề: Truy vấn SQL Cơ bản",
                status: "soon",
                summary: "Hiểu bản chất SELECT, WHERE, JOIN và chuẩn hóa dữ liệu không học vẹt.",
                highlights: ["SQL Sandbox", "Quan hệ bảng", "Dự kiến mở rộng"]
              }
            ]
          }
        ]
      },
      {
        grade: 10,
        label: "Lớp 10",
        topics: [
          {
            id: "lap-trinh-python",
            name: "Chủ đề: Tư duy Thuật toán & Python",
            description: "Làm quen biến, rẽ nhánh, vòng lặp, hàm và trực quan hóa từng bước chạy thuật toán.",
            modules: [
              {
                id: "python-nhap-mon",
                name: "Chuyên đề: Nhập môn Lập trình Python",
                status: "soon",
                summary: "Chạy từng dòng code trực quan để hiểu biến, điều kiện và vòng lặp từ bản chất.",
                highlights: ["Step-by-step Trace", "Bài tập thực hành", "Dự kiến mở rộng"]
              }
            ]
          }
        ]
      }
    ]
  },

  // =======================================================
  // MÔN 2: TOÁN HỌC (Sẵn sàng mở rộng)
  // =======================================================
  {
    id: "toan-hoc",
    name: "Toán học",
    icon: "📐",
    tagline: "Trực quan hóa đồ thị hàm số, đạo hàm, tích phân và hình học không gian — thấy tận mắt bản chất hình học.",
    grades: [
      {
        grade: 12,
        label: "Lớp 12",
        topics: [
          {
            id: "ung-dung-dao-ham",
            name: "Chủ đề: Ứng dụng Đạo hàm & Khảo sát Hàm số",
            description: "Quan sát trực tiếp độ dốc tiếp tuyến, cực trị, tiệm cận và biến thiên đồ thị theo tham số m.",
            modules: [
              {
                id: "khao-sat-ham-so",
                name: "Chuyên đề: Đơn điệu, Cực trị & Tiệm cận Đồ thị",
                status: "soon",
                summary: "Đồ thị tương tác kéo thanh trượt tham số để hiểu sâu bảng biến thiên thay vì nhớ mẹo máy móc.",
                highlights: ["Đồ thị tương tác", "Kéo tham số m", "Đang lên kế hoạch"]
              },
              {
                id: "nguyen-ham-tich-phan",
                name: "Chuyên đề: Nguyên hàm, Tích phân & Diện tích Hình phẳng",
                status: "soon",
                summary: "Mô phỏng tổng Riemann và thể tích khối tròn xoay để nhìn rõ bản chất dấu tích phân ∫.",
                highlights: ["Tổng Riemann trực quan", "Thể tích 3D", "Đang lên kế hoạch"]
              }
            ]
          }
        ]
      },
      {
        grade: 11,
        label: "Lớp 11",
        topics: [
          {
            id: "luong-giac-day-so",
            name: "Chủ đề: Hàm số Lượng giác & Giới hạn",
            description: "Vòng tròn lượng giác động và trực giác về giới hạn dãy số, hàm số.",
            modules: [
              {
                id: "vong-tron-luong-giac",
                name: "Chuyên đề: Vòng tròn Lượng giác Tương tác",
                status: "soon",
                summary: "Xoay góc α để thấy ngay sin, cos, tan, cot biến thiên song song cùng đồ thị hình sin.",
                highlights: ["Vòng tròn động", "Trắc nghiệm nhanh", "Đang lên kế hoạch"]
              }
            ]
          }
        ]
      }
    ]
  },

  // =======================================================
  // MÔN 3: VẬT LÍ (Sẵn sàng mở rộng)
  // =======================================================
  {
    id: "vat-li",
    name: "Vật lí",
    icon: "⚛️",
    tagline: "Phòng thí nghiệm ảo mô phỏng dao động, sóng cơ, điện từ và vật lí nhiệt — quan sát hiện tượng trực tiếp.",
    grades: [
      {
        grade: 12,
        label: "Lớp 12",
        topics: [
          {
            id: "vat-li-nhiet-khi-li-tuong",
            name: "Chủ đề: Vật lí Nhiệt & Khí lí tưởng",
            description: "Mô phỏng chuyển động phân tử nhiệt, nội năng và các đẳng quá trình p-V-T trực quan.",
            modules: [
              {
                id: "khi-li-tuong",
                name: "Chuyên đề: Các định luật Khí lí tưởng (Boyle, Charles)",
                status: "soon",
                summary: "Kéo pit-tông và điều chỉnh nhiệt độ để thấy áp suất & đồ thị p-V thay đổi theo thời gian thực.",
                highlights: ["Mô phỏng Pit-tông", "Đồ thị p-V động", "Đang lên kế hoạch"]
              }
            ]
          },
          {
            id: "tu-truong-hat-nhan",
            name: "Chủ đề: Từ trường & Vật lí Hạt nhân",
            description: "Trực quan hóa đường sức từ, cảm ứng điện từ, dòng xoay chiều và phóng xạ hạt nhân.",
            modules: [
              {
                id: "cam-ung-dien-tu",
                name: "Chuyên đề: Cảm ứng Điện từ & Dòng điện xoay chiều",
                status: "soon",
                summary: "Quay khung dây trong từ trường để thấy suất điện động hình sin được tạo ra như thế nào.",
                highlights: ["Mô phỏng máy phát", "Sóng xoay chiều", "Đang lên kế hoạch"]
              }
            ]
          }
        ]
      },
      {
        grade: 11,
        label: "Lớp 11",
        topics: [
          {
            id: "dao-dong-song",
            name: "Chủ đề: Dao động & Sóng",
            description: "Con lắc lò xo, con lắc đơn, pha dao động và giao thoa sóng 2 nguồn trực quan.",
            modules: [
              {
                id: "dao-dong-dieu-hoa",
                name: "Chuyên đề: Dao động điều hòa & Mối liên hệ Chuyển động tròn",
                status: "soon",
                summary: "Quan sát hình chiếu chuyển động tròn đều song hành với đồ thị li độ, vận tốc, gia tốc.",
                highlights: ["Con lắc ảo", "Đồ thị x-v-a", "Đang lên kế hoạch"]
              }
            ]
          }
        ]
      }
    ]
  }
];
