/* =========================================================
   HTML LAB — Đấu Trường Tổng Ôn (Mastery & Multi-Modal Practice Hub)
   1. Trắc nghiệm A/B/C/D (Đa chế độ lọc + Chẩn đoán lỗ hổng)
   2. Điền mã còn thiếu theo chủ đề / mã giả (Bài 1 → 10)
   3. Gõ Code Thực chiến (Full Bài Tổng hợp 10-in-1 + Theo từng chủ đề)
   4. Phản xạ Đường dẫn & Bảng + Săn lỗi Liên hoàn
   5. Flashcards Bản chất (Active Recall) & Ghép cặp Thẻ ↔ Công dụng
   ========================================================= */

window.HTML_ARENA = (function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Capstone Full-Page Challenge combining ALL 10 topics
  const CAPSTONE_PROJECT = {
    title: "🏆 Thử Thách Full Bài Tổng Hợp (Tích hợp CẢ 10 Chủ Đề HTML5)",
    desc: "Hãy tự tay xây dựng một trang web giới thiệu hoàn chỉnh kết hợp toàn bộ kiến thức từ Bài 1 đến Bài 10! Hệ thống sẽ tự động chấm 10 tiêu chí tương ứng với 10 bài học ngay khi bạn bấm Chấm bài.",
    starter: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hồ sơ học tập HTML5</title>
</head>
<body>
  <!-- 1. Tiêu đề chính h1 + mục tiêu (h2, p có strong/mark và style) -->
  <h1 style="color: #4f46e5;">Trang Web Tổng Hợp HTML5</h1>
  <p>Mục lục nhanh: <a href="#bang-ke-hoach">Xem Lịch học ↓</a></p>

  <!-- 2. Danh sách (ul hoặc ol) -->

  <!-- 3. Bảng có caption + colspan hoặc rowspan -->
  <h2 id="bang-ke-hoach">Lịch học tuần</h2>

  <!-- 4. Liên kết mở tab mới (https://... + target="_blank") -->

  <!-- 5. Đa phương tiện: img (src + alt), audio/video (controls), iframe (title) -->

</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Trang Web Tổng Hợp HTML5 của tôi</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6;">
  <h1 style="color: #4f46e5;">Hành Trình Làm Chủ HTML5</h1>
  <p>
    Nhảy nhanh tới: <a href="#bang-ke-hoach">Lịch học tuần ↓</a> |
    Tài liệu chuẩn: <a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN Web Docs ↗</a>
  </p>

  <h2>1. Kiến thức cốt lõi đã nắm vững</h2>
  <p>Tôi học HTML theo tư duy <strong>hiểu bản chất</strong>, <mark>không học vẹt</mark>, phân biệt rõ H<sub>2</sub>O và m<sup>2</sup>.</p>
  <ul>
    <li>Cấu trúc tệp chuẩn HTML5 &amp; bảng mã UTF-8</li>
    <li>Thiết lập bảng phức tạp với <code>colspan</code> và <code>rowspan</code></li>
    <li>Đường dẫn tương đối nhiều cấp thư mục</li>
  </ul>

  <h2 id="bang-ke-hoach">2. Lịch học mẫu</h2>
  <table border="1" style="border-collapse: collapse; width: 100%; text-align: center;">
    <caption>Thời khóa biểu ôn tập HTML</caption>
    <thead>
      <tr><th>Buổi</th><th>Thứ 2</th><th>Thứ 4</th></tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2">Sáng</td>
        <td>Cấu trúc &amp; Văn bản</td>
        <td>Danh sách &amp; Bảng</td>
      </tr>
      <tr>
        <td>Đường dẫn</td>
        <td>Đa phương tiện</td>
      </tr>
      <tr>
        <td colspan="3">Tổng ôn Đấu Trường HTML Lab 🏆</td>
      </tr>
    </tbody>
  </table>

  <h2>3. Góc Đa phương tiện</h2>
  <figure>
    <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='100'><rect width='100%' height='100%' rx='10' fill='%234f46e5'/><text x='50%' y='56%' fill='white' font-size='18' text-anchor='middle' font-family='sans-serif'>HTML5 Master!</text></svg>" alt="Biểu ngữ hoàn thành khóa học HTML5" width="240">
    <figcaption>Hình 1: Dự án tổng hợp đầu tiên của tôi.</figcaption>
  </figure>

  <audio controls>
    <source src="media/nhac.mp3" type="audio/mpeg">
  </audio>

  <iframe title="Khung thông báo nhúng" width="100%" height="80" srcdoc="<body style='font-family:sans-serif;background:#eef2ff;padding:10px;'><strong>🎉 Hoàn thành dự án tổng hợp HTML5!</strong></body>"></iframe>
</body>
</html>`,
    checks: [
      { label: "[Bài 3] Khai báo <!DOCTYPE html>, <html lang='vi'>, <meta charset='UTF-8'> và <title>", test: (doc, raw) => /<!doctype\s+html>/i.test(raw) && /<html[^>]*lang\s*=\s*["']vi["']/i.test(raw) && /<meta[^>]*charset\s*=\s*["']utf-8["']/i.test(raw) && !!(doc.querySelector("title")?.textContent.trim()) },
      { label: "[Bài 5] Có phân cấp tiêu đề gồm cả <h1> và <h2>", test: (doc) => !!(doc.querySelector("h1")?.textContent.trim() && doc.querySelector("h2")?.textContent.trim()) },
      { label: "[Bài 6] Có dùng thẻ kiểu chữ (<strong>/<mark>/<em>) và thuộc tính style", test: (doc) => !!(doc.querySelector("strong, mark, em") && doc.querySelector("[style]")) },
      { label: "[Bài 7] Có tạo danh sách (<ul> hoặc <ol>) với ít nhất 2 mục <li>", test: (doc) => doc.querySelectorAll("ul li, ol li").length >= 2 },
      { label: "[Bài 8] Có tạo <table> kèm <caption> và ô tiêu đề <th>", test: (doc) => !!(doc.querySelector("table caption") && doc.querySelector("table th")) },
      { label: "[Bài 8] Bảng có sử dụng kỹ thuật gộp ô (colspan hoặc rowspan)", test: (doc) => !!doc.querySelector("table [colspan], table [rowspan]") },
      { label: "[Bài 9] Có liên kết ngoài (https://...) mở tab mới (target='_blank')", test: (doc) => [...doc.querySelectorAll("a")].some(a => /^https?:\/\//i.test(a.getAttribute("href") || "") && a.getAttribute("target") === "_blank") },
      { label: "[Bài 9] Có liên kết neo nội trang (href='#...') khớp với một id thực tế", test: (doc) => [...doc.querySelectorAll("a[href^='#']")].some(a => { const id = (a.getAttribute("href") || "").slice(1); return id && !!doc.getElementById(id); }) },
      { label: "[Bài 10] Có chèn hình ảnh <img> đầy đủ cả src và alt", test: (doc) => [...doc.querySelectorAll("img")].some(img => img.getAttribute("src") && (img.getAttribute("alt") || "").trim()) },
      { label: "[Bài 10] Có ít nhất 1 thẻ <audio controls>/<video controls> VÀ 1 thẻ <iframe title='...'>", test: (doc) => !!doc.querySelector("audio[controls], video[controls]") && !!(doc.querySelector("iframe[title]")) }
    ]
  };

  // Curated Active-Recall Flashcards
  const FLASHCARDS = [
    { topic: "Bài 1", q: "Phân biệt vai trò cốt lõi của HTML, CSS và JavaScript?", a: "HTML = Khung xương & cấu trúc nội dung; CSS = Trang phục & thẩm mỹ (màu, bố cục); JavaScript = Cơ bắp & tương tác (xử lý bấm nút, dữ liệu)." },
    { topic: "Bài 2", q: "Tag (Thẻ) và Element (Phần tử) khác nhau thế nào? Kể tên 4 phần tử rỗng.", a: "<p> chỉ là thẻ mở; trọn bộ <p>Nội dung</p> mới là Phần tử. 4 phần tử rỗng (không có thẻ đóng): <br>, <hr>, <img>, <meta>." },
    { topic: "Bài 2", q: "Quy tắc vàng khi lồng nhiều phần tử HTML vào nhau là gì?", a: "Mở sau thì đóng trước (LIFO) — không bao giờ đan chéo thẻ. Ví dụ: <p>Chữ <strong>đậm</strong></p>." },
    { topic: "Bài 3", q: "Sự khác biệt giữa <title> và <h1>? Chuyện gì xảy ra nếu thiếu <meta charset='UTF-8'>?", a: "<title> nằm trong <head> để hiện tên trên thanh Tab trình duyệt; <h1> nằm trong <body> là tiêu đề to bên trong trang. Thiếu UTF-8 sẽ gây lỗi vỡ phông chữ tiếng Việt (Mojibake)." },
    { topic: "Bài 4", q: "Tại sao không dùng Microsoft Word để gõ HTML? Phím tắt sinh khung HTML5 trong VS Code là gì?", a: "Word chèn mã định dạng ẩn, không lưu dạng văn bản thuần (Plain Text). Trong VS Code, gõ dấu chấm than ! rồi nhấn Tab (Emmet)." },
    { topic: "Bài 5", q: "Tại sao bấm Enter 5 lần trong thẻ <p> vẫn chỉ hiện trên 1 dòng? Cách xử lý đúng?", a: "Trình duyệt tự gộp khoảng trắng/Enter thừa thành 1 dấu cách (Whitespace Collapsing). Muốn ngắt dòng dùng <br>, tách đoạn dùng <p> mới, giữ nguyên định dạng dùng <pre>." },
    { topic: "Bài 6", q: "Phân biệt <strong> vs <b> và mẹo nhớ không nhầm <sub> vs <sup>?", a: "<strong> mang ngữ nghĩa quan trọng (SEO + trình đọc màn hình), còn <b> chỉ in đậm hình thức. Mẹo: su(b) = bottom (dưới: H₂O), su(p) = up/peak (trên: x²)." },
    { topic: "Bài 6", q: "Tại sao thẻ <font> bị loại bỏ trong HTML5 và thay bằng gì?", a: "<font> trộn lẫn giao diện vào cấu trúc nội dung. HTML5 thay bằng thuộc tính style='color:...; font-family:...; font-size:...;' (CSS)." },
    { topic: "Bài 7", q: "Khi nào dùng <ul>, <ol>, <dl>? Quy tắc lồng danh sách con đúng chuẩn là gì?", a: "<ul>: không quan trọng thứ tự; <ol>: có trình tự 1, 2, 3; <dl>/<dt>/<dd>: thuật ngữ + định nghĩa. Danh sách con bắt buộc nằm BÊN TRONG cặp <li>...</li> của mục cha." },
    { topic: "Bài 8", q: "Tư duy cốt lõi khi xây dựng bảng HTML là gì? Nêu Công thức Vàng xử lý rowspan!", a: "HTML xây bảng theo từng HÀNG <tr> (không theo cột). Công thức Vàng: Tổng chỗ ngồi trên mỗi hàng phải luôn bằng nhau — nếu hàng trên có rowspan='2' thò chân xuống thì hàng dưới phải bớt đi 1 thẻ <td>!" },
    { topic: "Bài 9", q: "Phân biệt Đường dẫn Tuyệt đối và Tương đối. Ý nghĩa của ../ và ../../?", a: "Tuyệt đối có đủ https://... (dùng cho web ngoài). Tương đối tính từ tệp hiện tại (dùng nội bộ web). Mỗi ../ là đi LÊN 1 cấp thư mục cha; ../../ là lên 2 cấp." },
    { topic: "Bài 9", q: "Cách tạo mục lục nhảy tới 1 đoạn nằm dưới trong CÙNG trang web?", a: "Bước 1: Gắn id='ten-muc' vào đích đến (ví dụ <h2 id='lien-he'>). Bước 2: Dùng dấu thăng # trong thẻ liên kết: <a href='#lien-he'>." },
    { topic: "Bài 10", q: "Phân biệt src và href trong 5 giây!", a: "src (Source — kéo tài nguyên về nhúng tại chỗ): dùng cho <img>, <audio>, <video>, <iframe>. href (Hypertext Reference — dẫn đi nơi khác): dùng cho <a>." },
    { topic: "Bài 10", q: "3 lý do bắt buộc luôn viết thuộc tính alt trong thẻ <img>?", a: "1) Hiện chữ mô tả khi ảnh bị lỗi/mất mạng; 2) Trình đọc màn hình đọc cho người khiếm thị; 3) Giúp Google SEO hiểu nội dung ảnh." },
    { topic: "Bài 10", q: "Vì sao <video autoplay> thường KHÔNG tự chạy trên Chrome? Cách khắc phục?", a: "Trình duyệt chặn video tự phát có tiếng để bảo vệ trải nghiệm người dùng. Phải thêm thuộc tính muted (tắt tiếng): <video autoplay muted controls>." },
    { topic: "Bài 10", q: "Tại sao dán link youtube.com/watch?v=... vào <iframe> bị từ chối kết nối?", a: "YouTube chặn nhúng trang watch thường vì bảo mật (X-Frame-Options). Phải lấy đúng đường dẫn Embed dạng youtube.com/embed/MA_VIDEO từ nút Chia sẻ → Nhúng." }
  ];

  // Matching Game Sets
  const MATCH_SETS = [
    {
      name: "Bộ 1: Nền tảng & Văn bản (Bài 1–6)",
      pairs: [
        ["<!DOCTYPE html>", "Khai báo chuẩn HTML5 ở dòng đầu tiên"],
        ["<meta charset='UTF-8'>", "Giúp hiển thị đúng tiếng Việt có dấu"],
        ["<title>", "Tên hiển thị trên thanh Tab trình duyệt"],
        ["<pre>", "Giữ nguyên mọi dấu cách và xuống dòng"],
        ["<strong>", "In đậm mang ngữ nghĩa nội dung quan trọng"],
        ["<sub>", "Tạo chỉ số dưới như công thức H₂O"]
      ]
    },
    {
      name: "Bộ 2: Danh sách & Bảng biểu (Bài 7–8)",
      pairs: [
        ["<ol type='I'>", "Danh sách có thứ tự bằng chữ số La Mã"],
        ["<dl>, <dt>, <dd>", "Danh sách mô tả gồm Thuật ngữ & Giải thích"],
        ["<caption>", "Tiêu đề chính đặt ngay đầu thẻ <table>"],
        ["<th>", "Ô tiêu đề bảng (mặc định đậm & căn giữa)"],
        ["colspan='3'", "Gộp ngang 1 ô chiếm chỗ của 3 cột"],
        ["rowspan='2'", "Gộp dọc 1 ô chiếm chỗ của 2 hàng liên tiếp"]
      ]
    },
    {
      name: "Bộ 3: Liên kết & Đa phương tiện (Bài 9–10)",
      pairs: [
        ["target='_blank'", "Mở liên kết sang một Tab trình duyệt mới"],
        ["href='#chuong-2'", "Nhảy cuộn đến phần tử có id='chuong-2' cùng trang"],
        ["../../index.html", "Đi ngược lên 2 cấp thư mục cha về trang chủ"],
        ["alt='Mô tả ảnh'", "Chữ thay thế khi ảnh lỗi & hỗ trợ SEO/khiếm thị"],
        ["controls", "Hiển thị thanh nút Play/Pause cho audio & video"],
        ["<iframe title='...'>", "Nhúng trang web khác / YouTube Embed vào khung"]
      ]
    }
  ];

  // Speed Drill for Relative Paths & Table Colspan/Rowspan
  const SPEED_DRILLS = [
    {
      category: "🧭 Đường dẫn tương đối",
      prompt: "Đang đứng ở tệp <code>index.html</code> (thư mục gốc). Muốn liên kết tới tệp <code>lien-he.html</code> nằm trong <strong>cùng thư mục gốc</strong>. Gõ giá trị bên trong <code>href=\"...\"</code>:",
      answers: ["lien-he.html", "./lien-he.html"],
      explain: "Cùng thư mục chỉ cần ghi thẳng tên tệp: <code>lien-he.html</code> (hoặc <code>./lien-he.html</code>)."
    },
    {
      category: "🧭 Đường dẫn tương đối",
      prompt: "Đang đứng ở <code>index.html</code> (gốc). Muốn trỏ tới tệp <code>bai1.html</code> nằm trong thư mục con <code>pages/html/</code> (<strong>dưới 2 cấp</strong>). Gõ đường dẫn tương đối:",
      answers: ["pages/html/bai1.html", "./pages/html/bai1.html"],
      explain: "Đi xuống từng cấp ngăn cách bởi dấu gạch chéo xuôi <code>/</code>: <code>pages/html/bai1.html</code>."
    },
    {
      category: "🧭 Đường dẫn tương đối",
      prompt: "Đang đứng ở <code>pages/about.html</code> (dưới 1 cấp). Muốn quay ngược lên thư mục gốc về tệp <code>index.html</code>. Gõ đường dẫn tương đối:",
      answers: ["../index.html"],
      explain: "Lên 1 cấp ra khỏi <code>pages/</code> dùng 1 lần <code>../</code> → <code>../index.html</code>."
    },
    {
      category: "🧭 Đường dẫn tương đối",
      prompt: "Đang đứng ở <code>docs/2026/bai-tap.html</code> (dưới 2 cấp). Muốn lấy ảnh <code>logo.png</code> nằm ở thư mục <code>images/</code> (nhánh khác từ gốc). Gõ đường dẫn tương đối:",
      answers: ["../../images/logo.png"],
      explain: "Thoát khỏi <code>2026/</code> (<code>../</code>), thoát khỏi <code>docs/</code> (<code>../</code>), rồi đi vào <code>images/logo.png</code> → <code>../../images/logo.png</code>."
    },
    {
      category: "📊 Toán Gộp ô Bảng",
      prompt: "Một bảng có tổng cộng <strong>5 cột</strong>. Ở hàng cuối cùng, ô đầu tiên ghi 'Tổng cộng' có <code>colspan=\"3\"</code>. Hỏi hàng đó cần viết thêm <strong>mấy thẻ <code>&lt;td&gt;</code></strong> nữa để đủ 5 cột? (Chỉ nhập 1 con số)",
      answers: ["2"],
      explain: "Tổng 5 cột − 3 cột đã bị <code>colspan=\"3\"</code> chiếm = còn đúng <strong>2</strong> thẻ <code>&lt;td&gt;</code> nữa!"
    },
    {
      category: "📊 Toán Gộp ô Bảng",
      prompt: "Một bảng có <strong>4 cột</strong>. Ở Hàng 1, ô đầu tiên dùng <code>rowspan=\"2\"</code> (thò chân xuống Hàng 2). Hỏi ở <strong>Hàng 2</strong>, bạn chỉ được viết bao nhiêu thẻ <code>&lt;td&gt;</code>? (Chỉ nhập 1 con số)",
      answers: ["3"],
      explain: "Hàng 2 đã bị ô <code>rowspan=\"2\"</code> từ Hàng 1 chiếm sẵn 1 chỗ → chỉ viết 4 − 1 = <strong>3</strong> thẻ <code>&lt;td&gt;</code>!"
    },
    {
      category: "📊 Toán Gộp ô Bảng",
      prompt: "Bảng có <strong>4 cột</strong>. Ở Hàng 1 có 1 ô <code>rowspan=\"3\"</code> ở cột 1. Đến <strong>Hàng 3</strong>, bạn viết thêm 1 ô <code>colspan=\"2\"</code> ở cột 2–3. Vậy Hàng 3 còn phải viết thêm <strong>mấy thẻ <code>&lt;td&gt;</code></strong> nữa? (Nhập 1 số)",
      answers: ["1"],
      explain: "Tại Hàng 3: Cột 1 bị <code>rowspan=\"3\"</code> từ Hàng 1 chiếm (1 chỗ) + ô <code>colspan=\"2\"</code> (2 chỗ) = 3 chỗ → còn đúng 4 − 3 = <strong>1</strong> thẻ <code>&lt;td&gt;</code>!"
    },
    {
      category: "🎬 Đa phương tiện & Neo",
      prompt: "Muốn bấm vào liên kết sẽ cuộn thẳng xuống phần tử <code>&lt;section id=\"video-hay\"&gt;</code> nằm trong <strong>cùng trang</strong>. Gõ giá trị chính xác bên trong <code>href=\"...\"</code>:",
      answers: ["#video-hay"],
      explain: "Liên kết neo tới một <code>id</code> trong cùng trang luôn bắt đầu bằng dấu thăng <code>#</code>: <code>#video-hay</code>."
    }
  ];

  function renderArenaView(container, lessons, progressStore, onOpenLesson) {
    let activeMode = "quiz"; // quiz | blank | code | drill | recall

    // Mode 1: Quiz State
    let quizScope = "mixed10"; // mixed10 | deep20 | all40 | phase1 | phase2 | phase3
    let quizPicks = {};
    let quizSubmitted = false;

    // Mode 2: Fill-in-the-Blank State
    let blankLessonIdx = 0;
    let blankValues = [];
    let blankChecked = false;
    let blankActiveIdx = 0;

    // Mode 3: Code Challenge State
    let codeSubMode = "capstone"; // capstone | topic
    let codeTopicIdx = 7; // Default to Lesson 8 (Tables) when switching to topic
    let capstoneCode = CAPSTONE_PROJECT.starter;
    let capstoneResults = null;
    let topicCodeValues = {};
    let topicCodeResults = {};
    let topicHintOpen = false;

    // Mode 4: Speed Drill & Bug Hunter State
    let drillSubMode = "speed"; // speed | bugs
    let speedInputs = SPEED_DRILLS.map(() => "");
    let speedChecked = SPEED_DRILLS.map(() => null);
    let bugLessonIds = lessons.filter(l => l.exercises.puzzle.type === "debug").map(l => l.id);
    let bugIdx = 0;
    let bugValues = {};
    let bugResults = {};

    // Mode 5: Flashcards & Matching Game State
    let recallSubMode = "cards"; // cards | match
    let cardIdx = 0;
    let cardFlipped = false;
    let cardStatus = {}; // idx -> 'known' | 'review'
    let cardFilterReview = false;

    let matchSetIdx = 0;
    let matchLeftOrder = [];
    let matchRightOrder = [];
    let matchSelectedLeft = null;
    let matchMatchedKeys = new Set();
    let matchWrongFlash = null;
    let matchAttempts = 0;

    function initMatchBoard(setIdx) {
      matchSetIdx = setIdx;
      const pairs = MATCH_SETS[setIdx].pairs;
      matchLeftOrder = pairs.map((p, i) => ({ id: i, text: p[0] }));
      // Deterministic shuffle for right side
      matchRightOrder = pairs.map((p, i) => ({ id: i, text: p[1] })).sort((a, b) => ((a.id * 5 + 3) % 7) - ((b.id * 5 + 3) % 7));
      matchSelectedLeft = null;
      matchMatchedKeys = new Set();
      matchWrongFlash = null;
      matchAttempts = 0;
    }
    initMatchBoard(0);

    function resetBlankForLesson(idx) {
      blankLessonIdx = idx;
      const fb = lessons[idx].exercises.fillBlank;
      blankValues = fb.blanks.map(() => "");
      blankChecked = false;
      blankActiveIdx = 0;
    }
    resetBlankForLesson(0);

    function buildQuizPool() {
      const all = [];
      lessons.forEach(l => {
        l.exercises.quiz.forEach((q, qi) => {
          all.push({ lessonId: l.id, lessonName: l.shortTitle, qIndex: qi, ...q });
        });
      });
      if (quizScope === "mixed10") {
        return lessons.map(l => {
          const q = l.exercises.quiz[1] || l.exercises.quiz[0];
          return { lessonId: l.id, lessonName: l.shortTitle, ...q };
        });
      }
      if (quizScope === "deep20") {
        const res = [];
        lessons.forEach(l => {
          l.exercises.quiz.slice(0, 2).forEach(q => res.push({ lessonId: l.id, lessonName: l.shortTitle, ...q }));
        });
        return res;
      }
      if (quizScope === "phase1") return all.filter(x => x.lessonId <= 4);
      if (quizScope === "phase2") return all.filter(x => x.lessonId >= 5 && x.lessonId <= 7);
      if (quizScope === "phase3") return all.filter(x => x.lessonId >= 8);
      return all; // all40
    }

    function draw() {
      container.innerHTML = `
        <div class="lesson-header" style="margin-bottom:20px;">
          <div class="lesson-header-top">
            <span class="pill">🏆 Trung Tâm Thực Hành &amp; Hệ Thống Hóa Toàn Diện</span>
            <span class="pill teal">5 Chế độ Luyện tập • 10 Chủ đề HTML5</span>
          </div>
          <h1>Đấu Trường Tổng Ôn &amp; Rà Soát Kiến Thức</h1>
          <p class="lesson-subtitle" style="margin-bottom:0;">
            Không chỉ làm trắc nghiệm — hãy thực hành đồng bộ qua <strong>Trắc nghiệm A/B/C/D</strong>, <strong>Điền mã giả còn thiếu</strong>, <strong>Gõ code theo chủ đề &amp; Full bài tổng hợp</strong>, <strong>Phản xạ Đường dẫn/Bảng + Săn lỗi</strong>, và <strong>Flashcards / Ghép cặp Bản chất</strong>!
          </p>
        </div>

        <div class="arena-tabs-bar">
          <button class="arena-tab-btn ${activeMode === "quiz" ? "active" : ""}" data-amode="quiz" type="button">
            <span>📝</span><span>1. Trắc nghiệm A/B/C/D</span>
          </button>
          <button class="arena-tab-btn ${activeMode === "blank" ? "active" : ""}" data-amode="blank" type="button">
            <span>✏️</span><span>2. Điền mã còn thiếu</span>
          </button>
          <button class="arena-tab-btn ${activeMode === "code" ? "active" : ""}" data-amode="code" type="button">
            <span>💻</span><span>3. Gõ Code (Chủ đề &amp; Full bài)</span>
          </button>
          <button class="arena-tab-btn ${activeMode === "drill" ? "active" : ""}" data-amode="drill" type="button">
            <span>🧭</span><span>4. Phản xạ Path/Bảng &amp; Săn lỗi</span>
          </button>
          <button class="arena-tab-btn ${activeMode === "recall" ? "active" : ""}" data-amode="recall" type="button">
            <span>🃏</span><span>5. Flashcards &amp; Ghép cặp</span>
          </button>
        </div>

        <div id="arena-stage"></div>
      `;

      container.querySelectorAll("[data-amode]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeMode = btn.getAttribute("data-amode");
          draw();
        });
      });

      const stage = container.querySelector("#arena-stage");
      if (activeMode === "quiz") renderQuizMode(stage);
      else if (activeMode === "blank") renderBlankMode(stage);
      else if (activeMode === "code") renderCodeMode(stage);
      else if (activeMode === "drill") renderDrillMode(stage);
      else renderRecallMode(stage);
    }

    // =====================================================
    // MODE 1: MULTI-SCOPE QUIZ + DIAGNOSTIC RADAR
    // =====================================================
    function renderQuizMode(stage) {
      const pool = buildQuizPool();
      const letters = ["A", "B", "C", "D"];
      const answeredCount = Object.keys(quizPicks).length;

      let score = 0;
      const byLesson = {};
      if (quizSubmitted) {
        pool.forEach((q, i) => {
          if (!byLesson[q.lessonId]) byLesson[q.lessonId] = { name: q.lessonName, right: 0, total: 0 };
          byLesson[q.lessonId].total++;
          if (quizPicks[i] === q.answer) {
            score++;
            byLesson[q.lessonId].right++;
          }
        });
      }

      const totalQuizCount = lessons.reduce((sum, l) => sum + (l.exercises?.quiz?.length || 0), 0);
      const scopes = [
        ["mixed10", "⚡ Đề chuẩn 10 câu (1 câu/bài)"],
        ["deep20", "🎯 Đề chuyên sâu 20 câu (2 câu/bài)"],
        ["all40", `🔥 Toàn bộ ${totalQuizCount} câu hỏi`],
        ["phase1", "Nền tảng (Bài 1–4)"],
        ["phase2", "Văn bản & Danh sách (Bài 5–7)"],
        ["phase3", "Bảng, Đường dẫn & Media (Bài 8–10)"]
      ];

      stage.innerHTML = `
        <div class="content-card">
          <div style="font-size:0.84rem;font-weight:700;color:var(--text-muted);margin-bottom:8px;">Chọn bộ đề trắc nghiệm rà soát kiến thức:</div>
          <div class="lab-controls">
            ${scopes.map(([k, lbl]) => `<button class="lab-chip ${quizScope === k ? "active" : ""}" data-qscope="${k}" type="button">${lbl}</button>`).join("")}
          </div>

          ${quizSubmitted ? `
            <div class="callout ${score / pool.length >= 0.8 ? "tip" : "warn"}" style="margin-bottom:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div>
                  <strong style="font-size:1.05rem;">📊 Kết quả rà soát: ${score} / ${pool.length} câu đúng (${Math.round((score / pool.length) * 100)}%)</strong>
                  <div style="font-size:0.86rem;margin-top:4px;">Xem bản đồ chẩn đoán từng bài bên dưới — bài nào còn đỏ hãy bấm vào để ôn nhanh!</div>
                </div>
                <button id="aq-retry" class="btn btn-primary btn-sm" type="button">↻ Làm lại bộ đề này</button>
              </div>
              <div class="diag-grid" style="margin-top:12px;">
                ${Object.entries(byLesson).map(([lid, st]) => {
                  const ok = st.right === st.total;
                  return `
                    <button class="diag-pill ${ok ? "ok" : "weak"}" data-go-lesson="${lid}" type="button">
                      <span>${ok ? "✅" : "⚠️"} Bài ${lid}: ${esc(st.name)}</span>
                      <strong>${st.right}/${st.total}</strong>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          ` : ""}

          ${pool.map((item, qIdx) => {
            const picked = quizPicks[qIdx];
            return `
              <div class="quiz-item">
                <div style="margin-bottom:6px;"><span class="pill" style="font-size:0.72rem;">Bài ${item.lessonId}: ${esc(item.lessonName)}</span></div>
                <div class="quiz-question">Câu ${qIdx + 1}: ${esc(item.q)}</div>
                <div class="quiz-options">
                  ${item.options.map((opt, oIdx) => {
                    let cls = "";
                    if (!quizSubmitted && picked === oIdx) cls = "selected";
                    if (quizSubmitted) {
                      if (oIdx === item.answer) cls = "correct";
                      else if (oIdx === picked) cls = "wrong";
                    }
                    return `
                      <button class="quiz-opt ${cls}" data-aq="${qIdx}" data-ao="${oIdx}" type="button" ${quizSubmitted ? "disabled" : ""}>
                        <span class="quiz-opt-letter">${letters[oIdx]}</span>
                        <span>${esc(opt)}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
                ${quizSubmitted ? `
                  <div class="quiz-feedback ${picked === item.answer ? "ok" : "no"}">
                    <strong>${picked === item.answer ? "✅ Chính xác!" : "❌ Chưa đúng!"}</strong> ${esc(item.explain)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}

          ${!quizSubmitted ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px;">
              <span class="muted">Đã trả lời: <strong>${answeredCount} / ${pool.length}</strong> câu</span>
              <button id="aq-submit" class="btn btn-primary" type="button">🚀 Nộp bài &amp; Chẩn đoán kiến thức</button>
            </div>
          ` : ""}
        </div>
      `;

      stage.querySelectorAll("[data-qscope]").forEach(btn => {
        btn.addEventListener("click", () => {
          quizScope = btn.getAttribute("data-qscope");
          quizPicks = {};
          quizSubmitted = false;
          draw();
        });
      });

      stage.querySelectorAll("[data-aq]").forEach(btn => {
        btn.addEventListener("click", () => {
          quizPicks[Number(btn.getAttribute("data-aq"))] = Number(btn.getAttribute("data-ao"));
          draw();
        });
      });

      const sub = stage.querySelector("#aq-submit");
      if (sub) {
        sub.addEventListener("click", () => {
          if (Object.keys(quizPicks).length < pool.length) {
            window.HTML_APP_TOAST && window.HTML_APP_TOAST(`⚠️ Bạn mới chọn ${Object.keys(quizPicks).length}/${pool.length} câu — hãy chọn đủ để chẩn đoán chính xác nhé!`);
            return;
          }
          quizSubmitted = true;
          draw();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      const retry = stage.querySelector("#aq-retry");
      if (retry) {
        retry.addEventListener("click", () => {
          quizPicks = {};
          quizSubmitted = false;
          draw();
        });
      }

      stage.querySelectorAll("[data-go-lesson]").forEach(btn => {
        btn.addEventListener("click", () => onOpenLesson(Number(btn.getAttribute("data-go-lesson"))));
      });
    }

    // =====================================================
    // MODE 2: FILL-IN-THE-BLANK (ALL 10 TOPICS CHAINABLE)
    // =====================================================
    function renderBlankMode(stage) {
      const lesson = lessons[blankLessonIdx];
      const fb = lesson.exercises.fillBlank;

      function isRight(idx, val) {
        const b = fb.blanks[idx];
        const clean = (val || "").trim().toLowerCase();
        if (!clean) return false;
        if (b.matchIndex !== undefined) {
          const ref = (blankValues[b.matchIndex] || "").trim().toLowerCase();
          if (ref && clean !== ref) return false;
        }
        return b.answers.some(a => a.toLowerCase() === clean);
      }

      const renderedCode = esc(fb.template).replace(/\{\{(\d+)\}\}/g, (_, n) => {
        const idx = Number(n);
        const b = fb.blanks[idx];
        const val = blankValues[idx] || "";
        const stCls = blankChecked ? (isRight(idx, val) ? "ok" : "bad") : "";
        const w = Math.max(8, (b.answers[0]?.length || 6) + 3);
        return `<input class="blank-input ${stCls}" data-ab-idx="${idx}" type="text" value="${esc(val)}" placeholder="${esc(b.placeholder)}" style="width:${w}ch;" autocomplete="off" spellcheck="false" />`;
      });

      const allRight = blankChecked && fb.blanks.every((_, i) => isRight(i, blankValues[i]));

      stage.innerHTML = `
        <div class="content-card">
          <div style="font-size:0.84rem;font-weight:700;color:var(--text-muted);margin-bottom:8px;">Chọn chủ đề để luyện điền mã giả / đoạn code còn thiếu:</div>
          <div class="lab-controls">
            ${lessons.map((l, i) => {
              const done = progressStore.getLesson(l.id).blank;
              return `<button class="lab-chip ${i === blankLessonIdx ? "active" : ""}" data-ab-lesson="${i}" type="button">${done ? "✅ " : ""}Bài ${l.id}: ${esc(l.shortTitle)}</button>`;
            }).join("")}
          </div>

          <div class="callout" style="margin-top:0;">
            <strong>Bài ${lesson.id} — ${esc(lesson.shortTitle)}:</strong> ${fb.prompt}
          </div>

          <div style="font-size:0.82rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">💡 Bấm vào thẻ từ khóa gợi ý để điền nhanh (hoặc tự gõ trực tiếp):</div>
          <div class="word-bank">
            ${fb.wordBank.map(w => `<button class="word-chip" data-ab-chip="${esc(w)}" type="button">${esc(w)}</button>`).join("")}
          </div>

          <div class="blank-code-box">${renderedCode}</div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button id="ab-check" class="btn btn-primary" type="button">✔ Kiểm tra đáp án</button>
              <button id="ab-show" class="btn btn-secondary" type="button">👁 Xem lời giải</button>
              <button id="ab-clear" class="btn btn-ghost" type="button">↻ Xóa làm lại</button>
            </div>
            <button id="ab-next" class="btn btn-success btn-sm" type="button">
              ${blankLessonIdx < lessons.length - 1 ? `Sang Bài ${blankLessonIdx + 2} →` : "↺ Quay lại Bài 1"}
            </button>
          </div>

          ${blankChecked ? `
            <div class="callout ${allRight ? "tip" : "danger"}" style="margin-top:14px;margin-bottom:0;">
              ${allRight
                ? "🎉 <strong>Hoàn hảo 100%!</strong> Tiến độ bài điền khuyết của Bài " + lesson.id + " đã được ghi nhận!"
                : "⚠️ Ô viền đỏ chưa khớp — hãy kiểm tra chính tả thẻ/thuộc tính hoặc thử lại nhé!"}
            </div>
          ` : ""}
        </div>
      `;

      stage.querySelectorAll("[data-ab-lesson]").forEach(btn => {
        btn.addEventListener("click", () => {
          resetBlankForLesson(Number(btn.getAttribute("data-ab-lesson")));
          draw();
        });
      });

      stage.querySelectorAll(".blank-input").forEach(inp => {
        const idx = Number(inp.getAttribute("data-ab-idx"));
        inp.addEventListener("focus", () => { blankActiveIdx = idx; });
        inp.addEventListener("input", e => {
          blankValues[idx] = e.target.value;
          blankChecked = false;
        });
      });

      stage.querySelectorAll("[data-ab-chip]").forEach(chip => {
        chip.addEventListener("click", () => {
          const word = chip.getAttribute("data-ab-chip");
          let t = blankActiveIdx;
          if ((blankValues[t] || "").trim() !== "") {
            const emp = blankValues.findIndex(v => !v.trim());
            if (emp !== -1) t = emp;
          }
          blankValues[t] = word;
          blankActiveIdx = Math.min(fb.blanks.length - 1, t + 1);
          blankChecked = false;
          draw();
        });
      });

      stage.querySelector("#ab-check").addEventListener("click", () => {
        blankChecked = true;
        if (fb.blanks.every((_, i) => isRight(i, blankValues[i]))) {
          progressStore.markPart(lesson.id, "blank");
        }
        draw();
      });

      stage.querySelector("#ab-show").addEventListener("click", () => {
        blankValues = fb.blanks.map(b => b.answers[0]);
        blankChecked = true;
        draw();
      });

      stage.querySelector("#ab-clear").addEventListener("click", () => {
        resetBlankForLesson(blankLessonIdx);
        draw();
      });

      stage.querySelector("#ab-next").addEventListener("click", () => {
        resetBlankForLesson((blankLessonIdx + 1) % lessons.length);
        draw();
      });
    }

    // =====================================================
    // MODE 3: LIVE CODING (FULL CAPSTONE + BY TOPIC)
    // =====================================================
    function renderCodeMode(stage) {
      const isCap = codeSubMode === "capstone";
      const lesson = lessons[codeTopicIdx];
      const currentCode = isCap
        ? capstoneCode
        : (topicCodeValues[lesson.id] ?? lesson.exercises.codeChallenge.starter);
      const checks = isCap ? CAPSTONE_PROJECT.checks : lesson.exercises.codeChallenge.checks;
      const results = isCap ? capstoneResults : topicCodeResults[lesson.id];

      stage.innerHTML = `
        <div class="content-card">
          <div class="lab-controls">
            <button class="lab-chip ${isCap ? "active" : ""}" data-csub="capstone" type="button">🏆 Full Bài Tổng Hợp (Tích hợp 10 Chủ đề)</button>
            <button class="lab-chip ${!isCap ? "active" : ""}" data-csub="topic" type="button">📌 Luyện Gõ Code theo từng Chủ đề (Bài 1–10)</button>
          </div>

          ${!isCap ? `
            <div class="lab-controls">
              ${lessons.map((l, i) => {
                const done = progressStore.getLesson(l.id).code;
                return `<button class="lab-chip ${i === codeTopicIdx ? "active" : ""}" data-ctopic="${i}" type="button">${done ? "✅ " : ""}Bài ${l.id}: ${esc(l.shortTitle)}</button>`;
              }).join("")}
            </div>
          ` : ""}

          <div class="callout" style="margin-top:0;">
            <strong>${isCap ? CAPSTONE_PROJECT.title : `💻 Bài thực hành code — Bài ${lesson.id}: ${esc(lesson.shortTitle)}`}</strong><br>
            ${isCap ? CAPSTONE_PROJECT.desc : lesson.exercises.codeChallenge.prompt}
          </div>

          <div class="code-challenge-grid">
            <div class="editor-pane">
              <div class="pane-bar"><span>✏️ Trình soạn thảo HTML</span><span class="muted">Tab = thụt lề 2 dấu cách</span></div>
              <textarea id="ac-editor" class="code-textarea" style="min-height:330px;" spellcheck="false">${esc(currentCode)}</textarea>
            </div>
            <div class="preview-pane">
              <div class="pane-bar"><span>🌐 Kết quả hiển thị trực tiếp</span><span class="muted">Live Preview</span></div>
              <iframe id="ac-preview" class="preview-iframe" style="min-height:330px;" title="Xem trước code" sandbox="allow-same-origin"></iframe>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
            <button id="ac-grade" class="btn btn-primary" type="button">🚀 Chấm bài tự động</button>
            ${!isCap ? `<button id="ac-hint" class="btn btn-secondary" type="button">💡 ${topicHintOpen ? "Ẩn gợi ý" : "Xem gợi ý"}</button>` : ""}
            <button id="ac-sol" class="btn btn-ghost" type="button">👁 Nạp lời giải mẫu</button>
            <button id="ac-reset" class="btn btn-ghost" type="button">↻ Đặt lại mã ban đầu</button>
          </div>

          ${!isCap && topicHintOpen ? `<div class="callout warn" style="margin-top:12px;">💡 <strong>Gợi ý:</strong> ${esc(lesson.exercises.codeChallenge.hint)}</div>` : ""}

          <div id="ac-checks" class="checks-list">
            ${checks.map((c, idx) => {
              const st = results ? (results[idx] ? "pass" : "fail") : "";
              const ic = results ? (results[idx] ? "✅" : "❌") : "⬜";
              return `<div class="check-row ${st}"><span>${ic}</span><span>${esc(c.label)}</span></div>`;
            }).join("")}
          </div>
        </div>
      `;

      const ed = stage.querySelector("#ac-editor");
      const pv = stage.querySelector("#ac-preview");
      pv.srcdoc = window.HTML_EXERCISES.wrapPreviewDoc(currentCode);

      ed.addEventListener("input", () => {
        if (isCap) capstoneCode = ed.value;
        else topicCodeValues[lesson.id] = ed.value;
        pv.srcdoc = window.HTML_EXERCISES.wrapPreviewDoc(ed.value);
      });

      ed.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = ed.selectionStart, end = ed.selectionEnd;
          ed.value = ed.value.slice(0, s) + "  " + ed.value.slice(end);
          ed.selectionStart = ed.selectionEnd = s + 2;
          ed.dispatchEvent(new Event("input"));
        }
      });

      stage.querySelectorAll("[data-csub]").forEach(b => {
        b.addEventListener("click", () => {
          codeSubMode = b.getAttribute("data-csub");
          topicHintOpen = false;
          draw();
        });
      });

      stage.querySelectorAll("[data-ctopic]").forEach(b => {
        b.addEventListener("click", () => {
          codeTopicIdx = Number(b.getAttribute("data-ctopic"));
          topicHintOpen = false;
          draw();
        });
      });

      stage.querySelector("#ac-grade").addEventListener("click", () => {
        const raw = isCap ? capstoneCode : (topicCodeValues[lesson.id] ?? lesson.exercises.codeChallenge.starter);
        const doc = new DOMParser().parseFromString(raw, "text/html");
        const res = checks.map(c => { try { return !!c.test(doc, raw); } catch { return false; } });
        if (isCap) {
          capstoneResults = res;
          const passed = res.filter(Boolean).length;
          window.HTML_APP_TOAST && window.HTML_APP_TOAST(passed === res.length ? "🏆 TUYỆT ĐỈNH! Bạn đạt 10/10 tiêu chí Dự án Tổng hợp HTML5!" : `📊 Đạt ${passed}/${res.length} tiêu chí — xem danh sách bên dưới để bổ sung nhé!`);
        } else {
          topicCodeResults[lesson.id] = res;
          if (res.every(Boolean)) {
            progressStore.markPart(lesson.id, "code");
            window.HTML_APP_TOAST && window.HTML_APP_TOAST(`✅ Tuyệt vời! Bạn đã hoàn thành thử thách code Bài ${lesson.id}!`);
          }
        }
        draw();
      });

      const hintBtn = stage.querySelector("#ac-hint");
      if (hintBtn) hintBtn.addEventListener("click", () => { topicHintOpen = !topicHintOpen; draw(); });

      stage.querySelector("#ac-sol").addEventListener("click", () => {
        if (isCap) { capstoneCode = CAPSTONE_PROJECT.solution; capstoneResults = null; }
        else { topicCodeValues[lesson.id] = lesson.exercises.codeChallenge.solution; topicCodeResults[lesson.id] = null; }
        draw();
      });

      stage.querySelector("#ac-reset").addEventListener("click", () => {
        if (isCap) { capstoneCode = CAPSTONE_PROJECT.starter; capstoneResults = null; }
        else { topicCodeValues[lesson.id] = lesson.exercises.codeChallenge.starter; topicCodeResults[lesson.id] = null; }
        draw();
      });
    }

    // =====================================================
    // MODE 4: PATH & SPAN SPEED DRILL + BUG HUNTER GAUNTLET
    // =====================================================
    function renderDrillMode(stage) {
      if (drillSubMode === "speed") {
        const score = speedChecked.filter(x => x === true).length;
        stage.innerHTML = `
          <div class="content-card">
            <div class="lab-controls">
              <button class="lab-chip active" data-dsub="speed" type="button">🧭 Phản xạ Đường dẫn &amp; Toán Gộp ô Bảng (8 tình huống)</button>
              <button class="lab-chip" data-dsub="bugs" type="button">🐞 Đấu trường Săn lỗi HTML Liên hoàn (${bugLessonIds.length} thử thách)</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <p class="muted" style="margin:0;">Luyện phản xạ 2 kỹ năng dễ sai nhất của người mới: <strong>Tính đường dẫn nhiều cấp thư mục</strong> và <strong>Đếm số thẻ <code>&lt;td&gt;</code> khi gộp ô bảng</strong>!</p>
              <span class="pill ${score === SPEED_DRILLS.length ? "success" : ""}">Đúng: ${score} / ${SPEED_DRILLS.length}</span>
            </div>

            ${SPEED_DRILLS.map((d, i) => {
              const st = speedChecked[i];
              return `
                <div class="quiz-item">
                  <div style="margin-bottom:6px;"><span class="pill teal" style="font-size:0.72rem;">${d.category} • Tình huống ${i + 1}</span></div>
                  <p style="margin:0 0 10px;">${d.prompt}</p>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                    <input class="drill-input ${st === true ? "ok" : st === false ? "bad" : ""}" data-sp-in="${i}" type="text" value="${esc(speedInputs[i])}" placeholder="Nhập câu trả lời của bạn..." spellcheck="false" autocomplete="off" />
                    <button class="btn btn-primary btn-sm" data-sp-chk="${i}" type="button">✔ Kiểm tra</button>
                    <button class="btn btn-ghost btn-sm" data-sp-ans="${i}" type="button">👁 Đáp án</button>
                  </div>
                  ${st !== null ? `
                    <div class="quiz-feedback ${st ? "ok" : "no"}">
                      <strong>${st ? "✅ Chính xác tuyệt đối!" : `❌ Chưa đúng (Đáp án chuẩn: ${esc(d.answers[0])})`}</strong><br>
                      ${d.explain}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        `;

        stage.querySelectorAll("[data-dsub]").forEach(b => b.addEventListener("click", () => { drillSubMode = b.getAttribute("data-dsub"); draw(); }));
        stage.querySelectorAll("[data-sp-in]").forEach(inp => {
          const i = Number(inp.getAttribute("data-sp-in"));
          inp.addEventListener("input", e => { speedInputs[i] = e.target.value; });
          inp.addEventListener("keydown", e => {
            if (e.key === "Enter") {
              const clean = (speedInputs[i] || "").trim().toLowerCase();
              speedChecked[i] = SPEED_DRILLS[i].answers.some(a => a.toLowerCase() === clean);
              draw();
            }
          });
        });
        stage.querySelectorAll("[data-sp-chk]").forEach(btn => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-sp-chk"));
            const clean = (speedInputs[i] || "").trim().toLowerCase();
            speedChecked[i] = SPEED_DRILLS[i].answers.some(a => a.toLowerCase() === clean);
            draw();
          });
        });
        stage.querySelectorAll("[data-sp-ans]").forEach(btn => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-sp-ans"));
            speedInputs[i] = SPEED_DRILLS[i].answers[0];
            speedChecked[i] = true;
            draw();
          });
        });
      } else {
        // Bug Hunter Gauntlet
        const lid = bugLessonIds[bugIdx];
        const lesson = lessons.find(l => l.id === lid);
        const puz = lesson.exercises.puzzle;
        const curCode = bugValues[lid] ?? puz.buggyCode;
        const res = bugResults[lid];

        stage.innerHTML = `
          <div class="content-card">
            <div class="lab-controls">
              <button class="lab-chip" data-dsub="speed" type="button">🧭 Phản xạ Đường dẫn &amp; Toán Gộp ô Bảng</button>
              <button class="lab-chip active" data-dsub="bugs" type="button">🐞 Đấu trường Săn lỗi HTML Liên hoàn</button>
            </div>
            <div class="lab-controls">
              ${bugLessonIds.map((id, idx) => {
                const ok = bugResults[id] === true;
                return `<button class="lab-chip ${idx === bugIdx ? "active" : ""}" data-bidx="${idx}" type="button">${ok ? "✅ " : "🐞 "}Lỗi Bài ${id}</button>`;
              }).join("")}
            </div>
            <h3 style="margin:4px 0 8px;">${puz.title} (Bài ${lesson.id}: ${esc(lesson.shortTitle)})</h3>
            <p class="muted" style="margin:0 0 12px;">${puz.prompt}</p>
            <div class="editor-pane">
              <div class="pane-bar"><span>🐞 Sửa mã lỗi trực tiếp tại đây</span></div>
              <textarea id="abug-ed" class="code-textarea" style="min-height:175px;" spellcheck="false">${esc(curCode)}</textarea>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;justify-content:space-between;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button id="abug-chk" class="btn btn-primary" type="button">✔ Kiểm tra bản sửa</button>
                <button id="abug-sol" class="btn btn-secondary" type="button">👁 Xem cách sửa chuẩn</button>
                <button id="abug-rst" class="btn btn-ghost" type="button">↻ Đặt lại</button>
              </div>
              <button id="abug-next" class="btn btn-success btn-sm" type="button">Thử thách lỗi tiếp theo →</button>
            </div>
            ${res !== undefined ? `
              <div class="callout ${res ? "tip" : "danger"}" style="margin-top:14px;margin-bottom:0;">
                ${res ? `✅ ${esc(puz.feedbackOk)}` : `❌ ${esc(puz.feedbackFail)}`}
              </div>
            ` : ""}
          </div>
        `;

        stage.querySelectorAll("[data-dsub]").forEach(b => b.addEventListener("click", () => { drillSubMode = b.getAttribute("data-dsub"); draw(); }));
        stage.querySelectorAll("[data-bidx]").forEach(b => b.addEventListener("click", () => { bugIdx = Number(b.getAttribute("data-bidx")); draw(); }));
        const ed = stage.querySelector("#abug-ed");
        ed.addEventListener("input", () => { bugValues[lid] = ed.value; bugResults[lid] = undefined; });
        stage.querySelector("#abug-chk").addEventListener("click", () => {
          const ok = !!puz.validate(bugValues[lid] ?? puz.buggyCode);
          bugResults[lid] = ok;
          if (ok) progressStore.markPart(lesson.id, "puzzle");
          draw();
        });
        stage.querySelector("#abug-sol").addEventListener("click", () => { bugValues[lid] = puz.solution; bugResults[lid] = true; draw(); });
        stage.querySelector("#abug-rst").addEventListener("click", () => { bugValues[lid] = puz.buggyCode; bugResults[lid] = undefined; draw(); });
        stage.querySelector("#abug-next").addEventListener("click", () => { bugIdx = (bugIdx + 1) % bugLessonIds.length; draw(); });
      }
    }

    // =====================================================
    // MODE 5: ACTIVE-RECALL FLASHCARDS & TAG MATCHING BOARD
    // =====================================================
    function renderRecallMode(stage) {
      if (recallSubMode === "cards") {
        const visibleIndices = FLASHCARDS.map((_, i) => i).filter(i => !cardFilterReview || cardStatus[i] !== "known");
        const safeIdx = visibleIndices.length ? (visibleIndices.includes(cardIdx) ? cardIdx : visibleIndices[0]) : 0;
        cardIdx = safeIdx;
        const card = FLASHCARDS[cardIdx];
        const knownCount = Object.values(cardStatus).filter(v => v === "known").length;
        const posInList = visibleIndices.indexOf(cardIdx);

        stage.innerHTML = `
          <div class="content-card">
            <div class="lab-controls">
              <button class="lab-chip active" data-rsub="cards" type="button">🃏 Flashcards Bản Chất (Lật thẻ chủ động)</button>
              <button class="lab-chip" data-rsub="match" type="button">🔗 Trò chơi Ghép Cặp Thẻ ↔ Công Dụng</button>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <span class="pill success">Đã thuộc: ${knownCount} / ${FLASHCARDS.length} thẻ</span>
              <button id="fc-filter" class="btn btn-ghost btn-sm" type="button">
                ${cardFilterReview ? "📋 Hiện toàn bộ 16 thẻ" : "🔍 Chỉ ôn các thẻ chưa thuộc"}
              </button>
            </div>

            ${visibleIndices.length === 0 ? `
              <div class="callout tip">🎉 <strong>Xuất sắc!</strong> Bạn đã đánh dấu nắm vững toàn bộ ${FLASHCARDS.length} thẻ bản chất HTML5!</div>
            ` : `
              <div id="fc-card" class="flashcard ${cardFlipped ? "flipped" : ""}" role="button" tabindex="0" title="Bấm vào thẻ để lật mặt sau">
                <div class="flashcard-meta">
                  <span class="pill">${esc(card.topic)}</span>
                  <span class="muted" style="font-size:0.82rem;">Thẻ ${posInList + 1} / ${visibleIndices.length} • ${cardFlipped ? "Mặt sau: Bản chất & Đáp án" : "Mặt trước: Tự trả lời trong đầu rồi bấm để lật!"}</span>
                </div>
                <div class="flashcard-body">
                  ${cardFlipped
                    ? `<div class="fc-answer">${esc(card.a)}</div>`
                    : `<div class="fc-question">${esc(card.q)}</div>`}
                </div>
                <div class="flashcard-hint">👆 Bấm vào thẻ để ${cardFlipped ? "xem lại câu hỏi" : "lật xem bản chất & đáp án"}</div>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px;">
                <button id="fc-prev" class="btn btn-secondary btn-sm" type="button">← Thẻ trước</button>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button id="fc-mark-rev" class="btn btn-ghost btn-sm" type="button">🔁 Cần ôn lại</button>
                  <button id="fc-mark-ok" class="btn btn-success btn-sm" type="button">✅ Đã nắm vững bản chất</button>
                </div>
                <button id="fc-next" class="btn btn-primary btn-sm" type="button">Thẻ tiếp theo →</button>
              </div>
            `}
          </div>
        `;

        stage.querySelectorAll("[data-rsub]").forEach(b => b.addEventListener("click", () => { recallSubMode = b.getAttribute("data-rsub"); draw(); }));
        stage.querySelector("#fc-filter").addEventListener("click", () => { cardFilterReview = !cardFilterReview; cardFlipped = false; draw(); });
        const fcCard = stage.querySelector("#fc-card");
        if (fcCard) fcCard.addEventListener("click", () => { cardFlipped = !cardFlipped; draw(); });
        const fcPrev = stage.querySelector("#fc-prev");
        if (fcPrev) fcPrev.addEventListener("click", () => {
          const prevPos = (posInList - 1 + visibleIndices.length) % visibleIndices.length;
          cardIdx = visibleIndices[prevPos];
          cardFlipped = false;
          draw();
        });
        const fcNext = stage.querySelector("#fc-next");
        if (fcNext) fcNext.addEventListener("click", () => {
          const nextPos = (posInList + 1) % visibleIndices.length;
          cardIdx = visibleIndices[nextPos];
          cardFlipped = false;
          draw();
        });
        const fcOk = stage.querySelector("#fc-mark-ok");
        if (fcOk) fcOk.addEventListener("click", () => {
          cardStatus[cardIdx] = "known";
          const nextPos = (posInList + 1) % visibleIndices.length;
          cardIdx = visibleIndices[nextPos];
          cardFlipped = false;
          draw();
        });
        const fcRev = stage.querySelector("#fc-mark-rev");
        if (fcRev) fcRev.addEventListener("click", () => {
          cardStatus[cardIdx] = "review";
          const nextPos = (posInList + 1) % visibleIndices.length;
          cardIdx = visibleIndices[nextPos];
          cardFlipped = false;
          draw();
        });
      } else {
        // Matching Game Board
        const set = MATCH_SETS[matchSetIdx];
        const completed = matchMatchedKeys.size === set.pairs.length;

        stage.innerHTML = `
          <div class="content-card">
            <div class="lab-controls">
              <button class="lab-chip" data-rsub="cards" type="button">🃏 Flashcards Bản Chất</button>
              <button class="lab-chip active" data-rsub="match" type="button">🔗 Trò chơi Ghép Cặp Thẻ ↔ Công Dụng</button>
            </div>
            <div class="lab-controls">
              ${MATCH_SETS.map((ms, i) => `<button class="lab-chip ${i === matchSetIdx ? "active" : ""}" data-mset="${i}" type="button">${ms.name}</button>`).join("")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <span class="muted" style="font-size:0.88rem;">Bấm chọn 1 <strong>Thẻ/Thuộc tính (trái)</strong> rồi bấm vào <strong>Bản chất tương ứng (phải)</strong> để ghép cặp!</span>
              <span class="pill ${completed ? "success" : ""}">Đã ghép: ${matchMatchedKeys.size}/${set.pairs.length} • Số lượt: ${matchAttempts}</span>
            </div>

            ${completed ? `<div class="callout tip" style="margin-bottom:14px;">🎉 <strong>Tuyệt vời!</strong> Bạn đã ghép chính xác toàn bộ ${set.pairs.length} cặp trong ${matchAttempts} lượt! Hãy thử bộ tiếp theo nhé!</div>` : ""}

            <div class="match-grid">
              <div class="match-col">
                <div class="lab-panel-title">Cột A: Thẻ / Thuộc tính HTML</div>
                ${matchLeftOrder.map(item => {
                  const matched = matchMatchedKeys.has(item.id);
                  const sel = matchSelectedLeft === item.id;
                  return `
                    <button class="match-card code-card ${matched ? "matched" : ""} ${sel ? "selected" : ""}" data-mleft="${item.id}" type="button" ${matched ? "disabled" : ""}>
                      ${matched ? "✅ " : ""}${esc(item.text)}
                    </button>
                  `;
                }).join("")}
              </div>
              <div class="match-col">
                <div class="lab-panel-title">Cột B: Công dụng &amp; Bản chất</div>
                ${matchRightOrder.map(item => {
                  const matched = matchMatchedKeys.has(item.id);
                  const wrong = matchWrongFlash === item.id;
                  return `
                    <button class="match-card ${matched ? "matched" : ""} ${wrong ? "wrong" : ""}" data-mright="${item.id}" type="button" ${matched ? "disabled" : ""}>
                      ${matched ? "✅ " : ""}${esc(item.text)}
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </div>
        `;

        stage.querySelectorAll("[data-rsub]").forEach(b => b.addEventListener("click", () => { recallSubMode = b.getAttribute("data-rsub"); draw(); }));
        stage.querySelectorAll("[data-mset]").forEach(b => b.addEventListener("click", () => { initMatchBoard(Number(b.getAttribute("data-mset"))); draw(); }));
        stage.querySelectorAll("[data-mleft]").forEach(b => {
          b.addEventListener("click", () => {
            matchSelectedLeft = Number(b.getAttribute("data-mleft"));
            matchWrongFlash = null;
            draw();
          });
        });
        stage.querySelectorAll("[data-mright]").forEach(b => {
          b.addEventListener("click", () => {
            if (matchSelectedLeft === null) {
              window.HTML_APP_TOAST && window.HTML_APP_TOAST("👈 Hãy bấm chọn 1 thẻ ở Cột A (bên trái) trước nhé!");
              return;
            }
            const rightId = Number(b.getAttribute("data-mright"));
            matchAttempts++;
            if (rightId === matchSelectedLeft) {
              matchMatchedKeys.add(rightId);
              matchSelectedLeft = null;
              matchWrongFlash = null;
            } else {
              matchWrongFlash = rightId;
            }
            draw();
          });
        });
      }
    }

    draw();
  }

  return { renderArenaView };
})();
