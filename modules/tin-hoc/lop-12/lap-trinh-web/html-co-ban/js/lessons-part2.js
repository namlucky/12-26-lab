/* =========================================================
   HTML LAB — Lessons 6 to 10
   Typography, Lists, Tables (Visual Mastery), Links & Paths, Media/Iframe
   ========================================================= */

window.HTML_LESSONS_PART2 = [
  // =======================================================
  // BÀI 6: THẺ & THUỘC TÍNH ĐỊNH DẠNG PHÔNG CHỮ, KIỂU CHỮ
  // =======================================================
  {
    id: 6,
    phase: "Phần II: Định dạng & Cấu trúc Nội dung",
    shortTitle: "Phông chữ & Kiểu chữ",
    title: "Bài 6: Thẻ & Thuộc tính định dạng phông chữ, kiểu chữ",
    duration: "15 phút",
    difficulty: "Cốt lõi",
    summary: "Phân biệt thẻ ngữ nghĩa (strong/em) và thẻ hình thức (b/i), làm chủ công thức hóa học/toán học (sub/sup), và dùng thuộc tính style chuẩn HTML5 để chỉnh màu sắc, phông chữ.",
    objectives: [
      "Nắm trọn bộ thẻ định dạng kiểu chữ: <strong>, <em>, <mark>, <del>, <ins>, <small>, <sub>, <sup>, <u>",
      "Hiểu sâu sự khác nhau giữa <strong> vs <b> và <em> vs <i> (Ngữ nghĩa vs Hình thức)",
      "Thành thạo thuộc tính style với color, font-family, font-size, background-color, text-align",
      "Biết vì sao thẻ cũ <font> đã bị loại bỏ trong HTML5 và cách thay thế chuẩn hiện đại"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Giống như khi bạn đọc to một văn bản: có chữ 'nhấn giọng' và chữ 'chỉ tô đậm cho nổi'",
      body: "<strong><code>&lt;strong&gt;</code></strong> và <strong><code>&lt;em&gt;</code></strong> mang <em>ý nghĩa quan trọng / nhấn mạnh</em> — trình đọc màn hình cho người khiếm thị sẽ đọc nhấn giọng hơn và Google chú ý hơn. Còn <strong><code>&lt;b&gt;</code></strong> và <strong><code>&lt;i&gt;</code></strong> chỉ đơn thuần là nét đậm/nghiêng về mặt thị giác. Với <strong>phông chữ, cỡ chữ, màu chữ</strong>: HTML5 dùng thuộc tính <code>style=\"...\"</code> (CSS nội tuyến) thay cho thẻ <code>&lt;font&gt;</code> lỗi thời."
    },
    sections: [
      {
        heading: "1. Bảng các thẻ định dạng kiểu chữ quan trọng nhất",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thẻ HTML</th><th>Kết quả hiển thị</th><th>Ý nghĩa bản chất & Khi nào dùng</th></tr>
              </thead>
              <tbody>
                <tr><td><code>&lt;strong&gt;...&lt;/strong&gt;</code></td><td><strong>Văn bản quan trọng</strong></td><td>In đậm + mang nghĩa <strong>rất quan trọng</strong> (cảnh báo, từ khóa cốt lõi).</td></tr>
                <tr><td><code>&lt;b&gt;...&lt;/b&gt;</code></td><td><b>In đậm thuần túy</b></td><td>Chỉ tô đậm về mặt hình thức, không nhấn mạnh thêm ý nghĩa.</td></tr>
                <tr><td><code>&lt;em&gt;...&lt;/em&gt;</code></td><td><em>Nhấn mạnh ngữ điệu</em></td><td>In nghiêng + nhấn mạnh sắc thái câu nói (Emphasized).</td></tr>
                <tr><td><code>&lt;i&gt;...&lt;/i&gt;</code></td><td><i>Thuật ngữ / tiếng nước ngoài</i></td><td>In nghiêng cho tên tác phẩm, thuật ngữ khoa học, tiếng nước ngoài.</td></tr>
                <tr><td><code>&lt;mark&gt;...&lt;/mark&gt;</code></td><td><mark>Tô bút dạ quang</mark></td><td>Đánh dấu phần chữ nổi bật như dùng bút highlight trên sách.</td></tr>
                <tr><td><code>&lt;del&gt;</code> &amp; <code>&lt;ins&gt;</code></td><td><del>500.000đ</del> <ins>299.000đ</ins></td><td>Gạch ngang nội dung cũ đã xóa (<code>del</code>) và gạch chân nội dung mới thêm (<code>ins</code>).</td></tr>
                <tr><td><code>&lt;sub&gt;</code> (Subscript)</td><td>H<sub>2</sub>O, CO<sub>2</sub></td><td>Chỉ số <strong>dưới</strong> — cực hay dùng trong công thức hóa học.</td></tr>
                <tr><td><code>&lt;sup&gt;</code> (Superscript)</td><td>x<sup>2</sup> + y<sup>2</sup>, m<sup>2</sup></td><td>Chỉ số <strong>trên</strong> — dùng cho số mũ toán học, diện tích, thứ tự 1<sup>st</sup>.</td></tr>
                <tr><td><code>&lt;small&gt;</code> &amp; <code>&lt;u&gt;</code></td><td><small>Chữ ghi chú nhỏ</small> / <u>Gạch chân</u></td><td><code>small</code> dùng cho chú thích bản quyền/phụ chú; <code>u</code> gạch chân (tránh lạm dụng vì dễ nhầm với liên kết).</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Định dạng Phông chữ, Cỡ chữ, Màu sắc bằng thuộc tính style",
        html: `
          <p>Trong HTML5 chuẩn hiện đại, thẻ cũ <code>&lt;font color="red" face="Arial"&gt;</code> <strong>đã bị khai tử (deprecated)</strong> vì trộn lẫn nội dung và giao diện. Thay vào đó, ta dùng thuộc tính <code>style</code> theo cú pháp <code>tên-thuộc-tính-css: giá-trị;</code> (các cặp cách nhau bằng dấu chấm phẩy <code>;</code>):</p>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ định dạng phông chữ & màu sắc chuẩn HTML5</span></div>
            <pre><span class="tok-tag">&lt;p</span> <span class="tok-attr">style</span>=<span class="tok-val">"color: #1d4ed8; font-family: Arial, sans-serif; font-size: 20px; text-align: center;"</span><span class="tok-tag">&gt;</span>
  Học kiểu chữ hiện đại thật gọn gàng!
<span class="tok-tag">&lt;/p&gt;</span></pre>
          </div>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thuộc tính bên trong style="..."</th><th>Tác dụng</th><th>Ví dụ giá trị hay dùng</th></tr>
              </thead>
              <tbody>
                <tr><td><code>color</code></td><td>Đổi màu chữ</td><td><code>red</code>, <code>navy</code>, <code>#e11d48</code></td></tr>
                <tr><td><code>background-color</code></td><td>Đổi màu nền phía sau chữ</td><td><code>#fef08a</code>, <code>lightblue</code></td></tr>
                <tr><td><code>font-family</code></td><td>Chọn phông chữ (có phông dự phòng)</td><td><code>Arial, sans-serif</code>, <code>Georgia, serif</code>, <code>monospace</code></td></tr>
                <tr><td><code>font-size</code></td><td>Điều chỉnh kích thước chữ</td><td><code>14px</code>, <code>20px</code>, <code>1.5rem</code></td></tr>
                <tr><td><code>text-align</code></td><td>Căn lề ngang văn bản</td><td><code>left</code>, <code>center</code>, <code>right</code>, <code>justify</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>💡 Mẹo nhớ <code>sub</code> vs <code>sup</code> không bao giờ nhầm:</strong><br>
            • <code>su<strong>b</strong></code> có chữ <strong>b</strong> = <em>bottom</em> (ở dưới, như H<sub>2</sub>O).<br>
            • <code>su<strong>p</strong></code> có chữ <strong>p</strong> = <em>up / peak</em> (ở trên, như 10<sup>2</sup>).
          </div>
        `
      }
    ],
    labId: "lab-6",
    mistakes: {
      wrongTitle: "❌ Lỗi cũ / dễ nhầm",
      wrongHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.82rem;">&lt;font color="red" size="5"&gt;Cách viết cổ từ năm 1999&lt;/font&gt;
&lt;p style="color: red font-size: 20px"&gt;Thiếu dấu ;&lt;/p&gt;</pre>`,
      rightTitle: "✅ Chuẩn HTML5 hiện đại",
      rightHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.82rem;">&lt;p style="color: red; font-size: 20px;"&gt;
  Luôn có dấu chấm phẩy ; ngăn cách!
&lt;/p&gt;</pre>`
    },
    exercises: {
      quiz: [
        {
          q: "Để hiển thị công thức hóa học của nước (H₂O) đúng chuẩn, bạn phải dùng cặp thẻ nào cho số 2?",
          options: [
            "H<sup>2</sup>O",
            "H<sub>2</sub>O",
            "H<small>2</small>O",
            "H<del>2</del>O"
          ],
          answer: 1,
          explain: "<sub> (Subscript — nhớ chữ 'b' = bottom) đưa ký tự xuống thấp hơn dòng chữ: H₂O."
        },
        {
          q: "Tại sao trong HTML5, lập trình viên chuyên nghiệp thường ưu tiên <strong> hơn <b> khi nhấn mạnh thông tin quan trọng?",
          options: [
            "Vì <b> không còn hiển thị chữ đậm nữa",
            "Vì <strong> vừa in đậm vừa truyền tải NGỮ NGHĨA quan trọng cho công cụ tìm kiếm (SEO) và trình đọc màn hình",
            "Vì <strong> tự động đổi màu chữ sang màu đỏ",
            "Vì <b> chỉ dùng được trong bảng"
          ],
          answer: 1,
          explain: "<strong> mang ngữ nghĩa (semantic) rằng nội dung rất quan trọng, còn <b> chỉ là định dạng in đậm thuần túy."
        },
        {
          q: "Cách viết chuẩn HTML5 để đổi một đoạn văn sang màu xanh dương và cỡ chữ 22px là gì?",
          options: [
            "<font color='blue' size='22px'>Xin chào</font>",
            "<p style='color: blue; font-size: 22px;'>Xin chào</p>",
            "<p color='blue' font-size='22px'>Xin chào</p>",
            "<p style='color = blue, font-size = 22px'>Xin chào</p>"
          ],
          answer: 1,
          explain: "HTML5 dùng thuộc tính style=\"thuộc-tính: giá-trị; thuộc-tính-2: giá-trị-2;\" với dấu hai chấm (:) và dấu chấm phẩy (;)."
        },
        {
          q: "Khi muốn tạo hiệu ứng giá gốc bị gạch ngang và giá khuyến mãi mới (ví dụ: 300k -> 199k), cặp thẻ nào mô tả đúng bản chất nhất?",
          options: [
            "<del>300.000đ</del> <ins>199.000đ</ins>",
            "<sup>300.000đ</sup> <sub>199.000đ</sub>",
            "<i>300.000đ</i> <b>199.000đ</b>",
            "<pre>300.000đ</pre> <p>199.000đ</p>"
          ],
          answer: 0,
          explain: "<del> biểu thị nội dung đã bị loại bỏ (gạch ngang) và <ins> biểu thị nội dung mới thay thế."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thành đoạn mã trình bày công thức toán, hóa và chữ màu cam căn giữa:",
        template: `<p {{0}}="color: orange; {{1}}: center;">
  Khóa học giảm từ <{{2}}>500k</del> còn <mark>Miễn phí</mark>!
</p>
<p>Công thức: H<{{3}}>2</sub>O và diện tích 50m<{{4}}>2</sup>.</p>`,
        blanks: [
          { answers: ["style"], placeholder: "thuộc tính" },
          { answers: ["text-align"], placeholder: "căn lề" },
          { answers: ["del"], placeholder: "gạch bỏ" },
          { answers: ["sub"], placeholder: "chỉ số dưới" },
          { answers: ["sup"], placeholder: "chỉ số trên" }
        ],
        wordBank: ["style", "text-align", "del", "sub", "sup"]
      },
      codeChallenge: {
        prompt: "Hãy tạo 1 thẻ thông báo sản phẩm gồm: (1) Một thẻ <code>&lt;p&gt;</code> có thuộc tính <code>style</code> chỉnh màu chữ (<code>color</code>) và phông chữ (<code>font-family</code>); (2) Bên trong có dùng <code>&lt;strong&gt;</code> và <code>&lt;mark&gt;</code>; (3) Một đoạn <code>&lt;p&gt;</code> khác viết công thức có chứa cả <code>&lt;sub&gt;</code> (ví dụ H<sub>2</sub>O) và <code>&lt;sup&gt;</code> (ví dụ m<sup>2</sup>).",
        starter: `<p style="">
  
</p>
<p>
  
</p>`,
        solution: `<p style="color: #0369a1; font-family: Arial, sans-serif; font-size: 18px;">
  <strong>Ưu đãi đặc biệt:</strong> Khóa học đang <mark>giảm 50%</mark>!
</p>
<p>Nước là H<sub>2</sub>O và căn phòng rộng 25m<sup>2</sup>.</p>`,
        hint: "Trong style viết: color: blue; font-family: Arial; và nhớ đặt đúng <sub>2</sub> và <sup>2</sup>.",
        checks: [
          { label: "Có thẻ <p> dùng thuộc tính style có chứa color và font-family", test: (doc) => {
            const ps = [...doc.querySelectorAll("p[style]")];
            return ps.some(p => /color\s*:/i.test(p.getAttribute("style")) && /font-family\s*:/i.test(p.getAttribute("style")));
          }},
          { label: "Có sử dụng thẻ nhấn mạnh quan trọng <strong>", test: (doc) => !!(doc.querySelector("strong") && doc.querySelector("strong").textContent.trim()) },
          { label: "Có sử dụng thẻ tô sáng <mark>", test: (doc) => !!(doc.querySelector("mark") && doc.querySelector("mark").textContent.trim()) },
          { label: "Có sử dụng cả chỉ số dưới <sub> và chỉ số trên <sup>", test: (doc) => !!(doc.querySelector("sub") && doc.querySelector("sup")) }
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi định dạng kiểu chữ & style",
        prompt: "Sửa 2 lỗi trong đoạn mã dưới đây: (1) thiếu dấu chấm phẩy trong style làm hỏng font-size, (2) dùng nhầm <sup> và <sub> cho H₂O và x².",
        buggyCode: `<p style="color: green font-size: 20px;">
  Phân tử H<sup>2</sup>O và bình phương x<sub>2</sub>.
</p>`,
        solution: `<p style="color: green; font-size: 20px;">
  Phân tử H<sub>2</sub>O và bình phương x<sup>2</sup>.
</p>`,
        validate: (code) => {
          const hasSemicolon = /color\s*:\s*green\s*;\s*font-size\s*:\s*20px/i.test(code);
          const hasH2O = /H\s*<sub>\s*2\s*<\/sub>\s*O/i.test(code);
          const hasX2 = /x\s*<sup>\s*2\s*<\/sup>/i.test(code);
          return hasSemicolon && hasH2O && hasX2;
        },
        feedbackOk: "Tuyệt vời! Bạn đã thêm dấu chấm phẩy sau 'green;' và đổi đúng <sub> cho H₂O, <sup> cho x².",
        feedbackFail: "Kiểm tra lại: sau 'color: green' phải có dấu ';' nhé! Và nhớ sub = dưới (H₂O), sup = trên (x²)."
      }
    }
  },

  // =======================================================
  // BÀI 7: TẠO DANH SÁCH (LISTS)
  // =======================================================
  {
    id: 7,
    phase: "Phần II: Định dạng & Cấu trúc Nội dung",
    shortTitle: "Tạo danh sách (ul, ol, dl)",
    title: "Bài 7: Tạo danh sách — Có thứ tự, Không thứ tự & Mô tả",
    duration: "14 phút",
    difficulty: "Cốt lõi",
    summary: "Hiểu rõ 3 loại danh sách trong HTML (<ul>, <ol>, <dl>), cách tùy biến kiểu đánh số (type, start) và kỹ thuật lồng danh sách nhiều cấp đúng chuẩn.",
    objectives: [
      "Chọn đúng loại danh sách theo bản chất nội dung: <ul>, <ol> hay <dl>",
      "Hiểu mối quan hệ cha-con bắt buộc: <li> luôn nằm trực tiếp trong <ul> hoặc <ol>",
      "Biết tùy chỉnh đánh số thứ tự trong <ol> bằng thuộc tính type (1, A, a, I, i) và start",
      "Xây dựng được danh sách mô tả (<dl>, <dt>, <dd>) và danh sách lồng nhau (Nested List) chuẩn xác"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "3 loại danh sách trong HTML tương ứng 3 tình huống ngoài đời thực",
      body: "• <strong><code>&lt;ul&gt;</code> (Unordered List)</strong> = Danh sách đi chợ (mua trứng trước hay rau trước đều được → dấu chấm tròn).<br>• <strong><code>&lt;ol&gt;</code> (Ordered List)</strong> = Công thức nấu ăn hoặc Bảng xếp hạng (bắt buộc theo thứ tự 1, 2, 3 → đánh số).<br>• <strong><code>&lt;dl&gt;</code> (Description List)</strong> = Cuốn từ điển (một <em>Thuật ngữ</em> <code>&lt;dt&gt;</code> đi kèm lời <em>Giải thích</em> <code>&lt;dd&gt;</code>)."
    },
    sections: [
      {
        heading: "1. So sánh trực quan 3 loại danh sách trong HTML",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Loại danh sách</th><th>Thẻ cha</th><th>Thẻ mục con</th><th>Ví dụ thực tế</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Không có thứ tự</strong> (Unordered)</td>
                  <td><code>&lt;ul&gt;...&lt;/ul&gt;</code></td>
                  <td><code>&lt;li&gt;</code> (List Item)</td>
                  <td>Menu điều hướng web, danh sách tính năng, nguyên liệu món ăn.</td>
                </tr>
                <tr>
                  <td><strong>Có thứ tự</strong> (Ordered)</td>
                  <td><code>&lt;ol&gt;...&lt;/ol&gt;</code></td>
                  <td><code>&lt;li&gt;</code> (List Item)</td>
                  <td>Các bước cài đặt, top 5 phim hay, quy trình hướng dẫn.</td>
                </tr>
                <tr>
                  <td><strong>Danh sách mô tả</strong> (Description)</td>
                  <td><code>&lt;dl&gt;...&lt;/dl&gt;</code></td>
                  <td><code>&lt;dt&gt;</code> (Thuật ngữ) &amp; <code>&lt;dd&gt;</code> (Mô tả)</td>
                  <td>Bảng giải thích thuật ngữ, cặp Câu hỏi – Trả lời (FAQ), thông số sản phẩm.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Thuộc tính hữu ích của <ol> và Cách lồng danh sách ĐÚNG",
        html: `
          <p>Với danh sách có thứ tự <code>&lt;ol&gt;</code>, bạn có thể điều khiển kiểu ký hiệu bằng <code>type</code> và số bắt đầu bằng <code>start</code>:</p>
          <ul>
            <li><code>type="1"</code> (mặc định: 1, 2, 3...) | <code>type="A"</code> (A, B, C...) | <code>type="a"</code> (a, b, c...) | <code>type="I"</code> (I, II, III...) | <code>type="i"</code> (i, ii, iii...)</li>
            <li><code>start="5"</code>: Bắt đầu đếm từ số 5 (hoặc chữ E nếu dùng <code>type="A"</code>).</li>
            <li><code>reversed</code>: Đếm ngược từ lớn xuống nhỏ (ví dụ Top 3, 2, 1).</li>
          </ul>
          <h3>Kỹ thuật Lồng danh sách nhiều cấp (Nested List)</h3>
          <p>Quy tắc cực kỳ quan trọng: <strong>Danh sách con (<code>&lt;ul&gt;</code> hoặc <code>&lt;ol&gt;</code>) phải nằm BÊN TRONG một thẻ <code>&lt;li&gt;</code></strong> của danh sách cha (trước thẻ <code>&lt;/li&gt;</code> đóng), chứ không đặt lơ lửng ngang hàng với <code>&lt;li&gt;</code>!</p>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ danh sách lồng nhau chuẩn W3C</span></div>
            <pre><span class="tok-tag">&lt;ul&gt;</span>
  <span class="tok-tag">&lt;li&gt;</span>Lập trình Frontend
    <span class="tok-tag">&lt;ol</span> <span class="tok-attr">type</span>=<span class="tok-val">"A"</span><span class="tok-tag">&gt;</span>
      <span class="tok-tag">&lt;li&gt;</span>HTML (Cấu trúc)<span class="tok-tag">&lt;/li&gt;</span>
      <span class="tok-tag">&lt;li&gt;</span>CSS (Giao diện)<span class="tok-tag">&lt;/li&gt;</span>
    <span class="tok-tag">&lt;/ol&gt;</span>
  <span class="tok-tag">&lt;/li&gt;</span> <span class="tok-comment">&lt;!-- Chú ý: &lt;/li&gt; đóng SAU danh sách con! --&gt;</span>
  <span class="tok-tag">&lt;li&gt;</span>Lập trình Backend<span class="tok-tag">&lt;/li&gt;</span>
<span class="tok-tag">&lt;/ul&gt;</span></pre>
          </div>
        `
      }
    ],
    labId: "lab-7",
    mistakes: {
      wrongTitle: "❌ Sai: Đặt <ul> con bên ngoài <li>",
      wrongHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.82rem;">&lt;ul&gt;
  &lt;li&gt;Đồ uống&lt;/li&gt;
  &lt;ul&gt;&lt;li&gt;Trà đào&lt;/li&gt;&lt;/ul&gt; &lt;!-- SAI chuẩn! --&gt;
&lt;/ul&gt;</pre>`,
      rightTitle: "✅ Đúng: <ul> con nằm trọn trong <li> cha",
      rightHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.82rem;">&lt;ul&gt;
  &lt;li&gt;Đồ uống
    &lt;ul&gt;&lt;li&gt;Trà đào&lt;/li&gt;&lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</pre>`
    },
    exercises: {
      quiz: [
        {
          q: "Khi trình bày '5 bước pha cà phê phin ngon', loại danh sách nào phù hợp nhất về bản chất?",
          options: [
            "<ul> vì không quan trọng thứ tự",
            "<ol> vì các bước cần thực hiện theo đúng trình tự 1 → 5",
            "<dl> vì đây là định nghĩa từ điển",
            "Dùng 5 thẻ <p> tự gõ số 1. 2. 3. bằng tay"
          ],
          answer: 1,
          explain: "Khi thứ tự các mục có ý nghĩa (bước làm, xếp hạng), luôn dùng <ol> (Ordered List). Nếu chèn thêm bước ở giữa, HTML tự động đánh lại số cho bạn!"
        },
        {
          q: "Trong danh sách mô tả <dl>, cặp thẻ <dt> và <dd> lần lượt có ý nghĩa gì?",
          options: [
            "<dt> là tiêu đề bảng, <dd> là ô dữ liệu",
            "<dt> (Description Term) là tên thuật ngữ; <dd> (Description Details) là phần giải thích cho thuật ngữ đó",
            "<dt> là ngày tháng, <dd> là đường dẫn",
            "Cả hai giống hệt thẻ <li>"
          ],
          answer: 1,
          explain: "Nhớ mẹo: dt = Term (thuật ngữ), dd = Definition/Details (định nghĩa/mô tả)."
        },
        {
          q: "Thuộc tính nào làm danh sách <ol> đánh số bằng chữ số La Mã viết hoa (I, II, III) và bắt đầu từ III?",
          options: [
            "<ol style='I' begin='3'>",
            "<ol type='I' start='3'>",
            "<ol kind='roman' from='3'>",
            "<ul type='I' start='3'>"
          ],
          answer: 1,
          explain: "Thuộc tính type='I' chọn chữ số La Mã hoa và start='3' (luôn nhập số nguyên) để bắt đầu từ mục thứ 3 (III)."
        },
        {
          q: "Quy tắc chuẩn HTML khi tạo danh sách lồng nhau (danh sách con nằm trong danh sách cha) là gì?",
          options: [
            "Đặt thẻ <ul> con nằm bên ngoài thẻ <li> của cha",
            "Đặt thẻ <ul> hoặc <ol> con nằm BÊN TRONG cặp thẻ <li>...</li> của mục cha",
            "Không được phép lồng <ol> vào trong <ul>",
            "Chỉ được lồng tối đa 1 mục <li>"
          ],
          answer: 1,
          explain: "Con trực tiếp duy nhất hợp lệ của <ul>/<ol> là <li>. Vì vậy danh sách con phải đặt bên trong <li> tương ứng."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thành một danh sách có thứ tự bằng chữ cái hoa bắt đầu từ B, và một danh sách mô tả ngắn:",
        template: `<{{0}} type="A" {{1}}="2">
  <{{2}}>Học cấu trúc danh sách</li>
  <li>Thực hành tạo bảng</li>
</ol>

<{{3}}>
  <{{4}}>HTML</dt>
  <{{5}}>Ngôn ngữ đánh dấu siêu văn bản</dd>
</dl>`,
        blanks: [
          { answers: ["ol"], placeholder: "ds thứ tự" },
          { answers: ["start"], placeholder: "bắt đầu" },
          { answers: ["li"], placeholder: "mục" },
          { answers: ["dl"], placeholder: "ds mô tả" },
          { answers: ["dt"], placeholder: "thuật ngữ" },
          { answers: ["dd"], placeholder: "giải thích" }
        ],
        wordBank: ["ol", "start", "li", "dl", "dt", "dd"]
      },
      codeChallenge: {
        prompt: "Hãy tạo trọn bộ 3 loại danh sách trong cùng trang: (1) Một <code>&lt;ul&gt;</code> liệt kê ít nhất 2 sở thích; (2) Một <code>&lt;ol type=\"I\"&gt;</code> liệt kê ít nhất 2 bước học tập; (3) Một danh sách mô tả <code>&lt;dl&gt;</code> có ít nhất 1 cặp <code>&lt;dt&gt;</code> và <code>&lt;dd&gt;</code>.",
        starter: `<h3>Sở thích</h3>
<ul>
  
</ul>

<h3>Lộ trình học</h3>
<ol type="I">
  
</ol>

<h3>Thuật ngữ</h3>
<dl>
  
</dl>`,
        solution: `<h3>Sở thích</h3>
<ul>
  <li>Đọc sách công nghệ</li>
  <li>Thiết kế giao diện web</li>
</ul>

<h3>Lộ trình học</h3>
<ol type="I">
  <li>Nắm vững bản chất HTML</li>
  <li>Thực hành tạo bố cục với CSS</li>
</ol>

<h3>Thuật ngữ</h3>
<dl>
  <dt>Browser</dt>
  <dd>Trình duyệt web dùng để đọc và hiển thị tệp HTML.</dd>
</dl>`,
        hint: "Thêm ít nhất 2 thẻ <li> trong <ul>, 2 thẻ <li> trong <ol type=\"I\">, và cặp <dt>...</dt> + <dd>...</dd> trong <dl>.",
        checks: [
          { label: "Có danh sách không thứ tự <ul> với ít nhất 2 mục <li>", test: (doc) => doc.querySelectorAll("ul > li").length >= 2 },
          { label: "Có danh sách có thứ tự <ol type=\"I\"> với ít nhất 2 mục <li>", test: (doc) => !!(doc.querySelector("ol[type='I']") && doc.querySelectorAll("ol[type='I'] > li").length >= 2) },
          { label: "Có danh sách mô tả <dl> chứa cả <dt> và <dd>", test: (doc) => !!(doc.querySelector("dl dt") && doc.querySelector("dl dd")) }
        ]
      },
      puzzle: {
        type: "order",
        title: "🧩 Ráp danh sách lồng nhau đúng chuẩn W3C",
        prompt: "Sắp xếp các dòng sau thành một danh sách lồng nhau hợp lệ (thực đơn gồm mục 'Đồ uống' có 2 món con):",
        correctOrder: [
          "<ul>",
          "  <li>Đồ uống",
          "    <ul>",
          "      <li>Cà phê sữa</li>",
          "      <li>Trà chanh</li>",
          "    </ul>",
          "  </li>",
          "</ul>"
        ]
      }
    }
  },

  // =======================================================
  // BÀI 8: THIẾT LẬP BẢNG (TABLES — TRỰC QUAN & CHUYÊN SÂU)
  // =======================================================
  {
    id: 8,
    phase: "Phần III: Bố cục Dữ liệu & Kết nối Web",
    shortTitle: "Thiết lập bảng & Gộp ô",
    title: "Bài 8: Thiết lập Bảng (Table) — Học Trực Quan, Xóa Tan Nỗi Sợ Colspan & Rowspan",
    duration: "22 phút",
    difficulty: "Chuyên sâu",
    summary: "Hiểu tư duy xây bảng theo từng HÀNG (Row-first), phân vùng ngữ nghĩa thead/tbody/tfoot, và công thức vàng làm chủ gộp cột (colspan) & gộp hàng (rowspan) 100% không nhầm lẫn.",
    objectives: [
      "Tư duy đúng bản chất HTML Table: luôn xây từng HÀNG <tr> trước, rồi mới xếp các Ô <th>/<td> vào trong hàng",
      "Phân biệt chuẩn xác <table>, <caption>, <thead>, <tbody>, <tfoot>, <tr>, <th>, <td>",
      "Áp dụng được 'Quy tắc Bảo toàn Số Ô' cho colspan và rowspan không bao giờ lệch cột",
      "Định dạng bảng đẹp mắt với style (border [độ dày px] [kiểu viền] [màu viền], width, height) và phân biệt rõ cellpadding vs cellspacing"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI (BÍ QUYẾT KHÔNG BAO GIỜ NHẦM BẢNG)",
      title: "HTML không vẽ theo Cột — HTML xây bảng giống như xếp gạch TỪNG HÀNG MỘT từ trên xuống dưới!",
      body: "Hãy tưởng tượng bạn xếp khay cơm nhiều tầng:<br>1. Cả cái khay là <strong><code>&lt;table&gt;</code></strong>.<br>2. Mỗi hàng ngang là 1 thẻ <strong><code>&lt;tr&gt;</code></strong> (Table Row).<br>3. Bên trong mỗi hàng, bạn đặt từng ô: ô tiêu đề đậm căn giữa là <strong><code>&lt;th&gt;</code></strong> (Table Header), ô dữ liệu thường là <strong><code>&lt;td&gt;</code></strong> (Table Data).<br>👉 <em>Cột không có thẻ riêng để chứa chữ — Cột tự hình thành khi các hàng xếp thẳng ô với nhau!</em>"
    },
    sections: [
      {
        heading: "1. Bộ 8 thẻ vàng tạo nên một Bảng chuẩn chuyên nghiệp",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thẻ</th><th>Tên đầy đủ (Dễ nhớ)</th><th>Vai trò trực quan</th></tr>
              </thead>
              <tbody>
                <tr><td><code>&lt;table&gt;</code></td><td>Table</td><td>Khung bao bọc toàn bộ bảng.</td></tr>
                <tr><td><code>&lt;caption&gt;</code></td><td>Caption</td><td>Tên tiêu đề của bảng (đặt ngay dòng đầu tiên trong <code>&lt;table&gt;</code>).</td></tr>
                <tr><td><code>&lt;thead&gt;</code></td><td>Table Head</td><td>Khu vực phần <strong>đầu bảng</strong> (chứa các hàng tiêu đề cột).</td></tr>
                <tr><td><code>&lt;tbody&gt;</code></td><td>Table Body</td><td>Khu vực <strong>thân bảng</strong> (chứa các hàng dữ liệu chính).</td></tr>
                <tr><td><code>&lt;tfoot&gt;</code></td><td>Table Foot</td><td>Khu vực <strong>chân bảng</strong> (chứa hàng Tổng cộng, Trung bình).</td></tr>
                <tr><td><code>&lt;tr&gt;</code></td><td><strong>T</strong>able <strong>R</strong>ow</td><td><strong>1 Hàng ngang</strong>. Mọi ô phải nằm trong <code>&lt;tr&gt;</code>!</td></tr>
                <tr><td><code>&lt;th&gt;</code></td><td><strong>T</strong>able <strong>H</strong>eader</td><td><strong>Ô tiêu đề</strong> (mặc định tự in đậm và căn giữa).</td></tr>
                <tr><td><code>&lt;td&gt;</code></td><td><strong>T</strong>able <strong>D</strong>ata</td><td><strong>Ô dữ liệu</strong> thông thường (căn trái).</td></tr>
              </tbody>
            </table>
          </div>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ một bảng điểm chuẩn cấu trúc ngữ nghĩa</span></div>
            <pre><span class="tok-tag">&lt;table</span> <span class="tok-attr">border</span>=<span class="tok-val">"1"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;caption&gt;</span>Bảng điểm Học kỳ 1<span class="tok-tag">&lt;/caption&gt;</span>
  <span class="tok-tag">&lt;thead&gt;</span>
    <span class="tok-tag">&lt;tr&gt;</span>
      <span class="tok-tag">&lt;th&gt;</span>Môn học<span class="tok-tag">&lt;/th&gt;</span>
      <span class="tok-tag">&lt;th&gt;</span>Điểm<span class="tok-tag">&lt;/th&gt;</span>
    <span class="tok-tag">&lt;/tr&gt;</span>
  <span class="tok-tag">&lt;/thead&gt;</span>
  <span class="tok-tag">&lt;tbody&gt;</span>
    <span class="tok-tag">&lt;tr&gt;</span><span class="tok-tag">&lt;td&gt;</span>HTML Cơ bản<span class="tok-tag">&lt;/td&gt;</span><span class="tok-tag">&lt;td&gt;</span>9.5<span class="tok-tag">&lt;/td&gt;</span><span class="tok-tag">&lt;/tr&gt;</span>
    <span class="tok-tag">&lt;tr&gt;</span><span class="tok-tag">&lt;td&gt;</span>CSS Giao diện<span class="tok-tag">&lt;/td&gt;</span><span class="tok-tag">&lt;td&gt;</span>9.0<span class="tok-tag">&lt;/td&gt;</span><span class="tok-tag">&lt;/tr&gt;</span>
  <span class="tok-tag">&lt;/tbody&gt;</span>
  <span class="tok-tag">&lt;tfoot&gt;</span>
    <span class="tok-tag">&lt;tr&gt;</span><span class="tok-tag">&lt;th&gt;</span>Trung bình<span class="tok-tag">&lt;/th&gt;</span><span class="tok-tag">&lt;th&gt;</span>9.25<span class="tok-tag">&lt;/th&gt;</span><span class="tok-tag">&lt;/tr&gt;</span>
  <span class="tok-tag">&lt;/tfoot&gt;</span>
<span class="tok-tag">&lt;/table&gt;</span></pre>
          </div>
        `
      },
      {
        heading: "2. Giải mã Colspan & Rowspan bằng 'Quy Tắc Bảo Toàn Số Ô'",
        html: `
          <p>Đây là phần người mới hay thấy "xoắn não" nhất — nhưng chỉ cần nắm <strong>1 quy luật toán học đơn giản</strong>, bạn sẽ giải mọi bảng phức tạp trong 10 giây:</p>
          <ul>
            <li><strong><code>colspan="N"</code> (Gộp ngang N cột):</strong> Một ô <strong>ăn ngang</strong> sang phải chiếm chỗ của N cột trên <em>cùng hàng đó</em>.</li>
            <li><strong><code>rowspan="M"</code> (Gộp dọc M hàng):</strong> Một ô <strong>thò chân xuống dưới</strong> chiếm chỗ của M hàng liên tiếp.</li>
          </ul>
          <div class="callout tip">
            <strong>🏆 CÔNG THỨC VÀNG — QUY TẮC BẢO TOÀN SỐ Ô (Đếm chỗ ngồi):</strong><br>
            Giả sử bảng của bạn có <strong>3 cột</strong>. Vậy <strong>MỖI HÀNG <code>&lt;tr&gt;</code></strong> luôn phải có tổng số chỗ ngồi đúng bằng <strong>3</strong>!<br>
            • Nếu hàng đó có 1 ô <code>colspan="2"</code> (đã chiếm 2 chỗ) → Hàng đó chỉ được viết thêm <strong>1 ô nữa</strong> (2 + 1 = 3).<br>
            • Nếu hàng TRÊN có 1 ô <code>rowspan="2"</code> thò chân xuống hàng DƯỚI (chiếm sẵn 1 chỗ ở hàng dưới) → Hàng DƯỚI phải <strong>bớt đi 1 thẻ <code>&lt;td&gt;</code></strong> (chỉ viết 2 thẻ <code>&lt;td&gt;</code> thôi, vì 1 chỗ đã có chân của hàng trên ngồi sẵn rồi!).
          </div>
          <p>👇 Hãy bấm vào từng ô trong <strong>Phòng Thí Nghiệm Gộp Ô Trực Quan</strong> bên dưới — bạn sẽ thấy ngay ô "bóng ma" bị chiếm chỗ và dòng code tương ứng sáng lên!</p>
        `
      },
      {
        heading: "3. Định dạng Bảng với style (border, width, height) & cellpadding, cellspacing",
        html: `
          <p>Mặc định bảng HTML chưa có đường viền rõ ràng và các ô dính sát nhau. Để bảng đẹp, thoáng và đúng tỷ lệ, bạn cần nắm vững <strong>2 nhóm công cụ</strong> sau:</p>
          <h3>A. Thuộc tính <code>style</code> trong bảng (<code>border</code>, <code>width</code>, <code>height</code>)</h3>
          <p>Cú pháp vàng để kẻ viền bằng <code>style</code> gồm đúng <strong>3 thành phần cách nhau bởi dấu cách</strong>:</p>
          <div class="callout">
            <strong>📐 Công thức kẻ viền chuẩn:</strong> <code>border: [độ dày theo px] [kiểu viền] [màu viền];</code><br>
            • <strong>Độ dày:</strong> <code>1px</code>, <code>2px</code>, <code>3px</code>...<br>
            • <strong>Kiểu viền:</strong> <code>solid</code> (nét liền), <code>dashed</code> (nét đứt), <code>dotted</code> (nét chấm), <code>double</code> (nét đôi).<br>
            • <strong>Màu viền:</strong> <code>black</code>, <code>blue</code>, <code>#4f46e5</code>...<br>
            👉 Mẹo: thêm <code>border-collapse: collapse;</code> ở thẻ <code>&lt;table&gt;</code> để gộp 2 nét viền song song thành <strong>1 nét viền đơn sắc nét</strong>!
          </div>
          <ul>
            <li><strong><code>width</code> (Chiều rộng) &amp; <code>height</code> (Chiều cao):</strong> Đặt trong <code>style="width: 100%; height: 48px;"</code> cho toàn bộ <code>&lt;table&gt;</code> hoặc riêng từng hàng <code>&lt;tr&gt;</code> / từng ô <code>&lt;th&gt;</code>, <code>&lt;td&gt;</code> (dùng đơn vị <code>px</code> hoặc <code>%</code>).</li>
          </ul>
          <h3>B. Phân biệt bản chất <code>cellpadding</code> vs <code>cellspacing</code> (Không bao giờ nhầm!)</h3>
          <div class="callout tip">
            <strong>🖼️ Ẩn dụ Khung Tranh trên tường:</strong> Hãy tưởng tượng mỗi ô <code>&lt;td&gt;</code> là một <strong>khung tranh</strong>:<br>
            • <strong><code>cellpadding</code> (Khoảng đệm BÊN TRONG ô):</strong> Là khoảng lề trống <em>từ đường viền khung vào tới chữ bên trong</em> → giúp chữ "có không gian thở", không dính sát mép viền! (Trong CSS hiện đại là <code>padding</code>).<br>
            • <strong><code>cellspacing</code> (Khoảng cách GIỮA các ô):</strong> Là khe hở <em>nằm giữa 2 khung tranh cạnh nhau</em>! (Trong CSS hiện đại là <code>border-spacing</code>; lưu ý: nếu bật <code>border-collapse: collapse</code> thì khe hở giữa các ô sẽ gộp về 0).
          </div>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ kết hợp style (border, width, height) cùng cellpadding &amp; cellspacing</span></div>
            <pre><span class="tok-tag">&lt;table</span> <span class="tok-attr">cellpadding</span>=<span class="tok-val">"12"</span> <span class="tok-attr">cellspacing</span>=<span class="tok-val">"6"</span> <span class="tok-attr">style</span>=<span class="tok-val">"width: 100%; border: 2px solid #4f46e5;"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;tr</span> <span class="tok-attr">style</span>=<span class="tok-val">"height: 46px;"</span><span class="tok-tag">&gt;</span>
    <span class="tok-tag">&lt;th</span> <span class="tok-attr">style</span>=<span class="tok-val">"width: 40%; border: 1px dashed #0284c7;"</span><span class="tok-tag">&gt;</span>Môn học<span class="tok-tag">&lt;/th&gt;</span>
    <span class="tok-tag">&lt;th</span> <span class="tok-attr">style</span>=<span class="tok-val">"width: 60%; border: 1px dashed #0284c7;"</span><span class="tok-tag">&gt;</span>Điểm trung bình<span class="tok-tag">&lt;/th&gt;</span>
  <span class="tok-tag">&lt;/tr&gt;</span>
  <span class="tok-tag">&lt;tr</span> <span class="tok-attr">style</span>=<span class="tok-val">"height: 42px;"</span><span class="tok-tag">&gt;</span>
    <span class="tok-tag">&lt;td</span> <span class="tok-attr">style</span>=<span class="tok-val">"border: 1px solid #94a3b8;"</span><span class="tok-tag">&gt;</span>Tin học 12<span class="tok-tag">&lt;/td&gt;</span>
    <span class="tok-tag">&lt;td</span> <span class="tok-attr">style</span>=<span class="tok-val">"border: 1px solid #94a3b8;"</span><span class="tok-tag">&gt;</span>9.5<span class="tok-tag">&lt;/td&gt;</span>
  <span class="tok-tag">&lt;/tr&gt;</span>
<span class="tok-tag">&lt;/table&gt;</span></pre>
          </div>
          <p>👇 Hãy thử kéo thanh trượt <strong><code>border</code>, <code>width</code>, <code>height</code>, <code>cellpadding</code>, <code>cellspacing</code></strong> ngay ở <strong>Tab 2 trong Phòng Thí Nghiệm 8</strong> bên dưới để nhìn thấy trực quan từng pixel thay đổi!</p>
        `
      }
    ],
    labId: "lab-8",
    mistakes: {
      wrongTitle: "❌ Sai: Quên trừ ô bị rowspan chiếm chỗ",
      wrongHtml: "<p>Hàng 1 viết <code>&lt;td rowspan=\"2\"&gt;Sáng&lt;/td&gt;</code> cho bảng 3 cột, nhưng xuống Hàng 2 vẫn viết đủ 3 thẻ <code>&lt;td&gt;</code> → Hàng 2 thành <strong>4 ô</strong>, bị thòi ra ngoài lề rất xấu!</p>",
      rightTitle: "✅ Đúng: Luôn nhẩm tổng chỗ mỗi hàng",
      rightHtml: "<p>Vẽ nháp lưới 3 cột: Hàng 1 viết <code>rowspan=\"2\"</code> + 2 ô nữa (=3). Hàng 2 bị chiếm 1 chỗ từ trên xuống → chỉ viết <strong>2 thẻ <code>&lt;td&gt;</code></strong> (1 + 2 = 3). Không bao giờ lệch!</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Thứ tự lồng thẻ ĐÚNG từ ngoài vào trong của một bảng HTML cơ bản là gì?",
          options: [
            "<table> → <td> → <tr>",
            "<table> → <tr> → <th> hoặc <td>",
            "<tr> → <table> → <td>",
            "<table> → <col> → <td>"
          ],
          answer: 1,
          explain: "HTML xây bảng theo HÀNG: <table> chứa các hàng <tr>, và mỗi hàng <tr> chứa các ô tiêu đề <th> hoặc ô dữ liệu <td>."
        },
        {
          q: "Một bảng có tổng cộng 4 cột. Ở hàng chân bảng (<tfoot>), ô đầu tiên ghi 'Tổng cộng' dùng colspan='3'. Vậy hàng đó cần viết thêm bao nhiêu ô <td> nữa để bảng không bị lệch?",
          options: [
            "Viết thêm 3 ô <td>",
            "Viết thêm 4 ô <td>",
            "Viết thêm đúng 1 ô <td> (vì 3 + 1 = 4 cột)",
            "Không cần viết thêm ô nào"
          ],
          answer: 2,
          explain: "Áp dụng Quy tắc Bảo toàn Số Ô: bảng có 4 cột, colspan='3' đã chiếm 3 chỗ → chỉ cần thêm đúng 1 ô nữa để đủ 4!"
        },
        {
          q: "Một bảng có 3 cột. Ở Hàng 1, ô đầu tiên có thuộc tính rowspan='2'. Hỏi ở Hàng 2 (<tr> thứ hai), bạn chỉ nên viết bao nhiêu thẻ <td>?",
          options: [
            "3 thẻ <td> như bình thường",
            "Chỉ viết 2 thẻ <td> (vì 1 vị trí đã bị ô rowspan='2' từ Hàng 1 thò xuống chiếm chỗ)",
            "Chỉ viết 1 thẻ <td>",
            "Viết 4 thẻ <td>"
          ],
          answer: 1,
          explain: "Ô rowspan='2' ở Hàng 1 chiếm chỗ ở cả Hàng 1 lẫn Hàng 2. Vì vậy Hàng 2 đã có sẵn 1 chỗ ngồi bị chiếm, chỉ cần viết thêm 2 thẻ <td> nữa là đủ 3 cột!"
        },
        {
          q: "Sự khác biệt chính giữa thẻ <th> và thẻ <td> là gì?",
          options: [
            "<th> tạo hàng, <td> tạo cột",
            "<th> là ô tiêu đề (mặc định in đậm, căn giữa, có ngữ nghĩa đầu mục), còn <td> là ô dữ liệu thông thường",
            "<th> chỉ dùng được ở hàng cuối cùng",
            "<td> không chứa được số"
          ],
          answer: 1,
          explain: "<th> = Table Header (ô tiêu đề), <td> = Table Data (ô dữ liệu)."
        },
        {
          q: "Phân biệt ĐÚNG giữa thuộc tính cellpadding và cellspacing trong thẻ <table> là gì?",
          options: [
            "cellpadding chỉnh khoảng cách GIỮA các ô, còn cellspacing chỉnh độ dày đường viền",
            "cellpadding tạo khoảng đệm BÊN TRONG ô (từ viền ô tới chữ), còn cellspacing tạo khoảng cách GIỮA các ô cạnh nhau",
            "Cả hai đều dùng để gộp ô giống colspan và rowspan",
            "cellpadding dùng cho <th>, còn cellspacing dùng cho <td>"
          ],
          answer: 1,
          explain: "Nhớ mẹo: padding = lớp đệm BÊN TRONG hộp (từ viền tới chữ); spacing = khoảng cách GIỮA các hộp với nhau! Còn viền bảng dùng style=\"border: 2px solid blue;\"."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thành bảng 2 cột có tiêu đề bảng và hàng cuối gộp cả 2 cột lại thành 1 ô:",
        template: `<table border="1">
  <{{0}}>Lịch học tuần này</caption>
  <{{1}}>
    <{{2}}>
      <{{3}}>Thứ</th>
      <th>Môn học</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <{{4}}>Thứ 2</td>
      <td>HTML Bảng biểu</td>
    </tr>
    <tr>
      <td {{5}}="2">Nghỉ cuối tuần!</td>
    </tr>
  </tbody>
</table>`,
        blanks: [
          { answers: ["caption"], placeholder: "tên bảng" },
          { answers: ["thead"], placeholder: "đầu bảng" },
          { answers: ["tr"], placeholder: "hàng" },
          { answers: ["th"], placeholder: "ô tiêu đề" },
          { answers: ["td"], placeholder: "ô dữ liệu" },
          { answers: ["colspan"], placeholder: "gộp cột" }
        ],
        wordBank: ["caption", "thead", "tr", "th", "td", "colspan"]
      },
      codeChallenge: {
        prompt: "Hãy tạo một <strong>Bảng Thời Khóa Biểu 3 cột</strong> (Buổi | Thứ 2 | Thứ 3) sử dụng <code>&lt;table border=\"1\"&gt;</code>, có <code>&lt;caption&gt;</code>, có hàng tiêu đề dùng <code>&lt;th&gt;</code>, có ít nhất 1 ô dùng <code>rowspan=\"2\"</code> (ví dụ gộp 2 tiết Buổi Sáng) và 1 hàng cuối dùng <code>colspan=\"3\"</code> (ví dụ 'Nghỉ trưa').",
        starter: `<table border="1" style="border-collapse: collapse; width: 100%;">
  <caption>Thời khóa biểu mẫu</caption>
  <thead>
    <tr>
      <th>Buổi</th>
      <th>Thứ 2</th>
      <th>Thứ 3</th>
    </tr>
  </thead>
  <tbody>
    <!-- Hàng 1: dùng rowspan="2" cho ô Sáng -->
    
    <!-- Hàng 2: nhớ bớt 1 ô td vì ô Sáng đã chiếm chỗ! -->
    
    <!-- Hàng 3: gộp ngang 3 cột bằng colspan="3" -->
    
  </tbody>
</table>`,
        solution: `<table border="1" style="border-collapse: collapse; width: 100%;">
  <caption>Thời khóa biểu mẫu</caption>
  <thead>
    <tr>
      <th>Buổi</th>
      <th>Thứ 2</th>
      <th>Thứ 3</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2">Sáng</td>
      <td>Toán</td>
      <td>HTML</td>
    </tr>
    <tr>
      <td>Lý</td>
      <td>CSS</td>
    </tr>
    <tr>
      <td colspan="3" style="text-align:center;">Nghỉ trưa</td>
    </tr>
  </tbody>
</table>`,
        hint: "Hàng 1 trong tbody: 1 ô <td rowspan='2'>Sáng</td> + 2 ô môn học. Hàng 2: CHỈ 2 ô môn học. Hàng 3: 1 ô <td colspan='3'>Nghỉ trưa</td>.",
        checks: [
          { label: "Có thẻ <table> chứa <caption>", test: (doc) => !!(doc.querySelector("table caption") && doc.querySelector("table caption").textContent.trim()) },
          { label: "Có ít nhất 3 ô tiêu đề <th>", test: (doc) => doc.querySelectorAll("table th").length >= 3 },
          { label: "Có ít nhất 1 ô sử dụng rowspan=\"2\"", test: (doc) => !!doc.querySelector("table [rowspan='2']") },
          { label: "Có ít nhất 1 ô sử dụng colspan=\"3\"", test: (doc) => !!doc.querySelector("table [colspan='3']") },
          { label: "Số lượng ô cân đối (hàng đi sau rowspan='2' không bị dư cột)", test: (doc) => {
            const tbodyRows = [...doc.querySelectorAll("tbody tr")];
            if (tbodyRows.length < 3) return false;
            const r1 = tbodyRows[0];
            const r2 = tbodyRows[1];
            const r1HasRowspan = !!r1.querySelector("[rowspan='2']");
            const r2Cells = r2.querySelectorAll("td, th").length;
            return r1HasRowspan && r2Cells === 2;
          }}
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi bảng bị thòi cột do rowspan",
        prompt: "Bảng 2 cột dưới đây bị thòi thừa 1 ô ở hàng thứ hai vì người viết quên xóa ô đã bị <code>rowspan=\"2\"</code> chiếm chỗ. Hãy xóa đúng ô thừa để bảng vuông vắn 2 cột!",
        buggyCode: `<table border="1">
  <tr>
    <td rowspan="2">Nhóm A</td>
    <td>An</td>
  </tr>
  <tr>
    <td>Ô THỪA CẦN XÓA</td>
    <td>Bình</td>
  </tr>
</table>`,
        solution: `<table border="1">
  <tr>
    <td rowspan="2">Nhóm A</td>
    <td>An</td>
  </tr>
  <tr>
    <td>Bình</td>
  </tr>
</table>`,
        validate: (code) => {
          const parser = new DOMParser();
          const d = parser.parseFromString(code, "text/html");
          const rows = d.querySelectorAll("table tr");
          if (rows.length !== 2) return false;
          const r1HasSpan = !!rows[0].querySelector("[rowspan='2']");
          const r2Cells = rows[1].querySelectorAll("td, th");
          return r1HasSpan && r2Cells.length === 1 && !/THỪA/i.test(rows[1].textContent);
        },
        feedbackOk: "Chuẩn không cần chỉnh! Hàng 2 chỉ còn 1 thẻ <td> (Bình) ghép với ô rowspan='2' từ trên xuống = vừa khít 2 cột!",
        feedbackFail: "Hàng <tr> thứ hai chỉ được có DUY NHẤT 1 thẻ <td> (<td>Bình</td>) thôi, vì cột 1 đã có 'Nhóm A' chiếm rồi!"
      }
    }
  },

  // =======================================================
  // BÀI 9: TẠO LIÊN KẾT (LINKS & PATHS — TẤT CẢ TRƯỜNG HỢP)
  // =======================================================
  {
    id: 9,
    phase: "Phần III: Bố cục Dữ liệu & Kết nối Web",
    shortTitle: "Liên kết & Đường dẫn",
    title: "Bài 9: Tạo Liên kết — Siêu văn bản & Làm chủ mọi Đường dẫn",
    duration: "20 phút",
    difficulty: "Rất quan trọng",
    summary: "Hiểu bản chất Siêu văn bản, phân biệt đường dẫn Tuyệt đối và Tương đối, tạo liên kết ngoài, neo vị trí trong cùng trang (#id), và thành thạo TẤT CẢ các trường hợp đi vào/đi ra nhiều cấp thư mục.",
    objectives: [
      "Sử dụng chuẩn thẻ <a> với các thuộc tính href, target=\"_blank\", rel=\"noopener\", title",
      "Phân biệt rành mạch Đường dẫn Tuyệt đối (Absolute URL) và Đường dẫn Tương đối (Relative Path)",
      "Thành thạo MỌI trường hợp đường dẫn tương đối: cùng thư mục, dưới 1 cấp, dưới 2+ cấp, lên 1 cấp (../) và lên nhiều cấp (../../)",
      "Biết cách lồng hình ảnh (<img>) vào bên trong thẻ liên kết (<a>) để tạo ảnh bấm chuyển trang"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Đường dẫn Tuyệt đối là 'Địa chỉ GPS đầy đủ' — Đường dẫn Tương đối là 'Chỉ đường từ chỗ bạn đang đứng'",
      body: "• <strong>Đường dẫn Tuyệt đối</strong> (ví dụ <code>https://vi.wikipedia.org/wiki/HTML</code>): Dù bạn đang ở đâu trên Trái Đất cũng tìm ra chính xác. Dùng khi liên kết sang <strong>trang web khác</strong>.<br>• <strong>Đường dẫn Tương đối</strong> (ví dụ <code>bai-viet/html.html</code> hay <code>../index.html</code>): Chỉ đường tính từ <strong>chính tệp HTML hiện tại</strong>. Dùng cho các tệp trong <strong>cùng 1 dự án web</strong> để dù copy thư mục sang máy khác, mọi liên kết vẫn chạy mượt!"
    },
    sections: [
      {
        heading: "1. Thẻ <a> (Anchor) & Liên kết tới trang web khác",
        html: `
          <p>Chữ <strong>a</strong> viết tắt của <strong>Anchor</strong> (mỏ neo — nối hai tài liệu lại với nhau). Thuộc tính bắt buộc là <code>href</code> (Hypertext Reference — địa chỉ đích).</p>
          <div class="code-block">
            <div class="code-block-header"><span>Liên kết tới trang web bên ngoài (Đường dẫn Tuyệt đối)</span></div>
            <pre><span class="tok-comment">&lt;!-- Mở ngay trên tab hiện tại --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"https://www.google.com"</span><span class="tok-tag">&gt;</span>Truy cập Google<span class="tok-tag">&lt;/a&gt;</span>

<span class="tok-comment">&lt;!-- Mở sang TAB MỚI an toàn (khuyên dùng cho web ngoài) --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"https://developer.mozilla.org"</span> <span class="tok-attr">target</span>=<span class="tok-val">"_blank"</span> <span class="tok-attr">rel</span>=<span class="tok-val">"noopener noreferrer"</span> <span class="tok-attr">title</span>=<span class="tok-val">"Mở tài liệu MDN ở tab mới"</span><span class="tok-tag">&gt;</span>
  Tài liệu MDN Web Docs
<span class="tok-tag">&lt;/a&gt;</span>

<span class="tok-comment">&lt;!-- Liên kết đặc biệt: gửi Email và gọi điện thoại --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"mailto:hotro@htmllab.vn"</span><span class="tok-tag">&gt;</span>Gửi email hỗ trợ<span class="tok-tag">&lt;/a&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"tel:+84901234567"</span><span class="tok-tag">&gt;</span>Gọi hotline<span class="tok-tag">&lt;/a&gt;</span></pre>
          </div>
          <div class="callout warn">
            <strong>⚠️ Lưu ý bắt buộc với Đường dẫn Tuyệt đối:</strong> Phải luôn có giao thức <code>https://</code> (hoặc <code>http://</code>) ở đầu! Nếu bạn viết thiếu thành <code>href="google.com"</code>, trình duyệt sẽ tưởng bạn đang tìm một tệp tên <code>google.com</code> trong thư mục máy bạn và báo lỗi 404!
          </div>
        `
      },
      {
        heading: "2. Liên kết tới vị trí khác trong CÙNG 1 trang (Bookmark / Neo #id)",
        html: `
          <p>Với trang web dài (như Wikipedia hay bài viết có Mục lục), bạn có thể bấm vào mục lục để cuộn thẳng tới một đoạn cụ thể trong trang bằng 2 bước:</p>
          <ol>
            <li><strong>Bước 1 — Đóng cọc đánh dấu đích đến</strong> bằng thuộc tính <code>id="ten-neo"</code>.</li>
            <li><strong>Bước 2 — Tạo liên kết nhảy tới cọc đó</strong> bằng dấu thăng <code>#</code>: <code>href="#ten-neo"</code>.</li>
          </ol>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ tạo Mục lục nhảy vị trí trong cùng trang</span></div>
            <pre><span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"#chuong-3"</span><span class="tok-tag">&gt;</span>Nhảy nhanh đến Chương 3 ↓<span class="tok-tag">&lt;/a&gt;</span>
...
<span class="tok-tag">&lt;h2</span> <span class="tok-attr">id</span>=<span class="tok-val">"chuong-3"</span><span class="tok-tag">&gt;</span>Chương 3: Tổng kết<span class="tok-tag">&lt;/h2&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"#top"</span><span class="tok-tag">&gt;</span>Quay về đầu trang ↑<span class="tok-tag">&lt;/a&gt;</span></pre>
          </div>
        `
      },
      {
        heading: "3. TẤT CẢ các trường hợp Đường dẫn Tương đối trong cùng 1 Website",
        html: `
          <p>Giả sử dự án web của bạn có cây thư mục như sau: thư mục gốc chứa <code>index.html</code>, <code>gioi-thieu.html</code>, thư mục <code>bai-viet/</code> (bên trong có <code>html-co-ban.html</code> và thư mục con <code>nang-cao/duong-dan.html</code>), và thư mục <code>tai-nguyen/hinh-anh/logo.png</code>.</p>
          <p>Chỉ cần nhớ <strong>2 ký hiệu duy nhất</strong> là đi được khắp mọi thư mục:</p>
          <ul>
            <li><code>tên-thư-mục/</code> → <strong>Đi XUỐNG 1 cấp</strong> vào trong thư mục con (dùng dấu gạch chéo xuôi <code>/</code>, KHÔNG dùng <code>\</code> của Windows!).</li>
            <li><code>../</code> → <strong>Đi LÊN 1 cấp</strong> ra thư mục cha bao ngoài (muốn lên 2 cấp thì viết <code>../../</code>, lên 3 cấp là <code>../../../</code>).</li>
          </ul>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Trường hợp</th><th>Đang đứng ở</th><th>Muốn đi tới</th><th>Đường dẫn tương đối chuẩn</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>TH1: Cùng thư mục</strong></td>
                  <td><code>index.html</code></td>
                  <td><code>gioi-thieu.html</code></td>
                  <td><code>href="gioi-thieu.html"</code> (hoặc <code>./gioi-thieu.html</code>)</td>
                </tr>
                <tr>
                  <td><strong>TH2: Thư mục con (dưới 1 cấp)</strong></td>
                  <td><code>index.html</code></td>
                  <td><code>bai-viet/html-co-ban.html</code></td>
                  <td><code>href="bai-viet/html-co-ban.html"</code></td>
                </tr>
                <tr>
                  <td><strong>TH3: Thư mục con (dưới 2 cấp / nhiều cấp)</strong></td>
                  <td><code>index.html</code></td>
                  <td><code>bai-viet/nang-cao/duong-dan.html</code></td>
                  <td><code>href="bai-viet/nang-cao/duong-dan.html"</code></td>
                </tr>
                <tr>
                  <td><strong>TH4: Đi ngược lên thư mục cha (trên 1 cấp)</strong></td>
                  <td><code>bai-viet/html-co-ban.html</code></td>
                  <td><code>index.html</code></td>
                  <td><code>href="../index.html"</code></td>
                </tr>
                <tr>
                  <td><strong>TH5: Đi ngược lên 2+ cấp (hoặc sang nhánh khác)</strong></td>
                  <td><code>bai-viet/nang-cao/duong-dan.html</code></td>
                  <td><code>index.html</code> hoặc <code>tai-nguyen/hinh-anh/logo.png</code></td>
                  <td><code>href="../../index.html"</code><br><code>href="../../tai-nguyen/hinh-anh/logo.png"</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>👇 Trải nghiệm ngay <strong>Bản Đồ Đường Dẫn Tương Tác</strong> bên dưới — bấm chọn tệp xuất phát và tệp đích để xem từng bước đi lên/xuống thư mục!</p>
        `
      },
      {
        heading: "4. Lồng hình ảnh (<img>) vào thẻ liên kết (<a>) — Biến Ảnh thành Nút bấm!",
        html: `
          <p>Bạn có để ý trên mọi trang web (YouTube, Shopee, 12/26 Lab...), bấm vào <strong>Logo</strong> là quay về trang chủ, bấm vào <strong>ảnh sản phẩm</strong> là mở trang chi tiết không? Bí quyết cực kỳ đơn giản — áp dụng đúng quy tắc <strong>lồng phần tử</strong> ở Bài 2: <strong>đặt thẻ <code>&lt;img&gt;</code> nằm trọn bên trong cặp thẻ <code>&lt;a&gt;...&lt;/a&gt;</code></strong> thay cho phần chữ!</p>
          <div class="code-block">
            <div class="code-block-header"><span>Cấu trúc chuẩn lồng &lt;img&gt; bên trong &lt;a&gt;</span></div>
            <pre><span class="tok-comment">&lt;!-- 1. Logo bấm vào quay về trang chủ (đường dẫn tương đối) --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"index.html"</span> <span class="tok-attr">title</span>=<span class="tok-val">"Quay về Trang chủ 12/26 Lab"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;img</span> <span class="tok-attr">src</span>=<span class="tok-val">"images/logo.png"</span> <span class="tok-attr">alt</span>=<span class="tok-val">"Về trang chủ 12/26 Lab"</span> <span class="tok-attr">width</span>=<span class="tok-val">"120"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;/a&gt;</span>

<span class="tok-comment">&lt;!-- 2. Ảnh banner mở trang web ngoài ở tab mới --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"https://vi.wikipedia.org"</span> <span class="tok-attr">target</span>=<span class="tok-val">"_blank"</span> <span class="tok-attr">rel</span>=<span class="tok-val">"noopener"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;img</span> <span class="tok-attr">src</span>=<span class="tok-val">"images/wiki-banner.jpg"</span> <span class="tok-attr">alt</span>=<span class="tok-val">"Mở bách khoa toàn thư Wikipedia"</span> <span class="tok-attr">width</span>=<span class="tok-val">"240"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;/a&gt;</span></pre>
          </div>
          <div class="callout tip">
            <strong>💡 3 Điểm bản chất cần nhớ khi lồng <code>&lt;img&gt;</code> trong <code>&lt;a&gt;</code>:</strong><br>
            1. Thẻ <code>&lt;a&gt;</code> bọc ngoài giữ <code>href</code> (trang đích khi bấm); thẻ <code>&lt;img&gt;</code> nằm trong giữ <code>src</code> (đường dẫn tệp ảnh). <strong>Không bao giờ viết lẫn lộn!</strong><br>
            2. Thuộc tính <code>alt</code> của ảnh lúc này nên mô tả <strong>hành động/đích đến</strong> (ví dụ <code>alt="Về trang chủ"</code>) để người khiếm thị biết bấm vào ảnh sẽ đi đâu.<br>
            3. Nhớ đóng đầy đủ thẻ <code>&lt;/a&gt;</code> ngay sau <code>&lt;img&gt;</code> — nếu quên, toàn bộ văn bản phía dưới trang sẽ biến thành liên kết hết!
          </div>
          <p>👇 Chuyển sang <strong>Tab 2 trong Phòng Thí Nghiệm 9</strong> bên dưới để tự tay dựng và bấm thử các mẫu ảnh lồng trong liên kết!</p>
        `
      }
    ],
    labId: "lab-9",
    mistakes: {
      wrongTitle: "❌ 3 Sai lầm kinh điển về đường dẫn",
      wrongHtml: `<p>1. Dùng đường dẫn ổ đĩa Windows: <code>href="C:\\Users\\Desktop\\a.html"</code> → Sang máy khác chết 100%!<br>2. Dùng dấu gạch chéo ngược <code>\\</code> thay vì <code>/</code>.<br>3. Quên <code>https://</code> khi trỏ tới web ngoài.</p>`,
      rightTitle: "✅ Quy tắc vàng an toàn tuyệt đối",
      rightHtml: "<p>1. Nội bộ web → luôn dùng <strong>đường dẫn tương đối</strong> với dấu gạch chéo xuôi <code>/</code>.<br>2. Web ngoài → luôn bắt đầu bằng <code>https://</code> kèm <code>target=\"_blank\"</code>.</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Bạn đang viết code trong tệp `index.html` ở thư mục gốc. Muốn liên kết tới tệp `bai1.html` nằm trong thư mục `khoa-hoc/html/` (dưới 2 cấp), bạn viết href thế nào?",
          options: [
            "href='bai1.html'",
            "href='khoa-hoc/html/bai1.html'",
            "href='../../bai1.html'",
            "href='C:\\khoa-hoc\\html\\bai1.html'"
          ],
          answer: 1,
          explain: "Từ thư mục gốc đi xuống 2 cấp thư mục con: đi qua `khoa-hoc/` rồi vào `html/` rồi tới `bai1.html` -> `khoa-hoc/html/bai1.html`."
        },
        {
          q: "Ngược lại, bạn đang đứng trong tệp `khoa-hoc/html/bai1.html` và muốn tạo nút 'Về Trang Chủ' trỏ về `index.html` ở thư mục gốc (phía trên 2 cấp). Đường dẫn ĐÚNG là gì?",
          options: [
            "href='index.html'",
            "href='../index.html'",
            "href='../../index.html'",
            "href='khoa-hoc/index.html'"
          ],
          answer: 2,
          explain: "Mỗi `../` đi lên 1 cấp thư mục. Lên khỏi `html/` là 1 lần `../`, lên khỏi `khoa-hoc/` là lần `../` thứ hai → `../../index.html`."
        },
        {
          q: "Thuộc tính nào giúp liên kết mở trang web đích ở một TAB MỚI thay vì ghi đè tab hiện tại?",
          options: [
            "open='new'",
            "target='_blank'",
            "tab='new'",
            "href='new-tab'"
          ],
          answer: 1,
          explain: "target='_blank' mở trang đích ở tab mới (nên đi kèm rel='noopener noreferrer' để tăng bảo mật)."
        },
        {
          q: "Để khi bấm vào liên kết, trang web tự cuộn xuống thẻ `<h2 id='lien-he'>Liên hệ</h2>` nằm phía dưới trong CÙNG trang đó, bạn viết thẻ <a> thế nào?",
          options: [
            "<a href='lien-he'>Đi tới Liên hệ</a>",
            "<a href='#lien-he'>Đi tới Liên hệ</a>",
            "<a id='lien-he'>Đi tới Liên hệ</a>",
            "<a href='.lien-he'>Đi tới Liên hệ</a>"
          ],
          answer: 1,
          explain: "Để nhảy đến một phần tử có `id='lien-he'` trong cùng trang, ta dùng dấu thăng `#` trước tên id: `href='#lien-he'`."
        },
        {
          q: "Đoạn mã nào lồng hình ảnh <img> vào thẻ liên kết <a> ĐÚNG chuẩn để khi bấm vào logo sẽ quay về index.html?",
          options: [
            "<img src='logo.png' href='index.html'>",
            "<a href='index.html'><img src='logo.png' alt='Về trang chủ'></a>",
            "<a src='logo.png'><img href='index.html'></a>",
            "<img src='logo.png'><a href='index.html'></a></img>"
          ],
          answer: 1,
          explain: "Thẻ <a> bọc bên ngoài mang href='index.html'; thẻ rỗng <img> nằm bên trong mang src='logo.png' và alt mô tả đích đến, cuối cùng đóng </a>."
        }
      ],
      fillBlank: {
        prompt: "Điền đúng đường dẫn và thuộc tính cho 4 tình huống liên kết thực tế sau:",
        template: `<!-- 1. Mở Google ở tab mới -->
<a href="{{0}}://www.google.com" {{1}}="_blank">Google</a>

<!-- 2. Nhảy xuống mục có id="lien-he" trong cùng trang -->
<a href="{{2}}lien-he">Xem phần Liên hệ</a>

<!-- 3. Từ tệp pages/news/tin1.html quay về index.html ở gốc (lên 2 cấp) -->
<a href="{{3}}index.html">Về trang chủ</a>`,
        blanks: [
          { answers: ["https", "http"], placeholder: "giao thức" },
          { answers: ["target"], placeholder: "mở tab" },
          { answers: ["#"], placeholder: "ký hiệu neo" },
          { answers: ["../../"], placeholder: "lên 2 cấp" }
        ],
        wordBank: ["https", "target", "#", "../../"]
      },
      codeChallenge: {
        prompt: "Hãy tạo 3 liên kết chuẩn xác: (1) Một liên kết ngoài mở ở tab mới (<code>href</code> bắt đầu bằng <code>https://</code> và có <code>target=\"_blank\"</code>); (2) Một liên kết tương đối xuống thư mục con 2 cấp <code>pages/docs/guide.html</code>; (3) Một liên kết neo <code>href=\"#phan-cuoi\"</code> nối tới một thẻ <code>&lt;h2 id=\"phan-cuoi\"&gt;</code> bên dưới.",
        starter: `<!-- 1. Liên kết ngoài mở tab mới -->

<!-- 2. Liên kết tương đối dưới 2 cấp thư mục -->

<!-- 3. Liên kết neo trong cùng trang -->

<h2 id="phan-cuoi">Phần cuối trang</h2>`,
        solution: `<p><a href="https://developer.mozilla.org" target="_blank" rel="noopener">Mở MDN ở tab mới</a></p>
<p><a href="pages/docs/guide.html">Xem tài liệu hướng dẫn</a></p>
<p><a href="#phan-cuoi">Nhảy xuống phần cuối ↓</a></p>

<h2 id="phan-cuoi">Phần cuối trang</h2>`,
        hint: "Đảm bảo 3 thẻ <a> có đúng 3 loại href: bắt đầu bằng https:// kèm target=\"_blank\", đúng đường dẫn pages/docs/guide.html, và #phan-cuoi.",
        checks: [
          { label: "Có liên kết tuyệt đối (https://...) mở tab mới bằng target=\"_blank\"", test: (doc) => {
            return [...doc.querySelectorAll("a")].some(a => /^https?:\/\//i.test(a.getAttribute("href") || "") && a.getAttribute("target") === "_blank");
          }},
          { label: "Có liên kết tương đối trỏ tới pages/docs/guide.html", test: (doc) => {
            return [...doc.querySelectorAll("a")].some(a => (a.getAttribute("href") || "").trim() === "pages/docs/guide.html");
          }},
          { label: "Có liên kết neo href=\"#phan-cuoi\" khớp với phần tử id=\"phan-cuoi\"", test: (doc) => {
            return !!doc.querySelector("a[href='#phan-cuoi']") && !!doc.querySelector("#phan-cuoi");
          }}
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi đường dẫn liên kết",
        prompt: "Đoạn mã sau có 3 lỗi đường dẫn phổ biến: (1) thiếu https://, (2) dùng gạch chéo ngược \\ của Windows, (3) thiếu dấu # cho liên kết neo. Hãy sửa hết cả 3!",
        buggyCode: `<a href="wikipedia.org">Wikipedia</a>
<a href="docs\\bai1.html">Bài 1</a>
<a href="ket-luan">Đi tới kết luận</a>
<h2 id="ket-luan">Kết luận</h2>`,
        solution: `<a href="https://wikipedia.org">Wikipedia</a>
<a href="docs/bai1.html">Bài 1</a>
<a href="#ket-luan">Đi tới kết luận</a>
<h2 id="ket-luan">Kết luận</h2>`,
        validate: (code) => {
          const parser = new DOMParser();
          const d = parser.parseFromString(code, "text/html");
          const links = [...d.querySelectorAll("a")].map(a => a.getAttribute("href") || "");
          return links.some(h => /^https?:\/\/.*wikipedia\.org/i.test(h)) &&
                 links.some(h => h === "docs/bai1.html") &&
                 links.some(h => h === "#ket-luan");
        },
        feedbackOk: "Xuất sắc! Bạn đã sửa sạch 3 lỗi: thêm https://, đổi \\ thành /, và thêm # cho liên kết neo!",
        feedbackFail: "Kiểm tra lại cả 3 thẻ <a>: (1) có https:// chưa? (2) đã đổi docs\\bai1.html thành docs/bai1.html chưa? (3) đã đổi ket-luan thành #ket-luan chưa?"
      }
    }
  },

  // =======================================================
  // BÀI 10: CHÈN ẢNH, VIDEO, ÂM THANH, KHUNG NỘI TUYẾN (THIẾT KẾ LẠI TOÀN DIỆN)
  // =======================================================
  {
    id: 10,
    phase: "Phần IV: Đa phương tiện & Thực chiến",
    shortTitle: "Ảnh, Video, Âm thanh, Iframe",
    title: "Bài 10: Chèn Ảnh, Video, Âm thanh & Khung nội tuyến (Iframe)",
    duration: "22 phút",
    difficulty: "Thực chiến",
    summary: "Làm chủ toàn diện 4 nhóm đa phương tiện cốt lõi của HTML5: Hình ảnh (<img> & <figure>), Video (<video>), Âm thanh (<audio>) và Khung nội tuyến (<iframe>) theo tư duy bản chất, kèm Xưởng Đa Phương Tiện 4-trong-1 trực tiếp.",
    objectives: [
      "Hiểu bản chất cơ chế nhúng tài nguyên ngoài qua thuộc tính src (phân biệt rạch ròi src vs href)",
      "Chèn hình ảnh chuẩn bằng <img> (src, alt, width/height giữ đúng tỷ lệ, loading='lazy') kết hợp <figure>/<figcaption>",
      "Làm chủ trình phát <video> và <audio> với <source>, controls, poster, muted, loop, autoplay đúng quy tắc trình duyệt",
      "Sử dụng <iframe> để nhúng trang web, YouTube Embed, và kết hợp id/name của <iframe> với target của thẻ <a> để đổi trang ngay trong khung!"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI (KHÔNG BAO GIỜ NHẦM)",
      title: "Tệp HTML luôn siêu nhẹ vì nó KHÔNG 'chứa' ảnh hay video — nó chỉ mở 4 loại 'Ô Cửa Sổ' nối tới tệp gốc!",
      body: "Khi bạn mở một trang báo mạng đầy ảnh và video, tệp <code>index.html</code> thực ra chỉ nặng vài KB chữ thuần túy. 4 thẻ <strong><code>&lt;img&gt;</code></strong> (khung ảnh), <strong><code>&lt;audio&gt;</code></strong> (máy nghe nhạc), <strong><code>&lt;video&gt;</code></strong> (màn hình TV) và <strong><code>&lt;iframe&gt;</code></strong> (ô cửa kính nhìn sang một trang web khác) đều dùng chung 1 thuộc tính cốt lõi là <strong><code>src</code> (Source — nguồn)</strong> để kéo tài nguyên về chiếu trực tiếp lên trang!"
    },
    sections: [
      {
        heading: "1. Bản đồ Tổng quan 4 Thẻ Đa phương tiện & Phân biệt src vs href",
        html: `
          <div class="media-overview-grid">
            <div class="media-card-mini">
              <div class="media-card-icon">🖼️</div>
              <h4>Hình ảnh <code>&lt;img&gt;</code></h4>
              <p><strong>Phần tử rỗng</strong> (không có thẻ đóng). Bắt buộc có <code>src</code> + <code>alt</code>. Định dạng phổ biến: JPG, PNG, WebP, SVG.</p>
            </div>
            <div class="media-card-mini">
              <div class="media-card-icon">🎬</div>
              <h4>Video <code>&lt;video&gt;</code></h4>
              <p><strong>Có thẻ đóng</strong> <code>&lt;/video&gt;</code>. Luôn nhớ <code>controls</code> để hiện nút Play. Nên dùng chuẩn <code>.mp4</code> + <code>poster</code>.</p>
            </div>
            <div class="media-card-mini">
              <div class="media-card-icon">🎵</div>
              <h4>Âm thanh <code>&lt;audio&gt;</code></h4>
              <p><strong>Có thẻ đóng</strong> <code>&lt;/audio&gt;</code>. Phải có <code>controls</code> (nếu không sẽ tàng hình!). Chuẩn phổ biến: <code>.mp3</code>, <code>.wav</code>, <code>.ogg</code>.</p>
            </div>
            <div class="media-card-mini">
              <div class="media-card-icon">🪟</div>
              <h4>Khung nội tuyến <code>&lt;iframe&gt;</code></h4>
              <p><strong>Có thẻ đóng</strong> <code>&lt;/iframe&gt;</code>. Nhúng trang web khác, YouTube Embed, Google Maps. Luôn thêm <code>title</code>!</p>
            </div>
          </div>
          <div class="callout tip">
            <strong>💡 Phân biệt <code>src</code> vs <code>href</code> một lần nhớ mãi:</strong><br>
            • <strong><code>src</code> (Source — kéo về ĐẶT NGAY VÀO ĐÂY):</strong> Dùng cho <code>&lt;img&gt;</code>, <code>&lt;video&gt;</code>, <code>&lt;audio&gt;</code>, <code>&lt;source&gt;</code>, <code>&lt;iframe&gt;</code>.<br>
            • <strong><code>href</code> (Hypertext Reference — DẪN ĐI NƠI KHÁC):</strong> Dùng cho liên kết <code>&lt;a&gt;</code>.
          </div>
        `
      },
      {
        heading: "2. Chèn Hình ảnh (<img>) & Khung chú thích (<figure>)",
        html: `
          <p>Để chèn ảnh đúng chuẩn kỹ thuật, bạn cần nắm vững <strong>4 thuộc tính quan trọng</strong> của <code>&lt;img&gt;</code>:</p>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thuộc tính</th><th>Vai trò &amp; Bản chất</th><th>Lưu ý thực chiến</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>src="..."</code></td>
                  <td>Đường dẫn tệp ảnh (tương đối như <code>images/hoa.jpg</code> hoặc tuyệt đối <code>https://...</code>).</td>
                  <td>Áp dụng đúng quy tắc <code>/</code> và <code>../</code> của Bài 9!</td>
                </tr>
                <tr>
                  <td><code>alt="..."</code> ⭐</td>
                  <td>Văn bản mô tả thay thế khi ảnh bị lỗi, giúp người khiếm thị nghe được và giúp Google SEO hiểu ảnh.</td>
                  <td><strong>Không bao giờ bỏ trống</strong> với ảnh mang nội dung! Viết rõ ảnh vẽ gì, tránh viết chung chung kiểu "ảnh 1".</td>
                </tr>
                <tr>
                  <td><code>width</code> / <code>height</code></td>
                  <td>Chiều rộng và chiều cao (đơn vị pixel, chỉ ghi số như <code>width="360"</code>).</td>
                  <td><strong>Cảnh báo méo ảnh:</strong> Chỉ nên đặt 1 chiều (ví dụ chỉ đặt <code>width</code>) để chiều còn lại tự co giãn theo đúng tỷ lệ gốc!</td>
                </tr>
                <tr>
                  <td><code>loading="lazy"</code></td>
                  <td>Tải ảnh thông minh: chỉ tải khi người dùng cuộn tới gần ảnh.</td>
                  <td>Giúp trang web nhiều ảnh tải nhanh vượt trội.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="code-block">
            <div class="code-block-header"><span>Mẫu chèn ảnh chuẩn HTML5 kèm chú thích ngữ nghĩa &amp; ảnh bấm được</span></div>
            <pre><span class="tok-comment">&lt;!-- 1. Ảnh có khung chú thích chuẩn ngữ nghĩa --&gt;</span>
<span class="tok-tag">&lt;figure&gt;</span>
  <span class="tok-tag">&lt;img</span> <span class="tok-attr">src</span>=<span class="tok-val">"images/vinh-ha-long.jpg"</span> <span class="tok-attr">alt</span>=<span class="tok-val">"Vịnh Hạ Long lúc bình minh"</span> <span class="tok-attr">width</span>=<span class="tok-val">"420"</span> <span class="tok-attr">loading</span>=<span class="tok-val">"lazy"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;figcaption&gt;</span>Hình 1: Toàn cảnh Vịnh Hạ Long — Di sản Thiên nhiên Thế giới.<span class="tok-tag">&lt;/figcaption&gt;</span>
<span class="tok-tag">&lt;/figure&gt;</span>

<span class="tok-comment">&lt;!-- 2. Biến ảnh thành nút liên kết (bọc img bên trong thẻ a) --&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"https://vi.wikipedia.org"</span> <span class="tok-attr">target</span>=<span class="tok-val">"_blank"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;img</span> <span class="tok-attr">src</span>=<span class="tok-val">"images/logo.png"</span> <span class="tok-attr">alt</span>=<span class="tok-val">"Mở trang Wikipedia"</span> <span class="tok-attr">width</span>=<span class="tok-val">"120"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;/a&gt;</span></pre>
          </div>
        `
      },
      {
        heading: "3. Chèn Video (<video>) và Âm thanh (<audio>) chuẩn HTML5",
        html: `
          <p>Cả <code>&lt;video&gt;</code> và <code>&lt;audio&gt;</code> đều hỗ trợ đặt nhiều thẻ <code>&lt;source&gt;</code> bên trong: trình duyệt sẽ duyệt từ trên xuống và <strong>chọn định dạng đầu tiên mà nó phát được</strong>; nếu trình duyệt quá cũ, dòng chữ dự phòng cuối cùng sẽ hiện ra.</p>
          <div class="code-block">
            <div class="code-block-header"><span>Cấu trúc chuẩn cho Video và Audio</span></div>
            <pre><span class="tok-comment">&lt;!-- Trình phát Video có ảnh bìa (poster) &amp; điều khiển --&gt;</span>
<span class="tok-tag">&lt;video</span> <span class="tok-attr">width</span>=<span class="tok-val">"480"</span> <span class="tok-attr">controls</span> <span class="tok-attr">poster</span>=<span class="tok-val">"images/anh-bia-video.jpg"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;source</span> <span class="tok-attr">src</span>=<span class="tok-val">"media/bai-giang.mp4"</span> <span class="tok-attr">type</span>=<span class="tok-val">"video/mp4"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;source</span> <span class="tok-attr">src</span>=<span class="tok-val">"media/bai-giang.webm"</span> <span class="tok-attr">type</span>=<span class="tok-val">"video/webm"</span><span class="tok-tag">&gt;</span>
  Trình duyệt của bạn không hỗ trợ phát video HTML5.
<span class="tok-tag">&lt;/video&gt;</span>

<span class="tok-comment">&lt;!-- Trình phát Âm thanh --&gt;</span>
<span class="tok-tag">&lt;audio</span> <span class="tok-attr">controls</span> <span class="tok-attr">loop</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;source</span> <span class="tok-attr">src</span>=<span class="tok-val">"media/nhac-nen.mp3"</span> <span class="tok-attr">type</span>=<span class="tok-val">"audio/mpeg"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;source</span> <span class="tok-attr">src</span>=<span class="tok-val">"media/nhac-nen.ogg"</span> <span class="tok-attr">type</span>=<span class="tok-val">"audio/ogg"</span><span class="tok-tag">&gt;</span>
  Trình duyệt của bạn không hỗ trợ phát âm thanh HTML5.
<span class="tok-tag">&lt;/audio&gt;</span></pre>
          </div>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thuộc tính</th><th>Áp dụng cho</th><th>Chức năng chính xác</th></tr>
              </thead>
              <tbody>
                <tr><td><code>controls</code> ⭐</td><td>Video &amp; Audio</td><td>Hiển thị nút Play/Pause, thanh tua, âm lượng, phóng to. <strong>Thiếu thuộc tính này: audio biến mất, video đứng im!</strong></td></tr>
                <tr><td><code>poster="anh.jpg"</code></td><td>Chỉ Video</td><td>Ảnh bìa đại diện hiển thị trước khi người dùng bấm nút Play.</td></tr>
                <tr><td><code>muted</code></td><td>Video &amp; Audio</td><td>Tắt âm lượng mặc định khi bắt đầu phát.</td></tr>
                <tr><td><code>autoplay</code></td><td>Video &amp; Audio</td><td>Tự động phát khi tải trang. <strong>Quy tắc trình duyệt:</strong> Chỉ hoạt động khi viết kèm <code>muted</code> (<code>autoplay muted</code>) để tránh gây giật mình!</td></tr>
                <tr><td><code>loop</code></td><td>Video &amp; Audio</td><td>Tự động phát lặp lại từ đầu khi chạy hết.</td></tr>
                <tr><td><code>preload="metadata"</code></td><td>Video &amp; Audio</td><td>Chỉ tải trước thông tin độ dài/ảnh bìa, tiết kiệm băng thông cho người dùng.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "4. Khung nội tuyến (<iframe>) — Nhúng Trang Web, Bản Đồ & YouTube",
        html: `
          <p><strong><code>&lt;iframe&gt;</code></strong> (Inline Frame — Khung nội tuyến) khoét một khung chữ nhật ngay trên trang hiện tại để <strong>chạy một trang web độc lập khác</strong> ở bên trong.</p>
          <div class="code-block">
            <div class="code-block-header"><span>3 ứng dụng thực tế phổ biến nhất của &lt;iframe&gt;</span></div>
            <pre><span class="tok-comment">&lt;!-- 1. Nhúng một trang HTML nội bộ cùng dự án --&gt;</span>
<span class="tok-tag">&lt;iframe</span> <span class="tok-attr">src</span>=<span class="tok-val">"trang-thong-bao.html"</span> <span class="tok-attr">title</span>=<span class="tok-val">"Bảng thông báo"</span> <span class="tok-attr">width</span>=<span class="tok-val">"100%"</span> <span class="tok-attr">height</span>=<span class="tok-val">"240"</span><span class="tok-tag">&gt;&lt;/iframe&gt;</span>

<span class="tok-comment">&lt;!-- 2. Nhúng Video YouTube (CHÚ Ý: phải dùng link /embed/ thay vì /watch?v=!) --&gt;</span>
<span class="tok-tag">&lt;iframe</span>
  <span class="tok-attr">width</span>=<span class="tok-val">"560"</span> <span class="tok-attr">height</span>=<span class="tok-val">"315"</span>
  <span class="tok-attr">src</span>=<span class="tok-val">"https://www.youtube.com/embed/MA_VIDEO_ID"</span>
  <span class="tok-attr">title</span>=<span class="tok-val">"Video bài giảng HTML"</span>
  <span class="tok-attr">allowfullscreen</span>
  <span class="tok-attr">loading</span>=<span class="tok-val">"lazy"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;/iframe&gt;</span>

<span class="tok-comment">&lt;!-- 3. Nhúng an toàn nguồn ngoài với sandbox (hạn chế script lạ) --&gt;</span>
<span class="tok-tag">&lt;iframe</span> <span class="tok-attr">src</span>=<span class="tok-val">"widget.html"</span> <span class="tok-attr">title</span>=<span class="tok-val">"Tiện ích nhúng"</span> <span class="tok-attr">sandbox</span><span class="tok-tag">&gt;&lt;/iframe&gt;</span></pre>
          </div>
          <div class="callout warn">
            <strong>⚠️ Tại sao nhiều người nhúng <code>https://www.youtube.com/watch?v=...</code> hoặc <code>https://google.com</code> vào <code>&lt;iframe&gt;</code> bị báo lỗi "Từ chối kết nối"?</strong><br>
            Vì lý do bảo mật (chống tấn công Clickjacking), hầu hết trang web lớn chặn nhúng đường dẫn thường! Để nhúng YouTube hay Google Maps, bạn bấm nút <strong>Chia sẻ (Share) → Nhúng (Embed)</strong> để lấy đúng đường dẫn <code>/embed/...</code> được họ cho phép!
          </div>
          <p>👇 Khám phá ngay <strong>Xưởng Đa Phương Tiện 5-trong-1</strong> bên dưới: thử kéo kích thước làm méo ảnh, phát <strong>Video HTML5 thật</strong>, nghe <strong>3 bản nhạc Audio</strong>, tùy chỉnh <strong>khung Iframe</strong> và <strong>bấm liên kết đổi trang <code>thethao.html</code> / <code>nghethuat.html</code> ngay trong Iframe</strong>!</p>
        `
      },
      {
        heading: "5. Kết hợp id / name của <iframe> với thẻ liên kết (<a>) — Chuyển trang ngay trong khung!",
        html: `
          <p>Một kỹ thuật cực kỳ hữu ích (và rất hay gặp trong bài kiểm tra Tin học 12): bạn có 1 thanh menu gồm nhiều liên kết (ví dụ <code>thethao.html</code> và <code>nghethuat.html</code>) và <strong>1 khung <code>&lt;iframe&gt;</code> duy nhất ở bên dưới</strong>. Khi bấm từng liên kết, nội dung bên trong <code>&lt;iframe&gt;</code> lập tức đổi theo mà không cần tải lại cả trang!</p>
          <div class="callout tip">
            <strong>🎯 Bản chất cơ chế "Bắt cặp Tên Khung" (Cực kỳ quan trọng!):</strong><br>
            1. Đặt tên định danh cho khung bằng cặp thuộc tính <strong><code>id="khung-chinh" name="khung-chinh"</code></strong> trên thẻ <code>&lt;iframe&gt;</code>.<br>
            2. Trên các thẻ <code>&lt;a&gt;</code>, thêm thuộc tính <strong><code>target="khung-chinh"</code></strong> khớp <em>chính xác từng ký tự</em> với tên khung!<br>
            👉 <em>Lưu ý chuẩn W3C:</em> Thuộc tính <code>target</code> của <code>&lt;a&gt;</code> tìm khung đích thông qua <strong><code>name</code></strong>; còn <strong><code>id</code></strong> giúp định danh duy nhất cho khung để tạo neo <code>#khung-chinh</code>, trang trí CSS hoặc thao tác bằng JavaScript. Vì vậy cách viết chuẩn chuyên nghiệp nhất là <strong>đặt trùng nhau cả <code>id</code> và <code>name</code></strong>!
          </div>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ: Chuyển đổi giữa thethao.html và nghethuat.html trong cùng 1 &lt;iframe&gt;</span></div>
            <pre><span class="tok-comment">&lt;!-- Thanh liên kết điều khiển: target trùng khớp với name/id của iframe --&gt;</span>
<span class="tok-tag">&lt;p&gt;</span>
  <span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"thethao.html"</span> <span class="tok-attr">target</span>=<span class="tok-val">"khung-chinh"</span><span class="tok-tag">&gt;</span>⚽ Chuyên mục Thể thao<span class="tok-tag">&lt;/a&gt;</span> |
  <span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"nghethuat.html"</span> <span class="tok-attr">target</span>=<span class="tok-val">"khung-chinh"</span><span class="tok-tag">&gt;</span>🎨 Chuyên mục Nghệ thuật<span class="tok-tag">&lt;/a&gt;</span>
<span class="tok-tag">&lt;/p&gt;</span>

<span class="tok-comment">&lt;!-- Khung nội tuyến hiển thị nội dung tùy theo liên kết được bấm --&gt;</span>
<span class="tok-tag">&lt;iframe</span>
  <span class="tok-attr">id</span>=<span class="tok-val">"khung-chinh"</span>
  <span class="tok-attr">name</span>=<span class="tok-val">"khung-chinh"</span>
  <span class="tok-attr">src</span>=<span class="tok-val">"thethao.html"</span>
  <span class="tok-attr">width</span>=<span class="tok-val">"100%"</span>
  <span class="tok-attr">height</span>=<span class="tok-val">"260"</span>
  <span class="tok-attr">title</span>=<span class="tok-val">"Khung hiển thị chuyên mục"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;/iframe&gt;</span></pre>
          </div>
          <div class="callout warn">
            <strong>⚠️ Chuyện gì xảy ra nếu gõ sai <code>target</code> (ví dụ khung tên <code>khung-chinh</code> nhưng thẻ <code>&lt;a&gt;</code> lại ghi <code>target="khung_chinh"</code>)?</strong><br>
            Trình duyệt không tìm thấy khung nào tên đó nên sẽ <strong>tự động mở trang sang một Tab mới</strong> thay vì hiển thị bên trong <code>&lt;iframe&gt;</code>!
          </div>
        `
      }
    ],
    labId: "lab-10",
    mistakes: {
      wrongTitle: "❌ 4 Lỗi rất hay gặp với Ảnh, Video, Audio & Iframe",
      wrongHtml: "<p>1. Dùng <code>href</code> thay vì <code>src</code> cho <code>&lt;img&gt;</code>, <code>&lt;video&gt;</code>, <code>&lt;iframe&gt;</code>.<br>2. Quên <code>alt</code> trên ảnh hoặc quên <code>controls</code> trên video/audio.<br>3. Đặt cả <code>width</code> lẫn <code>height</code> sai tỷ lệ khiến ảnh bị kéo dẹt/méo mó.<br>4. Quên thẻ đóng <code>&lt;/iframe&gt;</code> (làm nuốt sạch phần web bên dưới!).</p>",
      rightTitle: "✅ Quy tắc vàng khi nhúng Đa phương tiện",
      rightHtml: "<p>1. Nhúng tài nguyên → luôn dùng <strong><code>src</code></strong>.<br>2. <code>&lt;img&gt;</code> (rỗng) luôn kèm <code>alt</code> + chỉ đặt 1 chiều <code>width</code>.<br>3. <code>&lt;video&gt;</code>/<code>&lt;audio&gt;</code> luôn có <code>controls</code> (và <code>autoplay</code> đi kèm <code>muted</code>).<br>4. <code>&lt;iframe&gt;</code> luôn có <code>title</code>, dùng link <code>/embed/</code> và <strong>luôn đóng <code>&lt;/iframe&gt;</code></strong>.</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Thuộc tính nào được dùng để chỉ đường dẫn nguồn cho <img>, <audio>, <video> và <iframe>?",
          options: [
            "href",
            "src",
            "link",
            "path"
          ],
          answer: 1,
          explain: "src (Source) dùng cho các thẻ kéo tài nguyên về hiển thị ngay trên trang (img, audio, video, iframe). Còn href dùng cho liên kết <a>."
        },
        {
          q: "Bạn chèn thẻ <video src='clip.mp4' width='400'></video> nhưng khi mở web chỉ thấy khung hình đứng yên, không có nút Play để bấm. Thiếu thuộc tính nào?",
          options: [
            "alt",
            "controls",
            "title",
            "href"
          ],
          answer: 1,
          explain: "Thuộc tính controls bật thanh điều khiển (Play/Pause, thanh tua, âm lượng, toàn màn hình) cho <video> và <audio>."
        },
        {
          q: "Để một video tự động phát (autoplay) được trình duyệt hiện đại (Chrome, Edge, Safari) chấp nhận ngay khi mở trang, cần đi kèm thuộc tính nào?",
          options: [
            "poster",
            "muted (tắt tiếng mặc định)",
            "alt",
            "sandbox"
          ],
          answer: 1,
          explain: "Các trình duyệt hiện đại chặn video tự phát CÓ TIẾNG để tránh gây phiền nhiễu; do đó autoplay phải đi kèm muted."
        },
        {
          q: "Tại sao khi dán thẳng đường dẫn YouTube bình thường (youtube.com/watch?v=...) vào <iframe src='...'> thì trình duyệt báo lỗi từ chối hiển thị?",
          options: [
            "Vì <iframe> không phát được video",
            "Vì YouTube chặn nhúng trang watch thường vì bảo mật; phải lấy đúng đường dẫn Embed (youtube.com/embed/...) từ nút Chia sẻ → Nhúng",
            "Vì thiếu thuộc tính alt",
            "Vì <iframe> không có thẻ đóng"
          ],
          answer: 1,
          explain: "Các trang lớn chặn X-Frame-Options trên đường dẫn thường. Phải dùng đúng URL /embed/ do YouTube hoặc Google Maps cung cấp."
        },
        {
          q: "Để khi bấm vào liên kết <a href='thethao.html' ...>, trang thethao.html hiển thị NGAY BÊN TRONG khung <iframe id='khung1' name='khung1'></iframe>, thẻ <a> cần thêm thuộc tính nào?",
          options: [
            "id='khung1'",
            "target='khung1'",
            "iframe='khung1'",
            "src='khung1'"
          ],
          answer: 1,
          explain: "Thuộc tính target='khung1' trên thẻ <a> sẽ hướng trang thethao.html mở trực tiếp vào bên trong khung <iframe> có name/id='khung1' (nếu ghi sai tên sẽ bị mở sang tab mới)."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thành đoạn mã chèn ảnh, âm thanh, video có ảnh bìa và khung nội tuyến chuẩn HTML5:",
        template: `<!-- 1. Chèn hình ảnh có mô tả thay thế -->
<img {{0}}="images/meo.jpg" {{1}}="Chú mèo đang ngủ" width="300">

<!-- 2. Chèn video có nút điều khiển và ảnh bìa -->
<video width="400" {{2}} {{3}}="images/bia.jpg">
  <source src="video/demo.mp4" type="video/mp4">
</video>

<!-- 3. Khung nội tuyến có tiêu đề mô tả -->
<{{4}} src="trang-con.html" {{5}}="Trang nhúng minh họa" width="100%" height="200"></iframe>`,
        blanks: [
          { answers: ["src"], placeholder: "nguồn ảnh" },
          { answers: ["alt"], placeholder: "mô tả thay thế" },
          { answers: ["controls"], placeholder: "nút điều khiển" },
          { answers: ["poster"], placeholder: "ảnh bìa" },
          { answers: ["iframe"], placeholder: "khung nhúng" },
          { answers: ["title"], placeholder: "tiêu đề khung" }
        ],
        wordBank: ["src", "alt", "controls", "poster", "iframe", "title"]
      },
      codeChallenge: {
        prompt: "Hãy tạo một góc Đa phương tiện gồm: (1) Một thẻ <code>&lt;figure&gt;</code> chứa <code>&lt;img&gt;</code> (có đủ <code>src</code> và <code>alt</code>) kèm <code>&lt;figcaption&gt;</code>; (2) Một thẻ <code>&lt;audio controls&gt;</code>; (3) Một thẻ <code>&lt;video controls&gt;</code>; (4) Một thẻ <code>&lt;iframe&gt;</code> có thuộc tính <code>title</code> và <code>srcdoc</code> (hoặc <code>src</code>).",
        starter: `<figure>
  <!-- Chèn img (có src và alt) + figcaption -->
</figure>

<!-- Chèn audio có controls -->

<!-- Chèn video có controls -->

<!-- Chèn iframe có title -->`,
        solution: `<figure>
  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='100'><rect width='100%' height='100%' fill='%234f46e5'/><text x='50%' y='55%' fill='white' font-size='18' text-anchor='middle' font-family='sans-serif'>HTML5 Media</text></svg>" alt="Biểu ngữ minh họa HTML5 Media" width="240">
  <figcaption>Hình 1: Minh họa thẻ hình ảnh kèm chú thích.</figcaption>
</figure>

<audio controls>
  <source src="audio/demo.mp3" type="audio/mpeg">
</audio>

<video controls width="280">
  <source src="video/demo.mp4" type="video/mp4">
</video>

<iframe title="Trang nhúng thử nghiệm" width="100%" height="90" srcdoc="<body style='font-family:sans-serif;background:#eef2ff;padding:12px;'><strong>Xin chào từ bên trong Iframe!</strong></body>"></iframe>`,
        hint: "Bạn có thể dùng thuộc tính srcdoc=\"<p>Nội dung nhúng</p>\" trên <iframe> để thấy ngay khung web hiển thị trong trình xem trước!",
        checks: [
          { label: "Có <figure> chứa <img src='...' alt='...'> và <figcaption>", test: (doc) => {
            const img = doc.querySelector("figure img");
            const cap = doc.querySelector("figure figcaption");
            return !!(img && img.getAttribute("src") && img.getAttribute("alt") && img.getAttribute("alt").trim() && cap && cap.textContent.trim());
          }},
          { label: "Có thẻ <audio> mang thuộc tính controls", test: (doc) => !!doc.querySelector("audio[controls]") },
          { label: "Có thẻ <video> mang thuộc tính controls", test: (doc) => !!doc.querySelector("video[controls]") },
          { label: "Có thẻ <iframe> mang thuộc tính title và nguồn (src hoặc srcdoc)", test: (doc) => {
            const f = doc.querySelector("iframe");
            return !!(f && f.getAttribute("title") && (f.getAttribute("src") || f.getAttribute("srcdoc")));
          }}
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi thẻ Đa phương tiện",
        prompt: "Đoạn mã sau có 3 lỗi kinh điển: (1) dùng nhầm <code>href</code> thay vì <code>src</code> ở <code>&lt;img&gt;</code>, (2) thiếu <code>controls</code> ở <code>&lt;video&gt;</code>, (3) quên thẻ đóng <code>&lt;/iframe&gt;</code>. Hãy sửa hoàn chỉnh!",
        buggyCode: `<img href="anh.jpg" alt="Phong cảnh">
<video src="phim.mp4" width="300"></video>
<iframe src="map.html" title="Bản đồ">`,
        solution: `<img src="anh.jpg" alt="Phong cảnh">
<video src="phim.mp4" width="300" controls></video>
<iframe src="map.html" title="Bản đồ"></iframe>`,
        validate: (code) => {
          const hasImgSrc = /<img[^>]*src\s*=\s*["']anh\.jpg["']/i.test(code) && !/<img[^>]*href\s*=/i.test(code);
          const hasVidCtrl = /<video[^>]*controls/i.test(code);
          const hasIframeClose = /<iframe[^>]*>[\s\S]*<\/iframe>/i.test(code);
          return hasImgSrc && hasVidCtrl && hasIframeClose;
        },
        feedbackOk: "Tuyệt đỉnh! Bạn đã phân biệt rành mạch src vs href, bật controls cho video và đóng đủ </iframe>.",
        feedbackFail: "Kiểm tra lại cả 3 dòng: <img> dùng src, <video> phải có controls, và <iframe> phải có thẻ đóng </iframe>."
      }
    }
  }
];
