/* =========================================================
   HTML LAB — Lessons 1 to 5
   Phase I (Nền tảng & Tư duy) + Start of Phase II
   ========================================================= */

window.HTML_LESSONS_PART1 = [
  // =======================================================
  // BÀI 1: GIỚI THIỆU SƠ LƯỢC HTML
  // =======================================================
  {
    id: 1,
    phase: "Phần I: Nền tảng & Tư duy Web",
    shortTitle: "Giới thiệu sơ lược HTML",
    title: "Bài 1: Giới thiệu sơ lược về HTML",
    duration: "10 phút",
    difficulty: "Nhập môn",
    summary: "Hiểu bản chất HTML là gì, cách trình duyệt biến những dòng chữ thô thành trang web, và vai trò của HTML bên cạnh CSS & JavaScript.",
    objectives: [
      "Hiểu đúng bản chất HTML (ngôn ngữ đánh dấu, không phải ngôn ngữ lập trình tính toán)",
      "Phân biệt rạch ròi vai trò của 3 trụ cột web: HTML – CSS – JavaScript",
      "Hiểu cơ chế Trình duyệt đọc mã HTML và hiển thị ra màn hình",
      "Biết phiên bản chuẩn hiện đại là HTML5"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI (KHÔNG HỌC VẸT)",
      title: "HTML là 'bộ khung xương' và 'nhãn ý nghĩa' của một trang web",
      body: "Hãy tưởng tượng bạn xây một ngôi nhà. Trước khi sơn tường hay lắp bóng đèn, bạn phải dựng <strong>bộ khung kiến trúc</strong>: đâu là mái nhà, đâu là cửa chính, đâu là phòng khách. HTML làm chính xác việc đó cho trang web: nó <em>đánh dấu</em> (markup) để trình duyệt hiểu đâu là tiêu đề, đâu là đoạn văn, đâu là hình ảnh hay nút bấm."
    },
    sections: [
      {
        heading: "1. HTML là viết tắt của cụm từ gì?",
        html: `
          <p><strong>HTML</strong> là viết tắt của <strong>HyperText Markup Language</strong> (Ngôn ngữ Đánh dấu Siêu văn bản). Tách 3 từ này ra, bạn sẽ hiểu ngay toàn bộ bản chất của nó:</p>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thành phần</th><th>Nghĩa tiếng Việt</th><th>Hiểu theo đời thường</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>HyperText</code></td>
                  <td>Siêu văn bản</td>
                  <td>Văn bản có khả năng <strong>nhảy liên kết</strong> sang tài liệu khác, chứa được ảnh, âm thanh, video — vượt xa văn bản giấy truyền thống.</td>
                </tr>
                <tr>
                  <td><code>Markup</code></td>
                  <td>Đánh dấu</td>
                  <td>Giống như bạn dùng bút dạ quang ghi chú lên bản thảo: "Câu này là Tiêu đề lớn", "Khối này là Bảng điểm", "Dòng này là Danh sách".</td>
                </tr>
                <tr>
                  <td><code>Language</code></td>
                  <td>Ngôn ngữ</td>
                  <td>Có bộ quy tắc cú pháp (các thẻ <code>&lt;...&gt;</code>) để người viết và trình duyệt (Chrome, Edge, Safari) cùng hiểu thống nhất.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>💡 Điểm quan trọng cho người mới:</strong> HTML <strong>không phải</strong> ngôn ngữ lập trình tính toán (như Python hay C++). Nó không có phép cộng trừ hay vòng lặp. HTML là <em>ngôn ngữ mô tả cấu trúc</em>. Vì thế bất kỳ ai biết gõ văn bản đều có thể học giỏi HTML rất nhanh!
          </div>
        `
      },
      {
        heading: "2. Bộ ba quyền lực: HTML — CSS — JavaScript",
        html: `
          <p>Mọi trang web hiện đại (YouTube, Facebook, Shopee...) đều đứng trên 3 trụ cột độc lập. Tách riêng chúng giúp dự án gọn gàng và dễ sửa:</p>
          <ul>
            <li><strong>HTML (Khung xương & Nội dung):</strong> Quyết định trên trang <em>có những gì</em> (tiêu đề, đoạn văn, ảnh, bảng biểu, nút bấm).</li>
            <li><strong>CSS (Trang phục & Thẩm mỹ):</strong> Quyết định mọi thứ <em>trông như thế nào</em> (màu sắc, phông chữ, căn lề, bố cục nhiều cột, hiệu ứng đẹp).</li>
            <li><strong>JavaScript (Cơ bắp & Bộ não tương tác):</strong> Quyết định trang web <em>phản ứng ra sao</em> khi người dùng bấm nút, tìm kiếm, gửi giỏ hàng.</li>
          </ul>
          <p>Bạn hãy thử bật/tắt từng lớp ở <strong>Phòng Thí Nghiệm Trực Quan</strong> ngay bên dưới để thấy rõ sự khác biệt!</p>
        `
      },
      {
        heading: "3. Trình duyệt biến mã HTML thành trang web như thế nào?",
        html: `
          <p>Khi bạn mở một tệp có đuôi <code>.html</code> bằng Chrome hoặc Edge, trình duyệt thực hiện 3 bước trong tích tắc:</p>
          <ol>
            <li><strong>Đọc tệp văn bản thô:</strong> Đọc từ trên xuống dưới từng dòng mã HTML.</li>
            <li><strong>Phân tích các thẻ đánh dấu:</strong> Giấu các ký hiệu thẻ <code>&lt;h1&gt;</code>, <code>&lt;p&gt;</code> đi (người xem không thấy thẻ).</li>
            <li><strong>Kết xuất (Render) ra giao diện:</strong> Hiển thị nội dung theo đúng vai trò đã được đánh dấu (ví dụ <code>&lt;h1&gt;</code> hiện chữ to đậm như tiêu đề chính).</li>
          </ol>
          <div class="callout">
            <strong>📌 Chuẩn hiện nay là HTML5:</strong> Được ban hành rộng rãi từ 2014 và duy trì thành <em>HTML Living Standard</em>. HTML5 hỗ trợ trực tiếp video, âm thanh, ngữ nghĩa rõ ràng và chạy mượt trên cả máy tính lẫn điện thoại.
          </div>
        `
      }
    ],
    labId: "lab-1",
    mistakes: {
      wrongTitle: "❌ Hiểu nhầm phổ biến",
      wrongHtml: "<p>Nghĩ rằng HTML dùng để 'trang trí cho đẹp', hoặc sợ rằng học HTML phải giỏi toán và biết lập trình trước.</p>",
      rightTitle: "✅ Tư duy đúng bản chất",
      rightHtml: "<p>HTML tập trung vào <strong>cấu trúc và ý nghĩa nội dung</strong>. Khi bạn đánh dấu đúng cấu trúc, Google dễ tìm thấy web bạn hơn và sau này viết CSS sẽ dễ gấp nhiều lần.</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Chữ 'M' trong HTML (HyperText Markup Language) có nghĩa là gì?",
          options: [
            "Machine — Ngôn ngữ máy",
            "Markup — Đánh dấu cấu trúc nội dung",
            "Modern — Hiện đại hóa giao diện",
            "Math — Tính toán toán học"
          ],
          answer: 1,
          explain: "HTML là HyperText Markup Language. 'Markup' nghĩa là dùng các thẻ để đánh dấu vai trò của từng phần nội dung (tiêu đề, đoạn văn, ảnh...)."
        },
        {
          q: "Nếu ví một trang web như cơ thể người, vai trò của HTML giống bộ phận nào nhất?",
          options: [
            "Quần áo và trang sức (làm đẹp bên ngoài)",
            "Hệ cơ bắp và phản xạ (tạo chuyển động, tương tác)",
            "Bộ khung xương (tạo cấu trúc và hình hài cơ bản)",
            "Mạng internet truyền tín hiệu"
          ],
          answer: 2,
          explain: "HTML là khung xương tạo cấu trúc nội dung; CSS là quần áo/thẩm mỹ; còn JavaScript là cơ bắp/tư duy tạo tương tác."
        },
        {
          q: "Khi mở một tệp .html bằng trình duyệt Chrome, chuyện gì xảy ra với các thẻ như <h1> và <p>?",
          options: [
            "Trình duyệt in nguyên văn dòng chữ <h1> ra màn hình",
            "Trình duyệt đọc thẻ để hiểu vai trò, ẩn ký hiệu thẻ đi và hiển thị nội dung theo đúng cấu trúc",
            "Trình duyệt xóa toàn bộ nội dung bên trong thẻ",
            "Cần cài phần mềm đặc biệt khác, Chrome không mở được file .html"
          ],
          answer: 1,
          explain: "Trình duyệt đóng vai trò 'thông dịch viên': nó đọc các thẻ đánh dấu, ẩn ký hiệu thẻ đi và vẽ ra giao diện trực quan cho người đọc."
        },
        {
          q: "Phát biểu nào sau đây là CHÍNH XÁC về HTML?",
          options: [
            "HTML là ngôn ngữ lập trình phức tạp cần biên dịch như C++",
            "Một trang web không có CSS vẫn có thể hiển thị nội dung bằng HTML thuần",
            "Muốn học HTML bắt buộc phải học giỏi JavaScript trước",
            "Tệp HTML phải lưu dưới định dạng .docx của Microsoft Word"
          ],
          answer: 1,
          explain: "HTML thuần hoàn toàn đủ để hiển thị đầy đủ văn bản, ảnh, liên kết, bảng biểu. CSS chỉ làm trang đẹp hơn, không bắt buộc để trang chạy được."
        }
      ],
      fillBlank: {
        prompt: "Điền các từ khóa còn thiếu để hoàn thành mô tả chính xác về bộ ba công nghệ Web và cách viết một tiêu đề HTML đơn giản:",
        template: `<!-- Vai trò của 3 công nghệ web -->
1. Tạo khung xương & cấu trúc nội dung: {{0}}
2. Trang trí màu sắc, bố cục, làm đẹp: {{1}}
3. Tạo tương tác, xử lý logic bấm nút: {{2}}

<!-- Phần mở rộng đuôi tệp của một trang web cơ bản -->
Tên tệp trang chủ chuẩn: index.{{3}}`,
        blanks: [
          { answers: ["HTML"], placeholder: "công nghệ 1" },
          { answers: ["CSS"], placeholder: "công nghệ 2" },
          { answers: ["JavaScript", "JS"], placeholder: "công nghệ 3" },
          { answers: ["html", "htm"], placeholder: "đuôi tệp" }
        ],
        wordBank: ["HTML", "CSS", "JavaScript", "html"]
      },
      codeChallenge: {
        prompt: "Hãy viết dòng mã HTML đầu tiên của bạn! Tạo một tiêu đề lớn <code>&lt;h1&gt;</code> ghi lời chào (ví dụ: <em>Xin chào Thế giới Web!</em>) và bên dưới là một đoạn văn <code>&lt;p&gt;</code> giới thiệu tên hoặc mục tiêu học của bạn.",
        starter: `<!-- Gõ mã HTML của bạn bên dưới dòng này -->
<h1></h1>
<p></p>`,
        solution: `<h1>Xin chào Thế giới Web!</h1>
<p>Hôm nay tôi bắt đầu học bản chất HTML một cách trực quan.</p>`,
        hint: "Hãy điền chữ vào giữa cặp thẻ mở <h1>...</h1> và cặp thẻ <p>...</p>.",
        checks: [
          {
            label: "Có sử dụng thẻ tiêu đề chính <h1> và có nội dung bên trong",
            test: (doc) => {
              const h1 = doc.querySelector("h1");
              return !!(h1 && h1.textContent.trim().length >= 3);
            }
          },
          {
            label: "Có sử dụng thẻ đoạn văn <p> và có nội dung bên trong",
            test: (doc) => {
              const p = doc.querySelector("p");
              return !!(p && p.textContent.trim().length >= 5);
            }
          }
        ]
      },
      puzzle: {
        type: "order",
        title: "🧩 Sắp xếp quy trình hoạt động của một trang web HTML",
        prompt: "Sắp xếp 4 bước sau theo đúng trình tự từ lúc bạn viết code đến lúc người dùng nhìn thấy trang web:",
        correctOrder: [
          "1. Người lập trình viết mã đánh dấu bằng các thẻ HTML trong tệp index.html",
          "2. Lưu tệp với phần mở rộng .html và mở bằng trình duyệt (Chrome/Edge)",
          "3. Trình duyệt phân tích các thẻ đánh dấu và ẩn ký hiệu < > đi",
          "4. Trình duyệt vẽ (render) tiêu đề, đoạn văn, hình ảnh trực quan lên màn hình"
        ]
      }
    }
  },

  // =======================================================
  // BÀI 2: THẺ ĐÁNH DẤU, CÁC PHẦN TỬ HTML
  // =======================================================
  {
    id: 2,
    phase: "Phần I: Nền tảng & Tư duy Web",
    shortTitle: "Thẻ đánh dấu & Phần tử HTML",
    title: "Bài 2: Thẻ đánh dấu (Tag) và Phần tử HTML (Element)",
    duration: "14 phút",
    difficulty: "Cốt lõi",
    summary: "Phân biệt rạch ròi 'Thẻ' và 'Phần tử', hiểu phần tử rỗng (không có thẻ đóng) và quy tắc lồng ghép phần tử như hộp búp bê Nga.",
    objectives: [
      "Nắm chắc giải phẫu 1 phần tử HTML: Thẻ mở + Nội dung + Thẻ đóng",
      "Phân biệt được Tag (Thẻ) và Element (Phần tử)",
      "Nhận biết các phần tử rỗng (Void Elements) như <br>, <hr>, <img>, <meta>",
      "Hiểu nguyên tắc lồng nhau (Nesting) đúng quy chuẩn 'mở sau đóng trước'"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Mỗi Phần tử HTML giống như một chiếc hộp dán nhãn",
      body: "<strong>Thẻ mở <code>&lt;p&gt;</code></strong> là lúc bạn mở nắp hộp và dán nhãn 'Đây là đoạn văn'. <strong>Nội dung</strong> là đồ vật bạn bỏ vào bên trong. <strong>Thẻ đóng <code>&lt;/p&gt;</code></strong> (có dấu gạch chéo <code>/</code>) là lúc bạn đóng nắp hộp lại. Toàn bộ chiếc hộp cùng đồ bên trong gọi là <strong>Phần tử (Element)</strong>."
    },
    sections: [
      {
        heading: "1. Giải phẫu một Phần tử HTML chuẩn",
        html: `
          <p>Hầu hết các phần tử HTML đều gồm 3 thành phần ghép lại:</p>
          <div class="code-block">
            <div class="code-block-header"><span>Cấu trúc một phần tử HTML</span></div>
            <pre><span class="tok-tag">&lt;p&gt;</span>Học HTML thật dễ khi hiểu bản chất.<span class="tok-tag">&lt;/p&gt;</span>
 ↑                  ↑                  ↑
Thẻ mở          Nội dung           Thẻ đóng (có dấu /)</pre>
          </div>
          <ul>
            <li><strong>Thẻ mở (Opening Tag):</strong> Tên thẻ đặt trong cặp dấu ngoặc nhọn <code>&lt;tên-thẻ&gt;</code>. Báo hiệu phần tử <em>bắt đầu</em>.</li>
            <li><strong>Nội dung (Content):</strong> Có thể là chữ thuần túy, hoặc chứa cả các phần tử HTML khác bên trong!</li>
            <li><strong>Thẻ đóng (Closing Tag):</strong> Giống thẻ mở nhưng thêm dấu gạch chéo xuôi <code>/</code> ngay sau dấu <code>&lt;</code>: <code>&lt;/tên-thẻ&gt;</code>. Báo hiệu phần tử <em>kết thúc</em>.</li>
          </ul>
          <div class="callout">
            <strong>📌 Phân biệt Tag vs Element:</strong> <code>&lt;h1&gt;</code> chỉ là <em>thẻ mở</em>; <code>&lt;/h1&gt;</code> chỉ là <em>thẻ đóng</em>. Còn trọn vẹn <code>&lt;h1&gt;Tiêu đề&lt;/h1&gt;</code> mới là một <em>Phần tử (Element)</em>!
          </div>
        `
      },
      {
        heading: "2. Phần tử rỗng (Void Elements — Không cần thẻ đóng)",
        html: `
          <p>Có một số đặc biệt: chúng <strong>không chứa văn bản bên trong</strong> (ví dụ một bức ảnh, một đường kẻ ngang, hay một dấu xuống dòng). Vì không có "bên trong", chúng <strong>không có thẻ đóng</strong>:</p>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Phần tử rỗng</th><th>Ý nghĩa</th><th>Tại sao không có thẻ đóng?</th></tr>
              </thead>
              <tbody>
                <tr><td><code>&lt;br&gt;</code></td><td>Ngắt xuống dòng (Line Break)</td><td>Chỉ là một lệnh bẻ dòng, không bọc chữ nào cả.</td></tr>
                <tr><td><code>&lt;hr&gt;</code></td><td>Đường kẻ ngang phân tách</td><td>Chỉ vẽ 1 thanh ngang, không chứa nội dung.</td></tr>
                <tr><td><code>&lt;img src="..." alt="..."&gt;</code></td><td>Chèn hình ảnh</td><td>Ảnh được lấy từ tệp ngoài qua <code>src</code>, không kẹp chữ bên trong.</td></tr>
                <tr><td><code>&lt;meta charset="UTF-8"&gt;</code></td><td>Khai báo thông tin tệp</td><td>Chỉ chứa siêu dữ liệu qua thuộc tính.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "3. Quy tắc Lồng nhau (Nesting): Mở sau — Đóng trước!",
        html: `
          <p>Bạn có thể đặt một phần tử nằm bên trong phần tử khác (gọi là <strong>phần tử cha — phần tử con</strong>), giống như búp bê Nga Matryoshka. Quy tắc vàng là: <strong>Hộp nào mở sau cùng thì phải đóng lại đầu tiên</strong>, tuyệt đối không đan chéo nhau.</p>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ lồng nhau ĐÚNG chuẩn</span></div>
            <pre><span class="tok-tag">&lt;p&gt;</span>Tôi đang học <span class="tok-tag">&lt;strong&gt;</span>HTML cơ bản<span class="tok-tag">&lt;/strong&gt;</span> rất thú vị.<span class="tok-tag">&lt;/p&gt;</span></pre>
          </div>
          <p>Ở trên: <code>&lt;p&gt;</code> là <strong>cha</strong>, <code>&lt;strong&gt;</code> là <strong>con</strong> nằm trọn bên trong <code>&lt;p&gt;</code>. HTML không phân biệt chữ hoa/thường (<code>&lt;P&gt;</code> vẫn chạy), nhưng <strong>chuẩn quốc tế W3C luôn viết chữ thường toàn bộ</strong> để code sạch và dễ đọc.</p>
        `
      }
    ],
    labId: "lab-2",
    mistakes: {
      wrongTitle: "❌ Sai: Đan chéo thẻ & Quên dấu /",
      wrongHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.84rem;">&lt;p&gt;Chữ &lt;strong&gt;in đậm&lt;/p&gt;&lt;/strong&gt;
&lt;h1&gt;Quên gạch chéo&lt;h1&gt;</pre><p style="margin-top:8px;">Thẻ <code>&lt;strong&gt;</code> mở sau nhưng lại đóng sau <code>&lt;/p&gt;</code> gây vỡ cấu trúc cây DOM.</p>`,
      rightTitle: "✅ Đúng: Mở sau đóng trước, luôn đủ /",
      rightHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.84rem;">&lt;p&gt;Chữ &lt;strong&gt;in đậm&lt;/strong&gt;&lt;/p&gt;
&lt;h1&gt;Đóng thẻ chuẩn&lt;/h1&gt;</pre><p style="margin-top:8px;">Mỗi hộp con nằm gọn hoàn toàn trong hộp cha.</p>`
    },
    exercises: {
      quiz: [
        {
          q: "Đâu là cách phân biệt ĐÚNG giữa Thẻ (Tag) và Phần tử (Element)?",
          options: [
            "Thẻ và Phần tử hoàn toàn giống nhau, không khác gì",
            "<p> là thẻ mở; còn trọn bộ <p>Xin chào</p> mới là một phần tử HTML",
            "Phần tử chỉ là chữ 'Xin chào' ở giữa, không bao gồm thẻ",
            "Thẻ đóng mới gọi là Phần tử"
          ],
          answer: 1,
          explain: "Một Phần tử (Element) = Thẻ mở + Nội dung + Thẻ đóng. Riêng <p> hoặc </p> chỉ là các Thẻ (Tag)."
        },
        {
          q: "Nhóm nào sau đây CHỈ GỒM các phần tử rỗng (Void Elements — không có thẻ đóng)?",
          options: [
            "<p>, <h1>, <div>",
            "<br>, <hr>, <img>",
            "<strong>, <em>, <br>",
            "<img>, <p>, <hr>"
          ],
          answer: 1,
          explain: "<br> (xuống dòng), <hr> (kẻ ngang) và <img> (hình ảnh) đều không bọc nội dung văn bản nên không có thẻ đóng."
        },
        {
          q: "Đoạn mã nào sau đây tuân thủ ĐÚNG quy tắc lồng phần tử (Nesting)?",
          options: [
            "<div><p>Chào <em>bạn</p></em></div>",
            "<p><div>Chào bạn</p></div>",
            "<div><p>Chào <em>bạn</em>!</p></div>",
            "<p>Chào <strong>bạn<p></strong>"
          ],
          answer: 2,
          explain: "Theo nguyên tắc 'Mở sau đóng trước': div mở -> p mở -> em mở -> em đóng -> p đóng -> div đóng."
        },
        {
          q: "Tại sao cộng đồng lập trình web khuyên luôn viết tên thẻ bằng CHỮ THƯỜNG (như <p> thay vì <P>)?",
          options: [
            "Vì trình duyệt báo lỗi và không chạy nếu viết chữ hoa",
            "Vì chữ thường là quy ước chuẩn mực giúp code thống nhất, dễ đọc và tương thích tốt với các công cụ hiện đại",
            "Vì thẻ chữ hoa chỉ dùng cho tiêu đề",
            "Vì bàn phím không gõ được thẻ chữ hoa"
          ],
          answer: 1,
          explain: "HTML không phân biệt hoa/thường khi chạy, nhưng viết chữ thường là tiêu chuẩn ngành (W3C) giúp mã nguồn chuyên nghiệp và đồng bộ."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thành đoạn mã HTML có lồng phần tử đúng quy tắc và có 1 đường kẻ ngang phân cách bên dưới:",
        template: `<{{0}}>Học phần tử HTML cần nhớ quy tắc <{{1}}>mở sau đóng trước</{{2}}>.</p>
<!-- Đường kẻ ngang (phần tử rỗng) -->
<{{3}}>`,
        blanks: [
          { answers: ["p"], placeholder: "thẻ mở" },
          { answers: ["strong", "b", "em"], placeholder: "thẻ con" },
          { answers: ["strong", "b", "em"], placeholder: "thẻ đóng con", matchIndex: 1 },
          { answers: ["hr"], placeholder: "kẻ ngang" }
        ],
        wordBank: ["p", "strong", "hr", "em"]
      },
      codeChallenge: {
        prompt: "Hãy tạo một khung <code>&lt;div&gt;</code> làm phần tử cha. Bên trong nó gồm: một thẻ <code>&lt;h2&gt;</code>, một đường kẻ ngang <code>&lt;hr&gt;</code>, và một thẻ <code>&lt;p&gt;</code> trong đó có ít nhất một cụm từ được lồng trong <code>&lt;strong&gt;</code> đúng quy tắc.",
        starter: `<div>
  <!-- Viết h2, hr, và p có lồng strong vào đây -->
</div>`,
        solution: `<div>
  <h2>Phần tử cha và con</h2>
  <hr>
  <p>Quy tắc vàng khi lồng thẻ là <strong>mở sau thì đóng trước</strong>.</p>
</div>`,
        hint: "Đặt <h2>...</h2>, sau đó <hr>, rồi <p>...<strong>...</strong>...</p> đều nằm trong cặp <div>...</div>.",
        checks: [
          { label: "Có thẻ cha <div> bọc bên ngoài", test: (doc) => !!doc.querySelector("div") },
          { label: "Có <h2> nằm bên trong <div>", test: (doc) => !!(doc.querySelector("div h2") && doc.querySelector("div h2").textContent.trim()) },
          { label: "Có phần tử rỗng <hr> nằm bên trong <div>", test: (doc) => !!doc.querySelector("div hr") },
          { label: "Có thẻ <strong> lồng bên trong <p> (và nằm trong <div>)", test: (doc) => !!(doc.querySelector("div p strong") && doc.querySelector("div p strong").textContent.trim()) }
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi HTML: Sửa đoạn mã lồng thẻ sai",
        prompt: "Đoạn mã dưới đây có 2 lỗi kinh điển (đan chéo thẻ và quên dấu / ở thẻ đóng). Hãy sửa lại cho đúng hoàn toàn!",
        buggyCode: `<section>
  <h3>Ghi chú quan trọng<h3>
  <p>Luôn kiểm tra <em>thẻ đóng</p></em> cẩn thận!
</section>`,
        solution: `<section>
  <h3>Ghi chú quan trọng</h3>
  <p>Luôn kiểm tra <em>thẻ đóng</em> cẩn thận!</p>
</section>`,
        validate: (code) => {
          const clean = code.replace(/\s+/g, " ").trim().toLowerCase();
          const hasH3Close = /<h3>[^<]+<\/h3>/.test(clean);
          const hasProperNest = /<p>[^<]*<em>[^<]+<\/em>[^<]*<\/p>/.test(clean);
          return hasH3Close && hasProperNest;
        },
        feedbackOk: "Xuất sắc! Bạn đã sửa đúng thẻ đóng </h3> và xếp lại thứ tự <em>...</em> nằm gọn trong <p>...</p>.",
        feedbackFail: "Hãy kiểm tra kỹ: thẻ <h3> đã đóng bằng </h3> chưa? Và </em> đã đóng TRƯỚC </p> chưa?"
      }
    }
  },

  // =======================================================
  // BÀI 3: CẤU TRÚC CƠ BẢN CỦA MỘT TỆP HTML
  // =======================================================
  {
    id: 3,
    phase: "Phần I: Nền tảng & Tư duy Web",
    shortTitle: "Cấu trúc tệp HTML chuẩn",
    title: "Bài 3: Cấu trúc cơ bản của một tệp HTML",
    duration: "15 phút",
    difficulty: "Rất quan trọng",
    summary: "Nắm trọn bộ khung xương chuẩn HTML5 và hiểu rõ ý nghĩa từng thẻ, thuộc tính quan trọng trong <head> và <body> thay vì chép máy móc.",
    objectives: [
      "Hiểu tại sao mọi tệp HTML5 đều mở đầu bằng <!DOCTYPE html>",
      "Phân biệt rạch ròi chức năng của <head> (thông tin cho máy) và <body> (nội dung cho người)",
      "Hiểu sâu các thẻ & thuộc tính quan trọng: lang, charset='UTF-8', viewport, title, meta description",
      "Biết cách viết chú thích (Comment) <!-- ... --> để ghi chú code"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Một tệp HTML giống như một Bức Thư Chính Thức",
      body: "<strong>Phong bì (<code>&lt;head&gt;</code>)</strong> ghi thông tin kỹ thuật để bưu điện (trình duyệt & Google) xử lý: mã hóa tiếng Việt, tiêu đề tab, cấu hình màn hình điện thoại — người đọc trang web không thấy trực tiếp trong khung nội dung. <strong>Tờ giấy bên trong (<code>&lt;body&gt;</code>)</strong> là toàn bộ nội dung chữ, ảnh, nút bấm mà người dùng nhìn thấy."
    },
    sections: [
      {
        heading: "1. Bộ khung chuẩn của mọi tệp HTML5",
        html: `
          <div class="code-block">
            <div class="code-block-header"><span>index.html — Khung chuẩn HTML5</span></div>
            <pre><span class="tok-tag">&lt;!DOCTYPE html&gt;</span>
<span class="tok-tag">&lt;html</span> <span class="tok-attr">lang</span>=<span class="tok-val">"vi"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;head&gt;</span>
  <span class="tok-tag">&lt;meta</span> <span class="tok-attr">charset</span>=<span class="tok-val">"UTF-8"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;meta</span> <span class="tok-attr">name</span>=<span class="tok-val">"viewport"</span> <span class="tok-attr">content</span>=<span class="tok-val">"width=device-width, initial-scale=1.0"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;meta</span> <span class="tok-attr">name</span>=<span class="tok-val">"description"</span> <span class="tok-attr">content</span>=<span class="tok-val">"Trang web học HTML đầu tiên của tôi"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;title&gt;</span>Trang web đầu tiên<span class="tok-tag">&lt;/title&gt;</span>
<span class="tok-tag">&lt;/head&gt;</span>
<span class="tok-tag">&lt;body&gt;</span>
  <span class="tok-comment">&lt;!-- Nội dung hiển thị với người dùng đặt ở đây --&gt;</span>
  <span class="tok-tag">&lt;h1&gt;</span>Xin chào Việt Nam!<span class="tok-tag">&lt;/h1&gt;</span>
  <span class="tok-tag">&lt;p&gt;</span>Đây là trang web chuẩn HTML5.<span class="tok-tag">&lt;/p&gt;</span>
<span class="tok-tag">&lt;/body&gt;</span>
<span class="tok-tag">&lt;/html&gt;</span></pre>
          </div>
        `
      },
      {
        heading: "2. Giải mã chi tiết TỪNG thẻ & thuộc tính quan trọng",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thẻ / Thuộc tính</th><th>Vai trò cốt lõi</th><th>Chuyện gì xảy ra nếu thiếu?</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>&lt;!DOCTYPE html&gt;</code></td>
                  <td>Lời khai báo ở dòng đầu tiên: "Tệp này viết theo chuẩn HTML5".</td>
                  <td>Trình duyệt có thể bật chế độ cũ (Quirks Mode) làm lệch giao diện.</td>
                </tr>
                <tr>
                  <td><code>&lt;html lang="vi"&gt;</code></td>
                  <td>Phần tử gốc bọc toàn bộ tài liệu. Thuộc tính <code>lang="vi"</code> báo ngôn ngữ là tiếng Việt.</td>
                  <td>Trình đọc màn hình (cho người khiếm thị) phát âm sai; trình duyệt không biết để gợi ý dịch.</td>
                </tr>
                <tr>
                  <td><code>&lt;head&gt;...&lt;/head&gt;</code></td>
                  <td>Khu vực chứa siêu dữ liệu (metadata), tiêu đề tab, liên kết CSS/icon.</td>
                  <td>Không đặt được tiêu đề tab, không nạp được tiếng Việt UTF-8 và CSS gọn gàng.</td>
                </tr>
                <tr>
                  <td><code>&lt;meta charset="UTF-8"&gt;</code></td>
                  <td>Khai báo bảng mã ký tự quốc tế UTF-8 (hỗ trợ đầy đủ dấu tiếng Việt, emoji).</td>
                  <td><strong>Lỗi phông tiếng Việt!</strong> Chữ "Tiếng Việt" bị biến thành ký tự lạ <code>Tiáº¿ng Viá»‡t</code>.</td>
                </tr>
                <tr>
                  <td><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></td>
                  <td>Bảo điện thoại hiển thị trang đúng tỷ lệ màn hình 100%, không thu nhỏ xíu như bản máy tính.</td>
                  <td>Mở trên điện thoại chữ bé li ti, người dùng phải lấy 2 ngón tay phóng to.</td>
                </tr>
                <tr>
                  <td><code>&lt;meta name="description" ...&gt;</code></td>
                  <td>Đoạn mô tả ngắn hiển thị ngay dưới tiêu đề trên kết quả tìm kiếm Google (SEO).</td>
                  <td>Google phải tự cắt ghép chữ ngẫu nhiên trên trang làm mô tả.</td>
                </tr>
                <tr>
                  <td><code>&lt;title&gt;...&lt;/title&gt;</code></td>
                  <td>Tên trang hiển thị trên <strong>thanh Tab trình duyệt</strong>, dấu trang (Bookmark) và tiêu đề Google.</td>
                  <td>Tab trình duyệt hiển thị tên tệp xấu xí như <code>index.html</code>.</td>
                </tr>
                <tr>
                  <td><code>&lt;body&gt;...&lt;/body&gt;</code></td>
                  <td>Thân trang — chứa MỌI thứ hiển thị ra màn hình (tiêu đề, văn bản, ảnh, bảng, video...).</td>
                  <td>Trang web trắng trơn hoặc cấu trúc bị trình duyệt tự suy đoán lộn xộn.</td>
                </tr>
                <tr>
                  <td><code>&lt;!-- Ghi chú --&gt;</code></td>
                  <td>Chú thích (Comment) dành riêng cho lập trình viên đọc, trình duyệt hoàn toàn bỏ qua.</td>
                  <td>Không lỗi, nhưng khi trang dài hàng trăm dòng bạn sẽ quên mục đích từng khối code.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    labId: "lab-3",
    mistakes: {
      wrongTitle: "❌ Lỗi người mới rất hay mắc",
      wrongHtml: "<p>1. Đặt <code>&lt;h1&gt;</code> hoặc <code>&lt;p&gt;</code> vào bên trong <code>&lt;head&gt;</code>.<br>2. Nhầm lẫn giữa <code>&lt;title&gt;</code> (tên trên tab trình duyệt) và <code>&lt;h1&gt;</code> (tiêu đề to nằm trong trang web).</p>",
      rightTitle: "✅ Ghi nhớ tường minh",
      rightHtml: "<p><strong><code>&lt;head&gt;</code></strong> = cấu hình hậu trường (<code>meta</code>, <code>title</code>, <code>link</code>).<br><strong><code>&lt;body&gt;</code></strong> = sân khấu hiển thị trước mắt người xem (<code>h1</code>, <code>p</code>, <code>img</code>...).</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Dòng mã nào giúp trình duyệt hiển thị chính xác tiếng Việt có dấu (ă, â, đ, ê, ô, ơ, ư) mà không bị lỗi chữ lạ?",
          options: [
            "<html lang='vn'>",
            "<meta charset='UTF-8'>",
            "<title>Tiếng Việt</title>",
            "<!DOCTYPE vietnam>"
          ],
          answer: 1,
          explain: "<meta charset='UTF-8'> quy định bảng mã ký tự Unicode UTF-8 bao phủ toàn bộ tiếng Việt và hầu hết ngôn ngữ thế giới."
        },
        {
          q: "Sự khác biệt giữa thẻ <title> và thẻ <h1> là gì?",
          options: [
            "Giống hệt nhau, dùng thẻ nào cũng được",
            "<title> nằm trong <head> để hiện tên trên thanh Tab trình duyệt; còn <h1> nằm trong <body> để hiện tiêu đề lớn bên trong trang web",
            "<title> có chữ lớn hơn <h1>",
            "<h1> nằm trong <head>, còn <title> nằm trong <body>"
          ],
          answer: 1,
          explain: "<title> là siêu dữ liệu trên Tab trình duyệt/Google; <h1> là tiêu đề hiển thị trực tiếp cho người đọc trong <body>."
        },
        {
          q: "Thuộc tính name='viewport' trong thẻ <meta> có tác dụng chính là gì?",
          options: [
            "Tăng tốc độ mạng internet",
            "Giúp trang web co giãn đúng tỷ lệ trên màn hình điện thoại, máy tính bảng",
            "Đổi màu nền trang web sang màu tối",
            "Bảo vệ mật khẩu người dùng"
          ],
          answer: 1,
          explain: "Viewport viewport width=device-width giúp thiết bị di động hiển thị đúng kích thước màn hình thay vì thu nhỏ bản máy tính."
        },
        {
          q: "Cách viết chú thích (Comment) đúng trong HTML là gì?",
          options: [
            "// Đây là chú thích",
            "/* Đây là chú thích */",
            "<!-- Đây là chú thích -->",
            "# Đây là chú thích"
          ],
          answer: 2,
          explain: "Chú thích HTML bắt đầu bằng <!-- và kết thúc bằng -->. Các cú pháp // hay /* */ thuộc về JS/CSS."
        }
      ],
      fillBlank: {
        prompt: "Hoàn thiện bộ khung cấu trúc chuẩn của một tệp HTML5 bằng cách điền vào 5 chỗ trống:",
        template: `<!{{0}} html>
<html {{1}}="vi">
<head>
  <meta {{2}}="UTF-8">
  <{{3}}>Hồ sơ cá nhân</title>
</head>
<{{4}}>
  <h1>Chào mừng đến với trang của tôi</h1>
</body>
</html>`,
        blanks: [
          { answers: ["DOCTYPE", "doctype"], placeholder: "khai báo" },
          { answers: ["lang"], placeholder: "ngôn ngữ" },
          { answers: ["charset"], placeholder: "bảng mã" },
          { answers: ["title"], placeholder: "tiêu đề tab" },
          { answers: ["body"], placeholder: "thân trang" }
        ],
        wordBank: ["DOCTYPE", "lang", "charset", "title", "body"]
      },
      codeChallenge: {
        prompt: "Hãy viết hoàn chỉnh cấu trúc một tệp HTML5 gồm: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang=\"vi\"&gt;</code>, phần <code>&lt;head&gt;</code> có <code>&lt;meta charset=\"UTF-8\"&gt;</code> và <code>&lt;title&gt;</code>, phần <code>&lt;body&gt;</code> có 1 dòng chú thích <code>&lt;!-- ... --&gt;</code> cùng 1 thẻ <code>&lt;h1&gt;</code>.",
        starter: `<!DOCTYPE html>
<html>
<head>
  <!-- Thêm meta charset UTF-8 và title vào đây -->
</head>
<body>
  <!-- Thêm h1 vào đây -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Trang HTML chuẩn đầu tiên</title>
</head>
<body>
  <!-- Phần nội dung chính -->
  <h1>Cấu trúc tệp HTML5 chuẩn</h1>
</body>
</html>`,
        hint: "Đừng quên thêm lang=\"vi\" vào thẻ <html>, <meta charset=\"UTF-8\"> và <title>...</title> trong <head>.",
        checks: [
          { label: "Khai báo <!DOCTYPE html> ở đầu tệp", test: (doc, raw) => /<!doctype\s+html>/i.test(raw) },
          { label: "Thẻ <html> có thuộc tính lang=\"vi\"", test: (doc, raw) => /<html[^>]*lang\s*=\s*["']vi["']/i.test(raw) },
          { label: "Có <meta charset=\"UTF-8\"> trong <head>", test: (doc, raw) => /<meta[^>]*charset\s*=\s*["']utf-8["']/i.test(raw) },
          { label: "Có thẻ <title> với nội dung trong <head>", test: (doc) => !!(doc.querySelector("head title") && doc.querySelector("head title").textContent.trim().length > 0) },
          { label: "Có thẻ <h1> với nội dung nằm trong <body>", test: (doc) => !!(doc.querySelector("body h1") && doc.querySelector("body h1").textContent.trim().length > 0) }
        ]
      },
      puzzle: {
        type: "order",
        title: "🧩 Ráp bộ khung tệp HTML5 hoàn chỉnh",
        prompt: "Sắp xếp các dòng mã sau theo đúng thứ tự cấu trúc từ trên xuống dưới:",
        correctOrder: [
          "<!DOCTYPE html>",
          '<html lang="vi">',
          "<head>",
          '  <meta charset="UTF-8"><title>Trang chủ</title>',
          "</head>",
          "<body><h1>Xin chào!</h1></body>",
          "</html>"
        ]
      }
    }
  },

  // =======================================================
  // BÀI 4: PHẦN MỀM SOẠN THẢO HTML
  // =======================================================
  {
    id: 4,
    phase: "Phần I: Nền tảng & Tư duy Web",
    shortTitle: "Phần mềm soạn thảo HTML",
    title: "Bài 4: Phần mềm soạn thảo HTML & Quy trình chạy Web",
    duration: "10 phút",
    difficulty: "Thực hành",
    summary: "Biết công cụ nào tốt nhất cho người mới, cách tạo tệp .html chuẩn trên máy tính, phím tắt Emmet '!' thần thánh và tiện ích Live Server.",
    objectives: [
      "Hiểu rằng mã HTML chỉ là văn bản thuần (Plain Text), có thể soạn bằng bất kỳ trình soạn thảo code nào",
      "So sánh các công cụ phổ biến: VS Code (khuyên dùng), Notepad++, Sublime Text, CodePen Online",
      "Thành thạo quy trình 4 bước: Tạo thư mục → Tạo index.html → Gõ ! + Tab → Mở bằng trình duyệt",
      "Biết quy tắc đặt tên tệp/thư mục web chuyên nghiệp (không dấu, không khoảng trắng)"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Tại sao KHÔNG dùng Microsoft Word để viết HTML?",
      body: "Microsoft Word là trình soạn thảo <em>văn bản có định dạng ẩn</em> (chứa hàng nghìn mã định dạng kiểu chữ ngầm làm hỏng code). Trình soạn thảo mã nguồn (Code Editor) như <strong>VS Code</strong> lưu tệp dưới dạng <strong>văn bản thuần (Plain Text)</strong>, đồng thời tô màu cú pháp, tự đóng thẻ và gợi ý lỗi giúp bạn gõ nhanh gấp 5 lần."
    },
    sections: [
      {
        heading: "1. So sánh các phần mềm soạn thảo HTML phổ biến",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Phần mềm</th><th>Điểm mạnh</th><th>Phù hợp với ai?</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Visual Studio Code (VS Code)</strong> ⭐</td>
                  <td>Miễn phí 100%, chuẩn của ngành IT toàn cầu. Có sẵn <strong>Emmet</strong> (gõ <code>!</code> ra khung HTML), gợi ý thẻ, cài được <strong>Live Server</strong> tự tải lại trang khi lưu.</td>
                  <td><strong>Khuyên dùng số 1</strong> cho cả người mới lẫn chuyên nghiệp.</td>
                </tr>
                <tr>
                  <td><strong>Notepad++</strong></td>
                  <td>Siêu nhẹ (chỉ vài MB), mở tức thì trên Windows, có tô màu thẻ HTML cơ bản.</td>
                  <td>Máy tính cấu hình yếu hoặc học nhanh trong phòng thực hành trường học.</td>
                </tr>
                <tr>
                  <td><strong>Sublime Text</strong></td>
                  <td>Tốc độ mở cực nhanh, giao diện gọn gàng, hỗ trợ nhiều con trỏ.</td>
                  <td>Người thích trình soạn thảo tối giản, phản hồi tức thì.</td>
                </tr>
                <tr>
                  <td><strong>CodePen / JSFiddle / HTML Lab này</strong></td>
                  <td>Chạy ngay trên trình duyệt, <strong>không cần cài đặt</strong>, gõ bên trái thấy kết quả bên phải ngay lập tức.</td>
                  <td>Luyện tập nhanh, chia sẻ bài tập hoặc học trên máy không có quyền cài phần mềm.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Quy trình 4 bước tạo trang web đầu tiên trên máy tính (VS Code)",
        html: `
          <ol>
            <li><strong>Bước 1 — Tạo thư mục dự án:</strong> Tạo một thư mục tên không dấu, ví dụ <code>web-dau-tien</code>.</li>
            <li><strong>Bước 2 — Tạo tệp <code>index.html</code>:</strong> Mở thư mục trong VS Code → New File → đặt tên chính xác là <code>index.html</code> (<code>index.html</code> là tên mặc định cho trang chủ của mọi website).</li>
            <li><strong>Bước 3 — Dùng phép màu Emmet:</strong> Gõ đúng 1 ký tự dấu chấm than <code>!</code> rồi nhấn phím <code>Tab</code> (hoặc <code>Enter</code>) → VS Code tự sinh trọn bộ khung HTML5 chuẩn!</li>
            <li><strong>Bước 4 — Lưu và Xem trực tiếp:</strong> Nhấn <code>Ctrl + S</code> để lưu (dấu chấm tròn trên tab biến mất là đã lưu). Chuột phải vào tệp chọn <em>Open with Live Server</em> (hoặc nhấp đúp mở bằng Chrome).</li>
          </ol>
          <div class="callout warn">
            <strong>⚠️ 3 Quy tắc vàng đặt tên tệp HTML:</strong><br>
            1. Luôn viết <strong>chữ thường</strong>, <strong>không dấu tiếng Việt</strong>.<br>
            2. Không dùng dấu cách (khoảng trắng) — hãy nối từ bằng dấu gạch ngang <code>-</code> (ví dụ: <code>gioi-thieu.html</code> thay vì <code>Giới thiệu.html</code>).<br>
            3. Kiểm tra kỹ đuôi tệp là <code>.html</code>, tránh bị Windows giấu đuôi thành <code>index.html.txt</code>!
          </div>
        `
      }
    ],
    labId: "lab-4",
    mistakes: {
      wrongTitle: "❌ 2 Lỗi khiến người mới 'sửa code mà web không đổi'",
      wrongHtml: "<p>1. Sửa code xong nhưng <strong>quên nhấn Ctrl + S (Lưu)</strong> rồi ra trình duyệt bấm F5.<br>2. Lưu tệp bằng Notepad Windows mặc định khiến tệp có tên ẩn là <code>bai1.html.txt</code> nên mở ra toàn thấy chữ thô.</p>",
      rightTitle: "✅ Thói quen chuyên nghiệp",
      rightHtml: "<p>Bật chế độ <strong>Auto Save</strong> trong VS Code (File → Auto Save) và cài tiện ích <strong>Live Server</strong>: bạn gõ đến đâu, trang web tự cập nhật đến đó!</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Tại sao KHÔNG nên dùng Microsoft Word để soạn mã HTML?",
          options: [
            "Vì Microsoft Word không gõ được dấu < và >",
            "Vì Word chèn thêm nhiều mã định dạng ẩn, không lưu dạng văn bản thuần (Plain Text) chuẩn cho mã nguồn",
            "Vì Word chỉ mở được trên máy Mac",
            "Vì trình duyệt chặn các tệp tạo từ Word"
          ],
          answer: 1,
          explain: "Mã HTML phải là tệp văn bản thuần (Plain Text) với đuôi .html. Code Editor như VS Code tạo văn bản thuần sạch sẽ kèm tô màu cú pháp."
        },
        {
          q: "Trong VS Code, tổ hợp phím tắt Emmet nào tạo nhanh toàn bộ bộ khung chuẩn HTML5?",
          options: [
            "Gõ html5 rồi nhấn Space",
            "Gõ dấu chấm than ! rồi nhấn Tab (hoặc Enter)",
            "Nhấn Ctrl + H",
            "Gõ start rồi nhấn Shift"
          ],
          answer: 1,
          explain: "Trong tệp có đuôi .html trên VS Code, chỉ cần gõ ! rồi nhấn Tab/Enter, Emmet sẽ bung ra đầy đủ <!DOCTYPE html>, <html>, <head>, <body>."
        },
        {
          q: "Tên tệp nào sau đây được đặt ĐÚNG chuẩn chuyên nghiệp cho trang giới thiệu website?",
          options: [
            "Giới Thiệu Bản Thân.html",
            "gioi thieu.HTML",
            "gioi-thieu.html",
            "gioi-thieu.html.txt"
          ],
          answer: 2,
          explain: "Tên tệp web chuẩn nên viết chữ thường, không dấu, dùng gạch ngang '-' thay dấu cách và kết thúc đúng bằng .html."
        },
        {
          q: "Tiện ích (Extension) nào trong VS Code giúp trang web tự động làm mới (refresh) mỗi khi bạn lưu code?",
          options: [
            "Live Server",
            "Photoshop Viewer",
            "Excel Converter",
            "PDF Reader"
          ],
          answer: 0,
          explain: "Live Server mở một máy chủ cục bộ (localhost) và tự động tải lại trình duyệt ngay khi bạn lưu tệp HTML."
        }
      ],
      fillBlank: {
        prompt: "Điền vào chỗ trống để hoàn thành quy trình tạo và chạy một dự án HTML chuẩn:",
        template: `1. Tên tệp trang chủ mặc định của mọi website: {{0}}.html
2. Ký tự viết tắt Emmet trong VS Code để sinh khung HTML5: {{1}} (rồi nhấn Tab)
3. Phím tắt lưu tệp trên Windows trước khi tải lại trình duyệt: Ctrl + {{2}}
4. Tên tệp hợp lệ thay cho "Liên Hệ.html": {{3}}.html`,
        blanks: [
          { answers: ["index"], placeholder: "trang chủ" },
          { answers: ["!"], placeholder: "ký tự" },
          { answers: ["S", "s"], placeholder: "phím" },
          { answers: ["lien-he"], placeholder: "tên chuẩn" }
        ],
        wordBank: ["index", "!", "S", "lien-he"]
      },
      codeChallenge: {
        prompt: "Giả lập kết quả sau khi bạn gõ <code>! + Tab</code> trong VS Code và hoàn thiện trang chủ <code>index.html</code>: hãy tạo tiêu đề tab là <code>Trang Chủ - Học Web</code> và trong <code>&lt;body&gt;</code> có thẻ <code>&lt;h1&gt;</code> cùng 1 thẻ <code>&lt;p&gt;</code> mô tả phần mềm bạn chọn dùng.",
        starter: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title></title>
</head>
<body>

</body>
</html>`,
        solution: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Trang Chủ - Học Web</title>
</head>
<body>
  <h1>Trang web đầu tiên từ VS Code</h1>
  <p>Tôi sử dụng Visual Studio Code kết hợp Live Server để lập trình HTML.</p>
</body>
</html>`,
        hint: "Điền chữ 'Trang Chủ - Học Web' vào thẻ <title>, sau đó thêm <h1> và <p> vào bên trong <body>.",
        checks: [
          { label: "Thẻ <title> có chứa 'Trang Chủ'", test: (doc) => /trang\s*chủ/i.test(doc.querySelector("title")?.textContent || "") },
          { label: "Có thẻ <h1> có nội dung trong <body>", test: (doc) => (doc.querySelector("body h1")?.textContent.trim().length || 0) >= 3 },
          { label: "Có thẻ <p> có nội dung trong <body>", test: (doc) => (doc.querySelector("body p")?.textContent.trim().length || 0) >= 5 }
        ]
      },
      puzzle: {
        type: "order",
        title: "🧩 Sắp xếp quy trình làm việc chuẩn trong VS Code",
        prompt: "Sắp xếp 4 thao tác sau theo đúng trình tự hợp lý:",
        correctOrder: [
          "1. Tạo thư mục dự án không dấu (ví dụ: hoc-html) và mở bằng VS Code",
          "2. Tạo tệp mới đặt tên là index.html",
          "3. Gõ ! rồi nhấn Tab để tạo khung HTML5 và viết nội dung trong <body>",
          "4. Lưu tệp (Ctrl + S) và mở bằng Live Server để xem kết quả trực tiếp"
        ]
      }
    }
  },

  // =======================================================
  // BÀI 5: THUỘC TÍNH THẺ & ĐỊNH DẠNG TRÌNH BÀY VĂN BẢN
  // =======================================================
  {
    id: 5,
    phase: "Phần II: Định dạng & Cấu trúc Nội dung",
    shortTitle: "Thuộc tính & Trình bày văn bản",
    title: "Bài 5: Thuộc tính thẻ & Các thẻ định dạng trình bày văn bản",
    duration: "16 phút",
    difficulty: "Trọng tâm",
    summary: "Hiểu cơ chế Thuộc tính (Attribute) cấp thêm thông tin cho thẻ, và làm chủ hệ thống phân cấp tiêu đề h1–h6 cùng các thẻ tổ chức văn bản.",
    objectives: [
      "Nắm chắc cú pháp thuộc tính: ten-thuoc-tinh=\"gia-tri\" và vị trí luôn nằm trong thẻ mở",
      "Hiểu các thuộc tính toàn cục quan trọng: id, class, title, lang",
      "Sử dụng đúng cấp bậc tiêu đề từ <h1> đến <h6> theo cấu trúc nội dung (không phải để chỉnh to nhỏ)",
      "Phân biệt rõ vai trò của <p>, <br>, <hr>, <pre> và <blockquote>"
    ],
    mentalModel: {
      badge: "🧠 BẢN CHẤT CỐT LÕI",
      title: "Thẻ là 'Danh từ' — Thuộc tính là 'Tính từ bổ sung thông tin'",
      body: "Nếu thẻ <code>&lt;a&gt;</code> nói 'Đây là một chiếc cửa liên kết', thì <strong>thuộc tính</strong> <code>href=\"https://google.com\"</code> bổ sung: 'Chiếc cửa này mở ra đâu'. Nếu thẻ <code>&lt;h1&gt;</code> là 'Tiêu đề bài báo', thì <code>&lt;h2&gt;</code> là 'Tên các mục lớn', <code>&lt;h3&gt;</code> là 'Mục nhỏ bên trong mục lớn' — hệt như <strong>Mục lục của một cuốn sách</strong>!"
    },
    sections: [
      {
        heading: "1. Thuộc tính thẻ (HTML Attributes) là gì?",
        html: `
          <p>Thuộc tính cung cấp <strong>thông tin bổ sung</strong> hoặc <strong>cấu hình hành vi</strong> cho một phần tử HTML. Mọi thuộc tính đều tuân theo 3 nguyên tắc bất biến:</p>
          <ul>
            <li><strong>Luôn viết bên trong Thẻ Mở</strong> (không bao giờ viết ở thẻ đóng!).</li>
            <li>Cấu trúc cặp: <code>tên-thuộc-tính="giá-trị"</code> (giá trị luôn bọc trong dấu ngoặc kép <code>"..."</code>).</li>
            <li>Một thẻ có thể có <strong>nhiều thuộc tính</strong>, cách nhau bởi dấu cách.</li>
          </ul>
          <div class="code-block">
            <div class="code-block-header"><span>Ví dụ nhiều thuộc tính trong một thẻ mở</span></div>
            <pre><span class="tok-tag">&lt;p</span> <span class="tok-attr">id</span>=<span class="tok-val">"doan-mo-dau"</span> <span class="tok-attr">class</span>=<span class="tok-val">"noi-bat"</span> <span class="tok-attr">title</span>=<span class="tok-val">"Di chuột vào sẽ thấy dòng chú thích này!"</span><span class="tok-tag">&gt;</span>
  Đoạn văn này mang 3 thuộc tính toàn cục.
<span class="tok-tag">&lt;/p&gt;</span></pre>
          </div>
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thuộc tính toàn cục</th><th>Tác dụng</th><th>Ví dụ ứng dụng</th></tr>
              </thead>
              <tbody>
                <tr><td><code>id="..."</code></td><td>Định danh <strong>duy nhất</strong> cho 1 phần tử trên cả trang (như số CCCD).</td><td>Tạo điểm neo nhảy tới mục cụ thể (<code>#chuong-2</code>).</td></tr>
                <tr><td><code>class="..."</code></td><td>Phân nhóm phần tử (nhiều thẻ có thể dùng chung 1 class).</td><td>Gắn nhãn chung để CSS trang trí đồng loạt.</td></tr>
                <tr><td><code>title="..."</code></td><td>Hiển thị hộp gợi ý nhỏ (tooltip) khi người dùng rê chuột vào.</td><td>Giải thích từ viết tắt hoặc mô tả thêm.</td></tr>
                <tr><td><code>style="..."</code></td><td>Thêm quy tắc định dạng CSS trực tiếp lên riêng phần tử đó.</td><td>Đổi màu chữ, căn giữa nhanh (sẽ học kỹ ở Bài 6).</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: "2. Hệ thống Tiêu đề từ <h1> đến <h6>",
        html: `
          <p>HTML cung cấp đúng <strong>6 cấp độ tiêu đề</strong>, từ quan trọng nhất (<code>&lt;h1&gt;</code>) đến ít quan trọng nhất (<code>&lt;h6&gt;</code>):</p>
          <ul>
            <li><code>&lt;h1&gt;</code>: Tiêu đề chính duy nhất của cả trang (mỗi trang chuẩn SEO chỉ nên có <strong>1 thẻ h1</strong>).</li>
            <li><code>&lt;h2&gt;</code>: Các chương/mục lớn trong trang.</li>
            <li><code>&lt;h3&gt;</code>: Các tiểu mục con nằm bên trong <code>&lt;h2&gt;</code> (và tương tự xuống tới <code>&lt;h6&gt;</code>).</li>
          </ul>
          <div class="callout warn">
            <strong>⚠️ Đừng dùng <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code> chỉ vì muốn chữ to hay chữ nhỏ!</strong> Dùng đúng cấp bậc giúp công cụ tìm kiếm (Google) hiểu dàn ý bài viết. Muốn chỉnh kích cỡ chữ, ta dùng CSS (<code>font-size</code>).
          </div>
        `
      },
      {
        heading: "3. Các thẻ định dạng & trình bày đoạn văn bản",
        html: `
          <div class="info-table-wrap">
            <table class="info-table">
              <thead>
                <tr><th>Thẻ</th><th>Tên đầy đủ & Bản chất</th><th>Đặc điểm hiển thị cần nhớ</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>&lt;p&gt;...&lt;/p&gt;</code></td>
                  <td>Paragraph — Đoạn văn bản</td>
                  <td>Tự động xuống dòng và tạo khoảng hở trên/dưới. <strong>Lưu ý:</strong> Trình duyệt tự gộp nhiều dấu cách hoặc phím Enter thừa bên trong <code>&lt;p&gt;</code> thành 1 dấu cách duy nhất!</td>
                </tr>
                <tr>
                  <td><code>&lt;br&gt;</code></td>
                  <td>Line Break — Ngắt dòng</td>
                  <td>Thẻ rỗng. Ép xuống dòng ngay lập tức trong cùng 1 đoạn (dùng cho địa chỉ, khổ thơ). Không dùng nhiều <code>&lt;br&gt;</code> liên tiếp để tạo khoảng trống lớn!</td>
                </tr>
                <tr>
                  <td><code>&lt;hr&gt;</code></td>
                  <td>Horizontal Rule — Phân tách chủ đề</td>
                  <td>Thẻ rỗng. Vẽ 1 đường kẻ ngang báo hiệu chuyển sang chủ đề mới.</td>
                </tr>
                <tr>
                  <td><code>&lt;pre&gt;...&lt;/pre&gt;</code></td>
                  <td>Preformatted Text — Văn bản giữ nguyên định dạng</td>
                  <td><strong>Giữ nguyên mọi dấu cách và xuống dòng</strong> đúng như bạn gõ trong code (rất hay dùng để in thơ căn lề nghệ thuật hoặc đoạn code).</td>
                </tr>
                <tr>
                  <td><code>&lt;blockquote&gt;</code></td>
                  <td>Block Quotation — Trích dẫn dài</td>
                  <td>Đánh dấu câu nói trích dẫn từ nguồn khác, thường tự thụt lề vào trong.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    labId: "lab-5",
    mistakes: {
      wrongTitle: "❌ Lỗi gõ 10 dấu cách hoặc bấm Enter trong <p>",
      wrongHtml: `<pre style="margin:0;font-family:var(--font-mono);font-size:0.82rem;">&lt;p&gt;Dòng 1
Dòng 2     cách rất xa&lt;/p&gt;</pre><p style="margin-top:8px;">Trình duyệt sẽ gộp tất cả thành: <em>"Dòng 1 Dòng 2 cách rất xa"</em> trên cùng 1 dòng!</p>`,
      rightTitle: "✅ Dùng đúng thẻ theo ý định",
      rightHtml: "<p>Muốn xuống dòng trong khổ thơ → dùng <code>&lt;br&gt;</code>.<br>Muốn tách 2 ý riêng biệt → dùng 2 thẻ <code>&lt;p&gt;</code>.<br>Muốn giữ nguyên khoảng trắng & Enter → dùng <code>&lt;pre&gt;</code>.</p>"
    },
    exercises: {
      quiz: [
        {
          q: "Thuộc tính HTML luôn được đặt ở vị trí nào?",
          options: [
            "Bên trong thẻ đóng </p>",
            "Bên trong thẻ mở <p ...>",
            "Ở giữa nội dung văn bản",
            "Đặt bên ngoài cặp dấu < >"
          ],
          answer: 1,
          explain: "Mọi thuộc tính HTML (như id, class, title, href, src) luôn nằm trong thẻ mở theo dạng tên=\"giá trị\"."
        },
        {
          q: "Vì sao khi bạn nhấn Enter 5 lần bên trong một thẻ <p>, trình duyệt vẫn chỉ hiển thị trên 1 dòng duy nhất?",
          options: [
            "Vì bàn phím bị lỗi",
            "Vì trình duyệt HTML mặc định gộp các khoảng trắng và xuống dòng liên tiếp thành 1 khoảng trắng đơn (Whitespace Collapsing)",
            "Vì thẻ <p> chỉ hiển thị được 10 từ",
            "Vì thiếu thẻ <h1>"
          ],
          answer: 1,
          explain: "Trình duyệt bỏ qua các khoảng trắng/Enter thừa trong code để bạn có thể thụt lề code cho đẹp. Muốn ngắt dòng phải dùng <br>, tách đoạn dùng <p> mới, hoặc giữ nguyên định dạng dùng <pre>."
        },
        {
          q: "Thẻ nào giữ nguyên toàn bộ khoảng trắng và dấu xuống dòng đúng hệt như lúc bạn gõ trong mã nguồn?",
          options: [
            "<p>",
            "<h1>",
            "<pre>",
            "<hr>"
          ],
          answer: 2,
          explain: "<pre> (Preformatted text) bảo trình duyệt giữ nguyên vẹn khoảng trắng, tab và dấu xuống dòng."
        },
        {
          q: "Theo nguyên tắc cấu trúc và SEO chuẩn, một trang web thông thường nên có bao nhiêu thẻ <h1>?",
          options: [
            "Càng nhiều càng tốt (10–20 thẻ)",
            "Đúng 1 thẻ <h1> đại diện cho tiêu đề chính của trang, các mục nhỏ dùng <h2>, <h3>...",
            "Không bao giờ dùng <h1>, chỉ dùng <h6>",
            "Phải có ít nhất 6 thẻ <h1>"
          ],
          answer: 1,
          explain: "Mỗi trang nên có 1 <h1> duy nhất như tên cuốn sách, tiếp theo là <h2> cho các chương và <h3> cho mục con để tạo cấu trúc dàn ý mạch lạc."
        }
      ],
      fillBlank: {
        prompt: "Điền đúng tên thẻ và thuộc tính để tạo tiêu đề chính, đường phân cách, khổ thơ ngắt dòng và hộp gợi ý khi rê chuột:",
        template: `<{{0}} title="Tiêu đề chính của bài">Bốn Mùa Việt Nam</h1>
<{{1}}>
<p {{2}}="doan-tho">
  Xuân sang hoa nở ngập trời,<{{3}}>
  Hạ về phượng đỏ rạng ngời sân trường.
</p>`,
        blanks: [
          { answers: ["h1"], placeholder: "tiêu đề cấp 1" },
          { answers: ["hr"], placeholder: "đường kẻ" },
          { answers: ["id", "class"], placeholder: "thuộc tính định danh" },
          { answers: ["br"], placeholder: "ngắt dòng" }
        ],
        wordBank: ["h1", "hr", "id", "br"]
      },
      codeChallenge: {
        prompt: "Hãy xây dựng một bài giới thiệu ngắn chuẩn cấu trúc gồm: 1 thẻ <code>&lt;h1&gt;</code> có thuộc tính <code>title</code>, 1 thẻ <code>&lt;h2&gt;</code>, 1 đoạn văn <code>&lt;p&gt;</code> có dùng thẻ <code>&lt;br&gt;</code> để xuống dòng, và 1 đường kẻ ngang <code>&lt;hr&gt;</code>.",
        starter: `<!-- Viết mã HTML của bạn ở đây -->
`,
        solution: `<h1 title="Bài viết giới thiệu bản thân">Hành Trình Học Web</h1>
<h2>Mục tiêu của tôi</h2>
<p>Tuần 1: Nắm vững bản chất HTML.<br>Tuần 2: Bắt đầu thiết kế giao diện với CSS.</p>
<hr>`,
        hint: "Thêm thuộc tính title=\"...\" vào trong thẻ mở <h1 title=\"...\">, đừng quên <br> nằm trong <p>.",
        checks: [
          { label: "Có thẻ <h1> mang thuộc tính title", test: (doc) => !!(doc.querySelector("h1[title]") && doc.querySelector("h1").getAttribute("title").trim()) },
          { label: "Có thẻ tiêu đề cấp 2 <h2> có nội dung", test: (doc) => !!(doc.querySelector("h2") && doc.querySelector("h2").textContent.trim()) },
          { label: "Có thẻ <p> chứa thẻ ngắt dòng <br> bên trong", test: (doc) => !!doc.querySelector("p br") },
          { label: "Có đường kẻ phân tách <hr>", test: (doc) => !!doc.querySelector("hr") }
        ]
      },
      puzzle: {
        type: "debug",
        title: "🐞 Săn lỗi thuộc tính & cấp bậc tiêu đề",
        prompt: "Tìm và sửa 2 lỗi trong đoạn mã sau: (1) thuộc tính bị viết nhầm sang thẻ đóng, (2) dùng sai thẻ đóng cho tiêu đề.",
        buggyCode: `<h1 >Tin công nghệ mới</h2>
<p>Trí tuệ nhân tạo đang hỗ trợ học lập trình hiệu quả hơn.</p id="mo-ta">`,
        solution: `<h1>Tin công nghệ mới</h1>
<p id="mo-ta">Trí tuệ nhân tạo đang hỗ trợ học lập trình hiệu quả hơn.</p>`,
        validate: (code) => {
          const hasH1 = /<h1[^>]*>[^<]+<\/h1>/i.test(code);
          const hasPAttrInOpen = /<p\s+id\s*=\s*["']mo-ta["'][^>]*>[^<]+<\/p>/i.test(code);
          return hasH1 && hasPAttrInOpen;
        },
        feedbackOk: "Chuẩn xác! Thuộc tính id=\"mo-ta\" đã được chuyển về thẻ mở <p> và thẻ tiêu đề <h1> đã đóng đúng bằng </h1>.",
        feedbackFail: "Kiểm tra lại: <h1> phải đóng bằng </h1>, và thuộc tính id=\"mo-ta\" phải nằm bên trong thẻ mở <p id=\"mo-ta\">."
      }
    }
  }
];
