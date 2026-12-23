/* =========================================================
   HTML LAB — 10 Interactive Visual Laboratories
   Each lesson has a bespoke, visual, hands-on simulation
   ========================================================= */

window.HTML_LABS = (function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Generate a real playable short pleasant WAV tone offline as a Data URI
  function createOfflineWavDataUri(notes = [523.25, 659.25, 783.99, 1046.5], stepSec = 0.4) {
    const sampleRate = 8000;
    const duration = notes.length * stepSec;
    const numSamples = Math.floor(sampleRate * duration);
    const buffer = new ArrayBuffer(44 + numSamples);
    const view = new DataView(buffer);

    function writeStr(offset, s) {
      for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
    }
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples, true);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const noteIdx = Math.min(notes.length - 1, Math.floor(t / stepSec));
      const freq = notes[noteIdx];
      const localT = t % stepSec;
      const env = Math.max(0, 1 - (localT / stepSec) * 0.72);
      const sample = 128 + Math.round(52 * env * Math.sin(2 * Math.PI * freq * t));
      view.setUint8(44 + i, sample);
    }

    let binary = "";
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return "data:audio/wav;base64," + btoa(binary);
  }

  // =======================================================
  // LAB 1: HTML + CSS + JS 3-Layer Visualizer
  // =======================================================
  function renderLab1(container) {
    let layers = { html: true, css: false, js: false };
    let likes = 0;

    function draw() {
      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 1: Bật / Tắt 3 Trụ Cột Web (HTML — CSS — JS)</h2>
            <p>Thử bật từng lớp để thấy tận mắt HTML làm gì, CSS làm gì và JavaScript làm gì!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip active" disabled>🦴 1. HTML (Khung xương — luôn bật)</button>
            <button class="lab-chip ${layers.css ? "active" : ""}" id="l1-toggle-css">🎨 2. CSS (Trang phục): ${layers.css ? "ĐANG BẬT" : "Đang tắt"}</button>
            <button class="lab-chip ${layers.js ? "active" : ""}" id="l1-toggle-js">⚡ 3. JavaScript (Tương tác): ${layers.js ? "ĐANG BẬT" : "Đang tắt"}</button>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã nguồn trình duyệt đang đọc</div>
              <div class="code-block" style="margin:0;">
                <pre><span class="tok-comment">&lt;!-- Lớp 1: HTML (Nội dung & Cấu trúc) --&gt;</span>
<span class="tok-tag">&lt;h2&gt;</span>Thẻ Sinh Viên Web<span class="tok-tag">&lt;/h2&gt;</span>
<span class="tok-tag">&lt;p&gt;</span>Học viên: Nguyễn Minh Anh<span class="tok-tag">&lt;/p&gt;</span>
<span class="tok-tag">&lt;button&gt;</span>Thích bài viết (${likes})<span class="tok-tag">&lt;/button&gt;</span>${layers.css ? `

<span class="tok-comment">/* Lớp 2: CSS (ĐANG BẬT - Màu sắc & Bo góc) */</span>
<span class="tok-attr">background</span>: <span class="tok-val">linear-gradient(#eef2ff, #fff)</span>;
<span class="tok-attr">border-radius</span>: <span class="tok-val">14px</span>; <span class="tok-attr">color</span>: <span class="tok-val">#312e81</span>;` : ""}${layers.js ? `

<span class="tok-comment">// Lớp 3: JavaScript (ĐANG BẬT - Đếm lượt bấm)</span>
button.<span class="tok-attr">onclick</span> = () =&gt; likes++;` : ""}</pre>
              </div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Kết quả hiển thị trên Trình duyệt</div>
              <div class="lab-preview-frame" style="${layers.css ? "background:linear-gradient(135deg,#eef2ff,#e0f2fe);border:2px solid #6366f1;border-radius:16px;padding:22px;box-shadow:0 8px 20px rgba(79,70,229,0.15);" : "font-family:Times New Roman, serif;"}">
                <h2 style="${layers.css ? "margin:0 0 8px;color:#312e81;font-family:var(--font-sans);font-size:1.3rem;" : "margin:0 0 10px;"}">Thẻ Sinh Viên Web</h2>
                <p style="${layers.css ? "margin:0 0 14px;color:#334155;font-family:var(--font-sans);" : "margin:0 0 12px;"}">Học viên: <strong>Nguyễn Minh Anh</strong></p>
                <button id="l1-like-btn" type="button" style="${layers.css ? "background:#4f46e5;color:#fff;border:none;padding:9px 16px;border-radius:10px;font-weight:700;cursor:pointer;" : "cursor:pointer;"}">
                  ❤️ Thích bài viết (${likes})
                </button>
                <div id="l1-js-msg" style="margin-top:10px;font-size:0.82rem;color:#64748b;font-family:var(--font-sans);">
                  ${layers.js ? "✅ JavaScript đang bật: Hãy bấm nút bên trên để thấy số tăng!" : "ℹ️ JavaScript đang tắt: Nút hiện ra nhờ HTML nhưng bấm chưa có phản ứng."}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelector("#l1-toggle-css").addEventListener("click", () => {
        layers.css = !layers.css;
        draw();
      });
      container.querySelector("#l1-toggle-js").addEventListener("click", () => {
        layers.js = !layers.js;
        draw();
      });
      container.querySelector("#l1-like-btn").addEventListener("click", () => {
        if (layers.js) {
          likes++;
          draw();
        } else {
          const msg = container.querySelector("#l1-js-msg");
          msg.style.color = "#dc2626";
          msg.textContent = "⚠️ Bạn vừa bấm nút nhưng JS đang tắt nên không có chuyện gì xảy ra! Hãy bật lớp JavaScript ở trên thử xem.";
        }
      });
    }
    draw();
  }

  // =======================================================
  // LAB 2: Element Anatomy X-Ray Microscope
  // =======================================================
  function renderLab2(container) {
    const parts = [
      {
        id: "open",
        cls: "p-open",
        text: "&lt;p",
        title: "1. Bắt đầu Thẻ Mở (Opening Tag)",
        desc: "Bắt đầu bằng dấu <code>&lt;</code> kèm tên thẻ <code>p</code> (Paragraph — đoạn văn). Báo cho trình duyệt biết chuẩn bị tạo một đoạn văn bản."
      },
      {
        id: "attr",
        cls: "p-attr",
        text: ' class="chao-mung"',
        title: "2. Thuộc tính bên trong Thẻ Mở (Attribute)",
        desc: "Cung cấp thông tin bổ sung cho thẻ. Luôn nằm TRƯỚC dấu <code>&gt;</code> của thẻ mở theo cú pháp <code>tên=\"giá trị\"</code>."
      },
      {
        id: "open-end",
        cls: "p-open",
        text: "&gt;",
        title: "3. Kết thúc Thẻ Mở",
        desc: "Dấu ngoặc nhọn đóng <code>&gt;</code> kết thúc phần thẻ mở, mở ra không gian cho nội dung."
      },
      {
        id: "content",
        cls: "p-content",
        text: "Học HTML từ bản chất!",
        title: "4. Nội dung của Phần tử (Content)",
        desc: "Phần chữ (hoặc các phần tử con khác) mà người dùng thực sự nhìn thấy trên màn hình trình duyệt."
      },
      {
        id: "close",
        cls: "p-close",
        text: "&lt;/p&gt;",
        title: "5. Thẻ Đóng (Closing Tag)",
        desc: "Bắt buộc có dấu gạch chéo xuôi <code>/</code> ngay sau dấu <code>&lt;</code> để đóng nắp hộp phần tử <code>p</code> lại!"
      }
    ];
    let activeId = "open";

    function draw() {
      const current = parts.find(p => p.id === activeId) || parts[0];
      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 2: Kính Hiển Vi Giải Phẫu Phần Tử HTML</h2>
            <p>Bấm vào từng mảnh ghép được tô màu bên dưới để hiểu chính xác vai trò của nó.</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="anatomy-strip">
            ${parts.map(p => `<span class="anatomy-part ${p.cls} ${p.id === activeId ? "active" : ""}" data-part="${p.id}">${p.text}</span>`).join("")}
          </div>
          <div class="anatomy-explain">
            <h3 style="margin:0 0 6px;font-size:1rem;">${current.title}</h3>
            <p style="margin:0;color:var(--text-soft);">${current.desc}</p>
          </div>
          <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;font-size:0.82rem;">
            <span class="pill">Trọn bộ 5 mảnh trên = 1 Phần tử (Element)</span>
            <span class="pill teal">Riêng &lt;p ...&gt; hoặc &lt;/p&gt; = Thẻ (Tag)</span>
          </div>
        </div>
      `;
      container.querySelectorAll("[data-part]").forEach(el => {
        el.addEventListener("click", () => {
          activeId = el.getAttribute("data-part");
          draw();
        });
      });
    }
    draw();
  }

  // =======================================================
  // LAB 3: Document Skeleton & UTF-8 / Viewport Live Simulator
  // =======================================================
  function renderLab3(container) {
    let hasUtf8 = true;
    let tabTitle = "Trang Học HTML";
    let bodyHeading = "Xin chào Tiếng Việt có dấu!";

    function draw() {
      const displayedHeading = hasUtf8
        ? bodyHeading
        : "Xin chÃ o Tiáº¿ng Viá»‡t cÃ³ dáº¥u! (Lá»—i mÃ£ hÃ³a!)";
      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 3: Thử Tắt &lt;meta charset="UTF-8"&gt; và Đổi &lt;title&gt;</h2>
            <p>Trải nghiệm trực tiếp lý do từng dòng trong &lt;head&gt; tồn tại — học một lần nhớ trọn đời!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip ${hasUtf8 ? "active" : ""}" id="l3-utf8">
              ${hasUtf8 ? "✅ Đang bật &lt;meta charset='UTF-8'&gt;" : "❌ Đã XÓA &lt;meta charset='UTF-8'&gt;"}
            </button>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Sửa <code>&lt;title&gt;</code>:
              <input id="l3-title-in" type="text" value="${esc(tabTitle)}" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);width:185px;" />
            </label>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Cấu trúc &lt;head&gt; &amp; &lt;body&gt;</div>
              <div class="code-block" style="margin:0;">
                <pre><span class="tok-tag">&lt;!DOCTYPE html&gt;</span>
<span class="tok-tag">&lt;html</span> <span class="tok-attr">lang</span>=<span class="tok-val">"vi"</span><span class="tok-tag">&gt;</span>
<span class="tok-tag">&lt;head&gt;</span>
  ${hasUtf8
    ? `<span class="tok-tag">&lt;meta</span> <span class="tok-attr">charset</span>=<span class="tok-val">"UTF-8"</span><span class="tok-tag">&gt;</span>`
    : `<span class="tok-comment">&lt;!-- ĐÃ XÓA charset="UTF-8" --&gt;</span>`}
  <span class="tok-tag">&lt;title&gt;</span>${esc(tabTitle) || "(trống)"}<span class="tok-tag">&lt;/title&gt;</span>
<span class="tok-tag">&lt;/head&gt;</span>
<span class="tok-tag">&lt;body&gt;</span>
  <span class="tok-tag">&lt;h1&gt;</span>${esc(bodyHeading)}<span class="tok-tag">&lt;/h1&gt;</span>
<span class="tok-tag">&lt;/body&gt;</span>
<span class="tok-tag">&lt;/html&gt;</span></pre>
              </div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Mô phỏng Cửa sổ Trình duyệt Chrome</div>
              <div style="border:1px solid var(--border-strong);border-radius:10px;overflow:hidden;background:#fff;color:#0f172a;">
                <div style="background:#e2e8f0;padding:8px 10px 0;display:flex;align-items:center;gap:8px;">
                  <div style="display:flex;gap:5px;padding-bottom:8px;">
                    <span style="width:10px;height:10px;border-radius:50%;background:#ef4444;display:inline-block;"></span>
                    <span style="width:10px;height:10px;border-radius:50%;background:#f59e0b;display:inline-block;"></span>
                    <span style="width:10px;height:10px;border-radius:50%;background:#10b981;display:inline-block;"></span>
                  </div>
                  <div style="background:#fff;padding:5px 14px;border-radius:8px 8px 0 0;font-size:0.8rem;font-weight:700;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                    🌐 ${esc(tabTitle) || "index.html"}
                  </div>
                </div>
                <div style="padding:18px;">
                  <h2 style="margin:0 0 8px;font-size:1.25rem;color:${hasUtf8 ? "#0f172a" : "#dc2626"};">${esc(displayedHeading)}</h2>
                  <p style="margin:0;font-size:0.84rem;color:#475569;">
                    ${hasUtf8
                      ? "✅ Nhờ có <code>charset=\"UTF-8\"</code>, mọi dấu tiếng Việt hiển thị hoàn hảo! Và hãy để ý tên trên thanh Tab ở trên chính là nội dung của <code>&lt;title&gt;</code>."
                      : "❌ Thiếu <code>charset=\"UTF-8\"</code>, trình duyệt hiểu sai mã hóa (Mojibake) khiến toàn bộ tiếng Việt có dấu bị vỡ nát!"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      container.querySelector("#l3-utf8").addEventListener("click", () => {
        hasUtf8 = !hasUtf8;
        draw();
      });
      const input = container.querySelector("#l3-title-in");
      input.addEventListener("input", (e) => {
        tabTitle = e.target.value;
        draw();
        const refocused = container.querySelector("#l3-title-in");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(tabTitle.length, tabTitle.length);
        }
      });
    }
    draw();
  }

  // =======================================================
  // LAB 4: Emmet '!' + Tab Interactive Simulator
  // =======================================================
  function renderLab4(container) {
    let step = 0; // 0: empty, 1: typed !, 2: expanded!
    const stepsText = [
      "Tệp index.html vừa tạo (đang trống). Bấm bước 1 để gõ dấu chấm than !",
      "Đã gõ dấu ! — VS Code hiện gợi ý Emmet. Bấm bước 2 (Nhấn Tab) để xem phép màu!",
      "🎉 Emmet đã tự sinh toàn bộ khung HTML5 chuẩn chỉ trong 1 giây!"
    ];
    const codes = [
      `// index.html (trống)\n|`,
      `!   ← [Emmet Abbreviation: nhấn Tab để bung khung HTML5]`,
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <!-- Con trỏ tự nhảy vào đây để bạn bắt đầu gõ code! -->
</body>
</html>`
    ];

    function draw() {
      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 4: Mô Phỏng Phím Tắt Emmet <code>! + Tab</code> Trong VS Code</h2>
            <p>Trải nghiệm cách lập trình viên tạo khung tệp HTML5 trong 1 giây mà không phải gõ tay từng chữ.</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip ${step === 0 ? "active" : ""}" data-l4="0">Bước 0: Tệp trống</button>
            <button class="lab-chip ${step === 1 ? "active" : ""}" data-l4="1">Bước 1: Gõ phím !</button>
            <button class="lab-chip ${step === 2 ? "active" : ""}" data-l4="2">Bước 2: Nhấn Tab ✨</button>
          </div>
          <div class="callout ${step === 2 ? "tip" : ""}" style="margin-top:0;">${stepsText[step]}</div>
          <div class="code-block" style="margin:0;">
            <div class="code-block-header"><span>VS Code — index.html</span><span>UTF-8 • HTML</span></div>
            <pre>${esc(codes[step])}</pre>
          </div>
        </div>
      `;
      container.querySelectorAll("[data-l4]").forEach(btn => {
        btn.addEventListener("click", () => {
          step = Number(btn.getAttribute("data-l4"));
          draw();
        });
      });
    }
    draw();
  }

  // =======================================================
  // LAB 5: Heading Hierarchy & <p> vs <br> vs <pre> Comparator
  // =======================================================
  function renderLab5(container) {
    let mode = "p";
    const samplePoem = `Công cha   như núi Thái Sơn
Nghĩa mẹ   như nước trong nguồn chảy ra`;

    function draw() {
      let codeStr = "";
      let renderedHtml = "";
      let explain = "";

      if (mode === "p") {
        codeStr = `<p>\n${samplePoem}\n</p>`;
        renderedHtml = `<p>${samplePoem}</p>`;
        explain = "👀 Quan sát: Toàn bộ dấu cách thừa và phím Enter trong thẻ <code>&lt;p&gt;</code> đều bị trình duyệt gộp thành <strong>1 dấu cách duy nhất trên 1 dòng</strong>!";
      } else if (mode === "br") {
        codeStr = `<p>\n  Công cha như núi Thái Sơn<br>\n  Nghĩa mẹ như nước trong nguồn chảy ra\n</p>`;
        renderedHtml = `<p>Công cha như núi Thái Sơn<br>Nghĩa mẹ như nước trong nguồn chảy ra</p>`;
        explain = "✅ Với <code>&lt;br&gt;</code>, trình duyệt ép xuống dòng chính xác chỗ bạn đặt thẻ trong cùng 1 đoạn văn.";
      } else {
        codeStr = `<pre>\n${samplePoem}\n</pre>`;
        renderedHtml = `<pre style="margin:0;font-family:var(--font-mono);font-size:0.86rem;">${samplePoem}</pre>`;
        explain = "✨ Với <code>&lt;pre&gt;</code>, trình duyệt giữ nguyên 100% cả khoảng trắng dài lẫn dấu xuống dòng đúng hệt mã nguồn!";
      }

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 5: So Sánh Trực Tiếp &lt;p&gt; — &lt;br&gt; — &lt;pre&gt;</h2>
            <p>Bấm chuyển đổi giữa 3 thẻ trên cùng 1 câu ca dao để thấy ngay cách trình duyệt xử lý khoảng trắng &amp; xuống dòng.</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip ${mode === "p" ? "active" : ""}" data-l5="p">Chỉ dùng &lt;p&gt;</button>
            <button class="lab-chip ${mode === "br" ? "active" : ""}" data-l5="br">Dùng &lt;p&gt; + &lt;br&gt;</button>
            <button class="lab-chip ${mode === "pre" ? "active" : ""}" data-l5="pre">Dùng &lt;pre&gt;</button>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML</div>
              <div class="code-block" style="margin:0;"><pre>${esc(codeStr)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Trình duyệt hiển thị</div>
              <div class="lab-preview-frame">${renderedHtml}</div>
            </div>
          </div>
          <div class="callout" style="margin-bottom:0;">${explain}</div>
        </div>
      `;
      container.querySelectorAll("[data-l5]").forEach(btn => {
        btn.addEventListener("click", () => {
          mode = btn.getAttribute("data-l5");
          draw();
        });
      });
    }
    draw();
  }

  // =======================================================
  // LAB 6: Typography & Style Studio
  // =======================================================
  function renderLab6(container) {
    let state = {
      color: "#4f46e5",
      font: "Arial, sans-serif",
      size: 20,
      align: "left",
      tag: "strong"
    };

    function draw() {
      const styleStr = `color: ${state.color}; font-family: ${state.font}; font-size: ${state.size}px; text-align: ${state.align};`;
      const innerMap = {
        strong: `<strong>Học bản chất HTML</strong> thật tường minh!`,
        em: `<em>Học bản chất HTML</em> thật tường minh!`,
        mark: `<mark>Học bản chất HTML</mark> thật tường minh!`,
        del: `<del>Học vẹt khó nhớ</del> → <ins>Học hiểu bản chất</ins>!`,
        sub: `Nước tinh khiết là H<sub>2</sub>O và năng lượng E = mc<sup>2</sup>`
      };
      const codeSnippet = `<p style="${styleStr}">\n  ${innerMap[state.tag]}\n</p>`;

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 6: Xưởng Phông Chữ &amp; Kiểu Chữ Trực Quan</h2>
            <p>Tùy chỉnh màu, phông chữ, cỡ chữ, căn lề và thẻ kiểu chữ — quan sát mã HTML tự động cập nhật!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls" style="gap:12px;">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Màu chữ:
              <input id="l6-color" type="color" value="${state.color}" style="width:34px;height:30px;border:none;cursor:pointer;" />
            </label>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Phông:
              <select id="l6-font" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);">
                <option value="Arial, sans-serif" ${state.font === "Arial, sans-serif" ? "selected" : ""}>Arial (Không chân)</option>
                <option value="Georgia, serif" ${state.font === "Georgia, serif" ? "selected" : ""}>Georgia (Có chân)</option>
                <option value="'Courier New', monospace" ${state.font === "'Courier New', monospace" ? "selected" : ""}>Courier New (Đơn cách)</option>
              </select>
            </label>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Cỡ chữ (${state.size}px):
              <input id="l6-size" type="range" min="13" max="30" value="${state.size}" />
            </label>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Căn lề:
              <select id="l6-align" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);">
                <option value="left" ${state.align === "left" ? "selected" : ""}>left (Trái)</option>
                <option value="center" ${state.align === "center" ? "selected" : ""}>center (Giữa)</option>
                <option value="right" ${state.align === "right" ? "selected" : ""}>right (Phải)</option>
              </select>
            </label>
          </div>
          <div class="lab-controls">
            ${[
              ["strong", "&lt;strong&gt; Đậm quan trọng"],
              ["em", "&lt;em&gt; Nghiêng nhấn mạnh"],
              ["mark", "&lt;mark&gt; Dạ quang"],
              ["del", "&lt;del&gt; &amp; &lt;ins&gt;"],
              ["sub", "&lt;sub&gt; &amp; &lt;sup&gt;"]
            ].map(([k, lbl]) => `<button class="lab-chip ${state.tag === k ? "active" : ""}" data-l6-tag="${k}">${lbl}</button>`).join("")}
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML sinh ra tự động</div>
              <div class="code-block" style="margin:0;"><pre>${esc(codeSnippet)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Kết quả hiển thị trực tiếp</div>
              <div class="lab-preview-frame" style="display:flex;align-items:center;">
                <p style="width:100%;margin:0;${styleStr}">${innerMap[state.tag]}</p>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelector("#l6-color").addEventListener("input", e => { state.color = e.target.value; draw(); });
      container.querySelector("#l6-font").addEventListener("change", e => { state.font = e.target.value; draw(); });
      container.querySelector("#l6-size").addEventListener("input", e => { state.size = Number(e.target.value); draw(); });
      container.querySelector("#l6-align").addEventListener("change", e => { state.align = e.target.value; draw(); });
      container.querySelectorAll("[data-l6-tag]").forEach(btn => {
        btn.addEventListener("click", () => { state.tag = btn.getAttribute("data-l6-tag"); draw(); });
      });
    }
    draw();
  }

  // =======================================================
  // LAB 7: Interactive List Builder (ul, ol, dl, nested)
  // =======================================================
  function renderLab7(container) {
    let kind = "ul";
    let olType = "1";
    let olStart = 1;

    function draw() {
      let htmlCode = "";
      if (kind === "ul") {
        htmlCode = `<ul>\n  <li>Học HTML trực quan</li>\n  <li>Thực hành CSS hiện đại</li>\n  <li>Xây dự án JavaScript</li>\n</ul>`;
      } else if (kind === "ol") {
        htmlCode = `<ol type="${olType}" start="${olStart}">\n  <li>Đun sôi nước</li>\n  <li>Cho cà phê vào phin</li>\n  <li>Chờ chiết xuất và thưởng thức</li>\n</ol>`;
      } else if (kind === "dl") {
        htmlCode = `<dl>\n  <dt><strong>&lt;ul&gt;</strong></dt>\n  <dd>Danh sách không phân biệt thứ tự (dấu chấm tròn).</dd>\n  <dt><strong>&lt;ol&gt;</strong></dt>\n  <dd>Danh sách có đánh số/chữ cái thứ tự rõ ràng.</dd>\n</dl>`;
      } else {
        htmlCode = `<ul>\n  <li>Món chính\n    <ol type="a">\n      <li>Phở bò Hà Nội</li>\n      <li>Bún chả</li>\n    </ol>\n  </li>\n  <li>Đồ uống\n    <ul>\n      <li>Trà đá</li>\n      <li>Nước cam</li>\n    </ul>\n  </li>\n</ul>`;
      }

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 7: Trình Dựng Danh Sách Thông Minh</h2>
            <p>Chuyển đổi qua lại giữa 4 dạng danh sách để so sánh ngay cấu trúc thẻ và cách hiển thị.</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip ${kind === "ul" ? "active" : ""}" data-l7="ul">&lt;ul&gt; Không thứ tự</button>
            <button class="lab-chip ${kind === "ol" ? "active" : ""}" data-l7="ol">&lt;ol&gt; Có thứ tự</button>
            <button class="lab-chip ${kind === "dl" ? "active" : ""}" data-l7="dl">&lt;dl&gt; Mô tả (Từ điển)</button>
            <button class="lab-chip ${kind === "nested" ? "active" : ""}" data-l7="nested">Lồng nhiều cấp</button>
          </div>
          ${kind === "ol" ? `
          <div class="lab-controls">
            <span style="font-size:0.84rem;font-weight:600;">Tùy chỉnh &lt;ol&gt;:</span>
            <select id="l7-type" style="padding:5px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);">
              <option value="1" ${olType === "1" ? "selected" : ""}>type="1" (1, 2, 3)</option>
              <option value="A" ${olType === "A" ? "selected" : ""}>type="A" (A, B, C)</option>
              <option value="a" ${olType === "a" ? "selected" : ""}>type="a" (a, b, c)</option>
              <option value="I" ${olType === "I" ? "selected" : ""}>type="I" (I, II, III)</option>
              <option value="i" ${olType === "i" ? "selected" : ""}>type="i" (i, ii, iii)</option>
            </select>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              start=
              <input id="l7-start" type="number" min="1" max="20" value="${olStart}" style="width:64px;padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);" />
            </label>
          </div>` : ""}
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã nguồn HTML</div>
              <div class="code-block" style="margin:0;"><pre>${esc(htmlCode)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Kết quả hiển thị</div>
              <div class="lab-preview-frame">${htmlCode}</div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-l7]").forEach(btn => {
        btn.addEventListener("click", () => { kind = btn.getAttribute("data-l7"); draw(); });
      });
      const typeSel = container.querySelector("#l7-type");
      if (typeSel) typeSel.addEventListener("change", e => { olType = e.target.value; draw(); });
      const startIn = container.querySelector("#l7-start");
      if (startIn) startIn.addEventListener("input", e => { olStart = Math.max(1, Number(e.target.value) || 1); draw(); });
    }
    draw();
  }

  // =======================================================
  // LAB 8 (FLAGSHIP): Interactive Table & Colspan/Rowspan Ghost-Cell Explorer
  // =======================================================
  function renderLab8(container) {
    const presets = {
      basic: {
        label: "1. Bảng chuẩn 3×3",
        cols: 3,
        desc: "Bảng cơ bản 3 cột, không gộp ô. Mỗi hàng <code>&lt;tr&gt;</code> có đúng 3 ô (1 + 1 + 1 = 3).",
        rows: [
          { section: "thead", cells: [
            { id: "c1", tag: "th", text: "Môn học" },
            { id: "c2", tag: "th", text: "Giữa kỳ" },
            { id: "c3", tag: "th", text: "Cuối kỳ" }
          ]},
          { section: "tbody", cells: [
            { id: "c4", tag: "td", text: "HTML" },
            { id: "c5", tag: "td", text: "9.0" },
            { id: "c6", tag: "td", text: "9.5" }
          ]},
          { section: "tbody", cells: [
            { id: "c7", tag: "td", text: "CSS" },
            { id: "c8", tag: "td", text: "8.5" },
            { id: "c9", tag: "td", text: "9.0" }
          ]}
        ]
      },
      colspan: {
        label: "2. Gộp ngang (colspan)",
        cols: 3,
        desc: "Hàng cuối có ô 'Tổng kết' mang colspan=\"2\" (ăn ngang 2 cột) + 1 ô '9.0' = ĐÚNG 3 chỗ ngồi!",
        rows: [
          { section: "thead", cells: [
            { id: "c1", tag: "th", text: "Học viên" },
            { id: "c2", tag: "th", text: "Môn" },
            { id: "c3", tag: "th", text: "Điểm" }
          ]},
          { section: "tbody", cells: [
            { id: "c4", tag: "td", text: "Minh Anh" },
            { id: "c5", tag: "td", text: "HTML5" },
            { id: "c6", tag: "td", text: "9.0" }
          ]},
          { section: "tfoot", cells: [
            { id: "c7", tag: "th", colspan: 2, text: "Điểm Trung Bình (gộp 2 cột)" },
            { id: "c8", tag: "th", text: "9.0" }
          ]}
        ]
      },
      rowspan: {
        label: "3. Gộp dọc (rowspan) ⭐",
        cols: 3,
        desc: "CHÚ Ý HÀNG 3: Ô 'Sáng' ở Hàng 2 dùng <code>rowspan=\"2\"</code> thò chân xuống chiếm mất Cột 1 của Hàng 3 → nên Hàng 3 CHỈ CẦN VIẾT 2 THẺ <code>&lt;td&gt;</code>!",
        rows: [
          { section: "thead", cells: [
            { id: "c1", tag: "th", text: "Buổi" },
            { id: "c2", tag: "th", text: "Thứ 2" },
            { id: "c3", tag: "th", text: "Thứ 3" }
          ]},
          { section: "tbody", cells: [
            { id: "c4", tag: "td", rowspan: 2, text: "Buổi Sáng (gộp 2 hàng)" },
            { id: "c5", tag: "td", text: "Toán" },
            { id: "c6", tag: "td", text: "HTML" }
          ]},
          { section: "tbody", cells: [
            { id: "c7", tag: "td", text: "Vật Lý" },
            { id: "c8", tag: "td", text: "CSS" }
          ]}
        ]
      },
      combo: {
        label: "4. Kết hợp cả Colspan + Rowspan",
        cols: 3,
        desc: "Bảng Thời khóa biểu thực tế: vừa gộp dọc 'Buổi Sáng' (rowspan=\"2\") vừa gộp ngang 'Nghỉ trưa' cả 3 cột (colspan=\"3\")!",
        rows: [
          { section: "thead", cells: [
            { id: "c1", tag: "th", text: "Buổi" },
            { id: "c2", tag: "th", text: "Thứ 2" },
            { id: "c3", tag: "th", text: "Thứ 3" }
          ]},
          { section: "tbody", cells: [
            { id: "c4", tag: "td", rowspan: 2, text: "Sáng" },
            { id: "c5", tag: "td", text: "Tiết 1: HTML" },
            { id: "c6", tag: "td", text: "Tiết 1: Ảnh" }
          ]},
          { section: "tbody", cells: [
            { id: "c7", tag: "td", text: "Tiết 2: Bảng" },
            { id: "c8", tag: "td", text: "Tiết 2: Link" }
          ]},
          { section: "tbody", cells: [
            { id: "c9", tag: "td", colspan: 3, text: "🍱 Nghỉ trưa (colspan=\"3\" — 1 ô duy nhất ăn hết 3 cột)" }
          ]}
        ]
      }
    };

    let lab8Tab = "span"; // "span" | "style"
    let activePresetKey = "rowspan";
    let selectedCellId = "c4";
    let autoTrackMobile = true;

    // Tab 2 (Style: border, width, height, cellpadding, cellspacing) state
    let stBorderPx = 2;
    let stBorderStyle = "solid";
    let stBorderColor = "#4f46e5";
    let stCollapse = false;
    let stTableWidth = 100;
    let stRowHeight = 46;
    let stCellPadding = 12;
    let stCellSpacing = 8;
    let stXray = true;

    // Compute seat occupancy matrix for the "Ghost Seat Map"
    function buildSeatMap(preset) {
      const numRows = preset.rows.length;
      const numCols = preset.cols;
      const grid = Array.from({ length: numRows }, () => Array(numCols).fill(null));

      preset.rows.forEach((row, r) => {
        let cPtr = 0;
        row.cells.forEach(cell => {
          while (cPtr < numCols && grid[r][cPtr] !== null) cPtr++;
          const rs = cell.rowspan || 1;
          const cs = cell.colspan || 1;
          for (let dr = 0; dr < rs; dr++) {
            for (let dc = 0; dc < cs; dc++) {
              if (r + dr < numRows && cPtr + dc < numCols) {
                grid[r + dr][cPtr + dc] = {
                  id: cell.id,
                  label: dr === 0 && dc === 0
                    ? `&lt;${cell.tag}&gt;`
                    : (dr > 0 ? `👻 Bị ${cell.text.slice(0, 8)} chiếm (rowspan)` : `→ Mở rộng ngang (colspan)`),
                  isGhost: !(dr === 0 && dc === 0)
                };
              }
            }
          }
          cPtr += cs;
        });
      });
      return grid;
    }

    function findSelectedCell(preset) {
      for (let r = 0; r < preset.rows.length; r++) {
        for (const cell of preset.rows[r].cells) {
          if (cell.id === selectedCellId) return { cell, rowNum: r + 1 };
        }
      }
      return { cell: preset.rows[0].cells[0], rowNum: 1 };
    }

    function scrollAndPulse(el) {
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.remove("track-pulse");
      void el.offsetWidth;
      el.classList.add("track-pulse");
    }

    function draw(trackDirection) {
      if (lab8Tab === "style") {
        const borderVal = `${stBorderPx}px ${stBorderStyle} ${stBorderColor}`;
        const collapseCss = stCollapse ? " border-collapse: collapse;" : "";
        const tableStyle = `width: ${stTableWidth}%; border: ${borderVal};${collapseCss}`;
        const cellStyle = `border: ${borderVal};`;
        const codeStr = `<table cellpadding="${stCellPadding}" cellspacing="${stCellSpacing}"\n       style="${tableStyle}">\n  <tr style="height: ${stRowHeight}px;">\n    <th style="${cellStyle}">Môn học</th>\n    <th style="${cellStyle}">Điểm</th>\n  </tr>\n  <tr style="height: ${stRowHeight}px;">\n    <td style="${cellStyle}">Tin học 12</td>\n    <td style="${cellStyle}">9.5</td>\n  </tr>\n  <tr style="height: ${stRowHeight}px;">\n    <td style="${cellStyle}">Toán học</td>\n    <td style="${cellStyle}">9.0</td>\n  </tr>\n</table>`;

        const previewTableBg = stXray && !stCollapse && stCellSpacing > 0 ? "#fed7aa" : "#ffffff";
        const previewCellBg = stXray && stCellPadding > 0 ? "#dcfce7" : "#ffffff";
        const innerSpanStyle = stXray ? "background:#ffffff;padding:2px 6px;border-radius:4px;display:inline-block;" : "";

        container.innerHTML = `
          <div class="lab-header">
            <div class="lab-title-group">
              <h2>🔬 Phòng Thí Nghiệm 8 (2-trong-1): Gộp Ô &amp; Xưởng Định Dạng Bảng</h2>
              <p>Kéo thanh trượt để nhìn tận mắt <code>border</code>, <code>width</code>, <code>height</code>, <code>cellpadding</code> và <code>cellspacing</code> hoạt động ra sao!</p>
            </div>
          </div>
          <div class="lab-body">
            <div class="lab-controls">
              <button class="lab-chip" data-l8-tab="span" type="button">🧩 1. X-Quang Gộp ô (colspan / rowspan)</button>
              <button class="lab-chip active" data-l8-tab="style" type="button">🎨 2. Viền (border), Kích thước &amp; Padding/Spacing</button>
            </div>

            <div class="lab-controls" style="gap:12px;">
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                Độ dày viền (<code>${stBorderPx}px</code>):
                <input id="l8-bpx" type="range" min="1" max="6" value="${stBorderPx}" />
              </label>
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                Kiểu viền:
                <select id="l8-bstyle" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);">
                  <option value="solid" ${stBorderStyle === "solid" ? "selected" : ""}>solid (Nét liền)</option>
                  <option value="dashed" ${stBorderStyle === "dashed" ? "selected" : ""}>dashed (Nét đứt)</option>
                  <option value="dotted" ${stBorderStyle === "dotted" ? "selected" : ""}>dotted (Nét chấm)</option>
                  <option value="double" ${stBorderStyle === "double" ? "selected" : ""}>double (Nét đôi)</option>
                </select>
              </label>
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                Màu viền:
                <input id="l8-bcolor" type="color" value="${stBorderColor}" style="width:34px;height:30px;border:none;cursor:pointer;" />
              </label>
            </div>

            <div class="lab-controls" style="gap:12px;">
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                <code>width</code> bảng (${stTableWidth}%):
                <input id="l8-w" type="range" min="55" max="100" value="${stTableWidth}" />
              </label>
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                <code>height</code> hàng (${stRowHeight}px):
                <input id="l8-h" type="range" min="32" max="76" value="${stRowHeight}" />
              </label>
            </div>

            <div class="lab-controls" style="gap:12px;">
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                🟩 <code>cellpadding</code> (${stCellPadding}px):
                <input id="l8-pad" type="range" min="0" max="24" value="${stCellPadding}" />
              </label>
              <label style="font-size:0.83rem;display:flex;align-items:center;gap:6px;">
                🟧 <code>cellspacing</code> (${stCellSpacing}px):
                <input id="l8-spc" type="range" min="0" max="20" value="${stCellSpacing}" ${stCollapse ? "disabled" : ""} />
              </label>
              <button class="lab-chip ${stCollapse ? "active" : ""}" id="l8-collapse" type="button">
                border-collapse: ${stCollapse ? "collapse (Gộp nét)" : "separate (Tách ô)"}
              </button>
              <button class="lab-chip ${stXray ? "active" : ""}" id="l8-xray" type="button">
                🔍 Tô màu X-quang Padding/Spacing: ${stXray ? "BẬT" : "Tắt"}
              </button>
            </div>

            ${stCollapse ? `<div class="callout warn" style="margin-top:0;">💡 Khi bật <code>border-collapse: collapse</code>, các ô dính khít lại thành 1 nét viền duy nhất nên <code>cellspacing</code> sẽ tạm ẩn về 0!</div>` : ""}

            <div class="lab-split">
              <div class="lab-panel">
                <div class="lab-panel-title">1. Bảng hiển thị trực tiếp ${stXray ? "(🟩 = cellpadding | 🟧 = cellspacing)" : ""}</div>
                <div class="lab-preview-frame" style="overflow-x:auto;">
                  <table style="width:${stTableWidth}%;border:${borderVal};border-collapse:${stCollapse ? "collapse" : "separate"};border-spacing:${stCollapse ? 0 : stCellSpacing}px;background:${previewTableBg};margin:0 auto;">
                    <tr style="height:${stRowHeight}px;">
                      <th style="border:${borderVal};padding:${stCellPadding}px;background:${stXray ? "#bbf7d0" : "#eef2ff"};"><span style="${innerSpanStyle}">Môn học</span></th>
                      <th style="border:${borderVal};padding:${stCellPadding}px;background:${stXray ? "#bbf7d0" : "#eef2ff"};"><span style="${innerSpanStyle}">Điểm</span></th>
                    </tr>
                    <tr style="height:${stRowHeight}px;">
                      <td style="border:${borderVal};padding:${stCellPadding}px;background:${previewCellBg};"><span style="${innerSpanStyle}">Tin học 12</span></td>
                      <td style="border:${borderVal};padding:${stCellPadding}px;background:${previewCellBg};"><span style="${innerSpanStyle}">9.5</span></td>
                    </tr>
                    <tr style="height:${stRowHeight}px;">
                      <td style="border:${borderVal};padding:${stCellPadding}px;background:${previewCellBg};"><span style="${innerSpanStyle}">Toán học</span></td>
                      <td style="border:${borderVal};padding:${stCellPadding}px;background:${previewCellBg};"><span style="${innerSpanStyle}">9.0</span></td>
                    </tr>
                  </table>
                </div>
              </div>
              <div class="lab-panel">
                <div class="lab-panel-title">2. Mã HTML tương ứng (Cập nhật trực tiếp)</div>
                <div class="code-block" style="margin:0;"><pre>${esc(codeStr)}</pre></div>
              </div>
            </div>
          </div>
        `;

        container.querySelectorAll("[data-l8-tab]").forEach(b => b.addEventListener("click", () => { lab8Tab = b.getAttribute("data-l8-tab"); draw(); }));
        container.querySelector("#l8-bpx").addEventListener("input", e => { stBorderPx = Number(e.target.value); draw(); });
        container.querySelector("#l8-bstyle").addEventListener("change", e => { stBorderStyle = e.target.value; draw(); });
        container.querySelector("#l8-bcolor").addEventListener("input", e => { stBorderColor = e.target.value; draw(); });
        container.querySelector("#l8-w").addEventListener("input", e => { stTableWidth = Number(e.target.value); draw(); });
        container.querySelector("#l8-h").addEventListener("input", e => { stRowHeight = Number(e.target.value); draw(); });
        container.querySelector("#l8-pad").addEventListener("input", e => { stCellPadding = Number(e.target.value); draw(); });
        container.querySelector("#l8-spc").addEventListener("input", e => { stCellSpacing = Number(e.target.value); draw(); });
        container.querySelector("#l8-collapse").addEventListener("click", () => { stCollapse = !stCollapse; draw(); });
        container.querySelector("#l8-xray").addEventListener("click", () => { stXray = !stXray; draw(); });
        return;
      }

      const preset = presets[activePresetKey];
      const seatMap = buildSeatMap(preset);
      const selInfo = findSelectedCell(preset);
      const selAttrs = [
        selInfo.cell.colspan ? ` colspan="${selInfo.cell.colspan}"` : "",
        selInfo.cell.rowspan ? ` rowspan="${selInfo.cell.rowspan}"` : ""
      ].join("");
      const selCodeStr = `<${selInfo.cell.tag}${selAttrs}>${selInfo.cell.text}</${selInfo.cell.tag}>`;

      // Build clickable HTML table
      const tableHtml = `
        <table class="table-lab-grid">
          ${preset.rows.map((row) => `
            <tr>
              ${row.cells.map(cell => {
                const isSpanned = !!(cell.colspan || cell.rowspan);
                const attrs = [
                  cell.colspan ? `colspan="${cell.colspan}"` : "",
                  cell.rowspan ? `rowspan="${cell.rowspan}"` : ""
                ].filter(Boolean).join(" ");
                const badge = attrs ? `<div class="cell-badge">${attrs}</div>` : `<div class="cell-badge">&lt;${cell.tag}&gt;</div>`;
                return `<${cell.tag} ${attrs} class="${isSpanned ? "spanned" : ""} ${selectedCellId === cell.id ? "hl-cell" : ""}" data-cell-id="${cell.id}">${esc(cell.text)}${badge}</${cell.tag}>`;
              }).join("")}
            </tr>
          `).join("")}
        </table>
      `;

      // Build synchronized code lines
      const codeLines = [`<span class="code-line">&lt;table border="1"&gt;</span>`];
      preset.rows.forEach((row, rIdx) => {
        codeLines.push(`<span class="code-line">  <span class="tok-comment">&lt;!-- Hàng ${rIdx + 1}: viết ${row.cells.length} thẻ ô --&gt;</span></span>`);
        codeLines.push(`<span class="code-line">  <span class="tok-tag">&lt;tr&gt;</span></span>`);
        row.cells.forEach(cell => {
          const spanAttr = [
            cell.colspan ? ` <span class="tok-attr">colspan</span>=<span class="tok-val">"${cell.colspan}"</span>` : "",
            cell.rowspan ? ` <span class="tok-attr">rowspan</span>=<span class="tok-val">"${cell.rowspan}"</span>` : ""
          ].join("");
          codeLines.push(
            `<span class="code-line ${selectedCellId === cell.id ? "hl-line" : ""}" data-code-cell="${cell.id}" style="cursor:pointer;">    <span class="tok-tag">&lt;${cell.tag}</span>${spanAttr}<span class="tok-tag">&gt;</span>${esc(cell.text)}<span class="tok-tag">&lt;/${cell.tag}&gt;</span></span>`
          );
        });
        codeLines.push(`<span class="code-line">  <span class="tok-tag">&lt;/tr&gt;</span></span>`);
      });
      codeLines.push(`<span class="code-line">&lt;/table&gt;</span>`);

      // Build ghost seat map explanation
      const ghostHtml = seatMap.map((rowSlots, rIdx) => {
        const writtenCount = preset.rows[rIdx].cells.length;
        return `
          <div class="ghost-row">
            <span style="min-width:68px;font-weight:700;color:var(--text-soft);">Hàng ${rIdx + 1}:</span>
            ${rowSlots.map(slot => `
              <div class="ghost-slot ${slot?.isGhost ? "occupied" : ""}">${slot ? slot.label : "trống"}</div>
            `).join("")}
            <span class="pill ${writtenCount < preset.cols ? "warning" : "success"}" style="font-size:0.7rem;white-space:nowrap;">Viết ${writtenCount} thẻ</span>
          </div>
        `;
      }).join("");

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 8 (2-trong-1): Gộp Ô &amp; Xưởng Định Dạng Bảng</h2>
            <p>Bấm vào BẤT KỲ Ô NÀO trên bảng để thấy dòng code tương ứng sáng lên + chuyển sang Tab 2 để thử <code>border</code>, <code>cellpadding</code>, <code>cellspacing</code>!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip active" data-l8-tab="span" type="button">🧩 1. X-Quang Gộp ô (colspan / rowspan)</button>
            <button class="lab-chip" data-l8-tab="style" type="button">🎨 2. Viền (border), Kích thước &amp; Padding/Spacing</button>
          </div>
          <div class="lab-controls">
            ${Object.entries(presets).map(([k, p]) => `
              <button class="lab-chip ${activePresetKey === k ? "active" : ""}" data-l8-preset="${k}">${p.label}</button>
            `).join("")}
            <button class="lab-chip mobile-track-chip ${autoTrackMobile ? "active" : ""}" id="l8-track-toggle" type="button">
              📍 Tự cuộn tới dòng code: ${autoTrackMobile ? "BẬT" : "Tắt"}
            </button>
          </div>
          <div class="callout tip" style="margin-top:0;">${preset.desc}</div>
          <div class="lab-split">
            <div class="lab-panel" id="l8-table-panel">
              <div class="lab-panel-title">1. Bảng hiển thị trực quan (Bấm vào từng ô!)</div>
              ${tableHtml}
              <div class="cell-quick-code">
                <div class="cell-quick-code-meta">🎯 Mã của ô đang chọn (Hàng ${selInfo.rowNum}):</div>
                <div class="cell-quick-code-row">
                  <code>${esc(selCodeStr)}</code>
                  <button id="l8-jump-code" class="btn btn-primary btn-sm" type="button">↓ Xem dòng code</button>
                </div>
              </div>
              <div style="margin-top:16px;">
                <div class="lab-panel-title">2. Bản đồ "Quy tắc Bảo toàn 3 chỗ ngồi" mỗi hàng</div>
                <div class="ghost-row-map">${ghostHtml}</div>
              </div>
            </div>
            <div class="lab-panel" id="l8-code-panel">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                <div class="lab-panel-title" style="margin:0;">3. Mã HTML tương ứng (Bấm dòng để lên lại ô!)</div>
                <button id="l8-jump-table" class="btn btn-ghost btn-sm mobile-track-chip" type="button">↑ Về bảng</button>
              </div>
              <div class="code-block" style="margin:0;">
                <pre style="white-space:pre-wrap;">${codeLines.join("\n")}</pre>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-l8-tab]").forEach(b => b.addEventListener("click", () => { lab8Tab = b.getAttribute("data-l8-tab"); draw(); }));

      container.querySelectorAll("[data-l8-preset]").forEach(btn => {
        btn.addEventListener("click", () => {
          activePresetKey = btn.getAttribute("data-l8-preset");
          const firstRow = presets[activePresetKey].rows[1] || presets[activePresetKey].rows[0];
          selectedCellId = firstRow.cells[0].id;
          draw();
        });
      });

      const trackToggle = container.querySelector("#l8-track-toggle");
      if (trackToggle) {
        trackToggle.addEventListener("click", () => {
          autoTrackMobile = !autoTrackMobile;
          draw();
        });
      }

      const jumpCodeBtn = container.querySelector("#l8-jump-code");
      if (jumpCodeBtn) {
        jumpCodeBtn.addEventListener("click", () => {
          scrollAndPulse(container.querySelector(`[data-code-cell="${selectedCellId}"]`));
        });
      }

      const jumpTableBtn = container.querySelector("#l8-jump-table");
      if (jumpTableBtn) {
        jumpTableBtn.addEventListener("click", () => {
          scrollAndPulse(container.querySelector(`[data-cell-id="${selectedCellId}"]`));
        });
      }

      container.querySelectorAll("[data-cell-id]").forEach(el => {
        el.addEventListener("click", () => {
          selectedCellId = el.getAttribute("data-cell-id");
          const shouldTrack = autoTrackMobile && window.innerWidth <= 960;
          draw(shouldTrack ? "to-code" : null);
        });
      });

      container.querySelectorAll("[data-code-cell]").forEach(el => {
        el.addEventListener("click", () => {
          selectedCellId = el.getAttribute("data-code-cell");
          const shouldTrack = autoTrackMobile && window.innerWidth <= 960;
          draw(shouldTrack ? "to-table" : null);
        });
      });

      if (trackDirection === "to-code") {
        requestAnimationFrame(() => scrollAndPulse(container.querySelector(`[data-code-cell="${selectedCellId}"]`)));
      } else if (trackDirection === "to-table") {
        requestAnimationFrame(() => scrollAndPulse(container.querySelector(`[data-cell-id="${selectedCellId}"]`)));
      }
    }
    draw();
  }

  // =======================================================
  // LAB 9 (FLAGSHIP): Interactive File-Tree & Relative Path Explorer
  // =======================================================
  function renderLab9(container) {
    const files = [
      { path: "index.html", depth: 0, folder: "", label: "index.html (Trang chủ - Thư mục gốc)" },
      { path: "gioi-thieu.html", depth: 0, folder: "", label: "gioi-thieu.html (Thư mục gốc)" },
      { path: "bai-viet/html-co-ban.html", depth: 1, folder: "bai-viet", label: "html-co-ban.html (Dưới 1 cấp)" },
      { path: "bai-viet/nang-cao/duong-dan.html", depth: 2, folder: "bai-viet/nang-cao", label: "duong-dan.html (Dưới 2 cấp)" },
      { path: "tai-nguyen/hinh-anh/logo.png", depth: 2, folder: "tai-nguyen/hinh-anh", label: "logo.png (Nhánh khác, dưới 2 cấp)" }
    ];

    const quickCases = [
      { label: "TH1: Cùng thư mục", from: "index.html", to: "gioi-thieu.html" },
      { label: "TH2: Xuống 1 cấp", from: "index.html", to: "bai-viet/html-co-ban.html" },
      { label: "TH3: Xuống 2 cấp", from: "index.html", to: "bai-viet/nang-cao/duong-dan.html" },
      { label: "TH4: Lên 1 cấp (../)", from: "bai-viet/html-co-ban.html", to: "index.html" },
      { label: "TH5: Lên 2 cấp (../../)", from: "bai-viet/nang-cao/duong-dan.html", to: "index.html" },
      { label: "TH6: Sang nhánh khác", from: "bai-viet/nang-cao/duong-dan.html", to: "tai-nguyen/hinh-anh/logo.png" }
    ];

    let lab9Tab = "paths"; // "paths" | "imglink"
    let fromPath = "index.html";
    let toPath = "bai-viet/nang-cao/duong-dan.html";

    // Tab 2 (Image inside <a>) state
    const imgLinkPresets = {
      logo: {
        label: "🏠 Logo về Trang chủ",
        href: "index.html",
        srcName: "images/logo-1226.png",
        alt: "Về trang chủ 12/26 Lab",
        title: "Bấm để quay về Trang chủ",
        newTab: false,
        width: 190,
        svg: `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='96' viewBox='0 0 260 96'><defs><linearGradient id='lg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%234f46e5'/><stop offset='100%' stop-color='%23ea580c'/></linearGradient></defs><rect width='260' height='96' rx='18' fill='url(%23lg)'/><text x='130' y='48' fill='white' font-size='26' font-weight='bold' text-anchor='middle' font-family='sans-serif'>12/26 LAB</text><text x='130' y='72' fill='%23fef3c7' font-size='13' text-anchor='middle' font-family='sans-serif'>🏠 Bấm logo để về Trang chủ</text></svg>`
      },
      wiki: {
        label: "🌐 Banner mở Tab mới",
        href: "https://vi.wikipedia.org/wiki/HTML",
        srcName: "images/banner-html.jpg",
        alt: "Đọc bài viết HTML trên Wikipedia",
        title: "Mở Wikipedia ở tab mới",
        newTab: true,
        width: 240,
        svg: `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='110' viewBox='0 0 280 110'><rect width='280' height='110' rx='16' fill='%230284c7'/><text x='140' y='46' fill='white' font-size='20' font-weight='bold' text-anchor='middle' font-family='sans-serif'>WIKIPEDIA • HTML5</text><text x='140' y='74' fill='%23e0f2fe' font-size='13' text-anchor='middle' font-family='sans-serif'>Bấm ảnh để mở ở Tab mới ↗</text></svg>`
      },
      product: {
        label: "📘 Ảnh sách xem chi tiết",
        href: "san-pham/sach-tin-12.html",
        srcName: "images/sach-tin-12.png",
        alt: "Xem chi tiết sách Tin học 12",
        title: "Xem chi tiết tài liệu Tin học 12",
        newTab: false,
        width: 210,
        svg: `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='120' viewBox='0 0 240 120'><rect width='240' height='120' rx='14' fill='%23059669'/><text x='120' y='52' fill='white' font-size='19' font-weight='bold' text-anchor='middle' font-family='sans-serif'>📘 SÁCH TIN HỌC 12</text><text x='120' y='80' fill='%23d1fae5' font-size='13' text-anchor='middle' font-family='sans-serif'>Nhấn vào ảnh để xem chi tiết</text></svg>`
      }
    };
    let ilPreset = "logo";
    let ilNewTab = false;
    let ilWidth = 210;
    let ilClickedMsg = "";

    function computeRelativePath(from, to) {
      if (from === to) return { rel: "#", steps: [{ badge: "Cùng 1 tệp", text: "Đang đứng tại chính tệp đích rồi!" }] };
      const fromParts = from.split("/").slice(0, -1); // directory segments
      const toParts = to.split("/");
      const toFile = toParts[toParts.length - 1];
      const toDirs = toParts.slice(0, -1);

      let common = 0;
      while (common < fromParts.length && common < toDirs.length && fromParts[common] === toDirs[common]) {
        common++;
      }
      const ups = fromParts.length - common;
      const downs = toDirs.slice(common);

      const steps = [];
      for (let i = 0; i < ups; i++) {
        const leaving = fromParts[fromParts.length - 1 - i];
        steps.push({ badge: "../", text: `Đi LÊN 1 cấp (thoát khỏi thư mục "${leaving}/")` });
      }
      downs.forEach(d => {
        steps.push({ badge: `${d}/`, text: `Đi XUỐNG 1 cấp (mở thư mục con "${d}/")` });
      });
      steps.push({ badge: toFile, text: `Chạm tới tệp đích "${toFile}" 🎯` });

      const rel = [...Array(ups).fill(".."), ...downs, toFile].join("/");
      return { rel, steps };
    }

    function draw() {
      if (lab9Tab === "imglink") {
        const p = imgLinkPresets[ilPreset];
        const targetPart = ilNewTab ? ` target="_blank" rel="noopener"` : "";
        const codeStr = `<a href="${p.href}"${targetPart}\n   title="${p.title}">\n  <img src="${p.srcName}"\n       alt="${p.alt}"\n       width="${ilWidth}">\n</a>`;

        container.innerHTML = `
          <div class="lab-header">
            <div class="lab-title-group">
              <h2>🔬 Phòng Thí Nghiệm 9 (2-trong-1): Đường Dẫn &amp; Lồng Ảnh Vào Liên Kết</h2>
              <p>Rê chuột và <strong>bấm trực tiếp vào bức ảnh bên dưới</strong> để trải nghiệm cách <code>&lt;a&gt;</code> bọc <code>&lt;img&gt;</code> biến ảnh thành nút chuyển trang!</p>
            </div>
          </div>
          <div class="lab-body">
            <div class="lab-controls">
              <button class="lab-chip" data-l9-tab="paths" type="button">🗺️ 1. Bản Đồ Đường Dẫn Tương Đối</button>
              <button class="lab-chip active" data-l9-tab="imglink" type="button">🖼️ 2. Lồng &lt;img&gt; vào &lt;a&gt; (Ảnh bấm được)</button>
            </div>
            <div class="lab-controls">
              ${Object.entries(imgLinkPresets).map(([k, item]) => `
                <button class="lab-chip ${ilPreset === k ? "active" : ""}" data-il-preset="${k}" type="button">${item.label}</button>
              `).join("")}
            </div>
            <div class="lab-controls" style="gap:12px;">
              <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
                <code>width="${ilWidth}"</code>:
                <input id="l9-il-w" type="range" min="140" max="280" value="${ilWidth}" />
              </label>
              <button class="lab-chip ${ilNewTab ? "active" : ""}" id="l9-il-blank" type="button">
                target="_blank" (Mở tab mới): ${ilNewTab ? "BẬT" : "Tắt"}
              </button>
            </div>
            <div class="lab-split">
              <div class="lab-panel">
                <div class="lab-panel-title">Mã HTML lồng &lt;img&gt; trong &lt;a&gt;</div>
                <div class="code-block" style="margin:0;"><pre>${esc(codeStr)}</pre></div>
              </div>
              <div class="lab-panel">
                <div class="lab-panel-title">Kết quả hiển thị (Hãy bấm thử vào ảnh!)</div>
                <div class="lab-preview-frame" style="text-align:center;">
                  <a id="l9-demo-imglink" href="${esc(p.href)}" title="${esc(p.title)}" style="display:inline-block;cursor:pointer;transition:transform 0.16s;">
                    <img src="data:image/svg+xml;utf8,${p.svg}" alt="${esc(p.alt)}" width="${ilWidth}" style="max-width:100%;border-radius:12px;box-shadow:0 6px 16px rgba(15,23,42,0.16);" />
                  </a>
                  <p style="margin:10px 0 0;font-size:0.82rem;color:#475569;">
                    👆 Chú ý khi rê chuột vào ảnh: con trỏ đổi thành <strong>bàn tay bấm được</strong> và hiện chú thích từ <code>title</code>!
                  </p>
                  ${ilClickedMsg ? `<div class="callout tip" style="margin:10px 0 0;text-align:left;font-size:0.83rem;">${ilClickedMsg}</div>` : ""}
                </div>
              </div>
            </div>
          </div>
        `;

        container.querySelectorAll("[data-l9-tab]").forEach(b => b.addEventListener("click", () => { lab9Tab = b.getAttribute("data-l9-tab"); draw(); }));
        container.querySelectorAll("[data-il-preset]").forEach(b => b.addEventListener("click", () => {
          ilPreset = b.getAttribute("data-il-preset");
          ilNewTab = imgLinkPresets[ilPreset].newTab;
          ilWidth = imgLinkPresets[ilPreset].width;
          ilClickedMsg = "";
          draw();
        }));
        container.querySelector("#l9-il-w").addEventListener("input", e => { ilWidth = Number(e.target.value); draw(); });
        container.querySelector("#l9-il-blank").addEventListener("click", () => { ilNewTab = !ilNewTab; draw(); });
        container.querySelector("#l9-demo-imglink").addEventListener("click", e => {
          e.preventDefault();
          ilClickedMsg = `✅ <strong>Mô phỏng thành công!</strong> Bạn vừa bấm vào <code>&lt;img&gt;</code> bên trong <code>&lt;a&gt;</code> → Trình duyệt sẽ mở <code>${esc(p.href)}</code> ${ilNewTab ? "ở <strong>một Tab mới</strong> (nhờ <code>target=\"_blank\"</code>)" : "ngay trên <strong>tab hiện tại</strong>"}!`;
          draw();
        });
        return;
      }

      const { rel, steps } = computeRelativePath(fromPath, toPath);
      const isImg = toPath.endsWith(".png");
      const tagPreview = isImg
        ? `<img src="${rel}" alt="Logo">`
        : `<a href="${rel}">Mở ${toPath.split("/").pop()}</a>`;

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 9 (2-trong-1): Đường Dẫn &amp; Lồng Ảnh Vào Liên Kết</h2>
            <p>Chọn tệp <strong>Đang đứng (From)</strong> và tệp <strong>Đích đến (To)</strong> hoặc chuyển sang Tab 2 để thử nghiệm lồng <code>&lt;img&gt;</code> trong <code>&lt;a&gt;</code>!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip active" data-l9-tab="paths" type="button">🗺️ 1. Bản Đồ Đường Dẫn Tương Đối</button>
            <button class="lab-chip" data-l9-tab="imglink" type="button">🖼️ 2. Lồng &lt;img&gt; vào &lt;a&gt; (Ảnh bấm được)</button>
          </div>
          <div class="lab-controls">
            ${quickCases.map((qc, i) => `
              <button class="lab-chip ${fromPath === qc.from && toPath === qc.to ? "active" : ""}" data-l9-case="${i}">${qc.label}</button>
            `).join("")}
          </div>
          <div class="lab-controls" style="gap:12px;">
            <label style="font-size:0.84rem;font-weight:600;display:flex;align-items:center;gap:6px;">
              📍 Đang đứng ở:
              <select id="l9-from" style="padding:6px 10px;border-radius:8px;border:1px solid var(--primary-border);background:var(--surface);">
                ${files.filter(f => f.path.endsWith(".html")).map(f => `<option value="${f.path}" ${f.path === fromPath ? "selected" : ""}>${f.path}</option>`).join("")}
              </select>
            </label>
            <label style="font-size:0.84rem;font-weight:600;display:flex;align-items:center;gap:6px;">
              🎯 Muốn trỏ tới:
              <select id="l9-to" style="padding:6px 10px;border-radius:8px;border:1px solid var(--success-border);background:var(--surface);">
                ${files.map(f => `<option value="${f.path}" ${f.path === toPath ? "selected" : ""}>${f.path}</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Cây thư mục Dự án Website</div>
              <div class="file-tree">
                <div class="tree-node">📁 <strong>my-website/</strong> <span class="muted" style="font-family:var(--font-sans);font-size:0.75rem;">(Thư mục gốc)</span></div>
                ${renderTreeNode("index.html", 1)}
                ${renderTreeNode("gioi-thieu.html", 1)}
                <div class="tree-node" style="padding-left:26px;">📁 <strong>bai-viet/</strong></div>
                ${renderTreeNode("bai-viet/html-co-ban.html", 2)}
                <div class="tree-node" style="padding-left:48px;">📁 <strong>nang-cao/</strong></div>
                ${renderTreeNode("bai-viet/nang-cao/duong-dan.html", 3)}
                <div class="tree-node" style="padding-left:26px;">📁 <strong>tai-nguyen/</strong></div>
                <div class="tree-node" style="padding-left:48px;">📁 <strong>hinh-anh/</strong></div>
                ${renderTreeNode("tai-nguyen/hinh-anh/logo.png", 3)}
              </div>
            </div>
            <div class="lab-panel" id="l9-result-panel">
              <div class="lab-panel-title">Kết quả Đường dẫn &amp; Giải thích từng bước</div>
              <div class="path-result-box">
                <div style="font-size:0.74rem;color:#94a3b8;margin-bottom:4px;">Mã HTML chuẩn viết bên trong ${esc(fromPath)}:</div>
                <div style="font-size:0.96rem;color:#86efac;word-break:break-all;">${esc(tagPreview)}</div>
              </div>
              <div class="path-steps">
                ${steps.map((s, idx) => `
                  <div class="path-step">
                    <span class="muted" style="font-weight:700;">B${idx + 1}.</span>
                    <span class="path-step-badge">${esc(s.badge)}</span>
                    <span>${s.text}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      function renderTreeNode(p, level) {
        const isFrom = p === fromPath;
        const isTo = p === toPath;
        const name = p.split("/").pop();
        const icon = p.endsWith(".png") ? "🖼️" : "📄";
        return `
          <div class="tree-node is-file ${isFrom ? "is-from" : ""} ${isTo ? "is-to" : ""}" style="padding-left:${level * 22 + 8}px;" data-tree-pick="${p}" title="Bấm để chọn làm tệp đích">
            <span>${icon} ${name}</span>
            ${isFrom ? `<span class="tree-tag from">ĐANG ĐỨNG</span>` : ""}
            ${isTo ? `<span class="tree-tag to">ĐÍCH ĐẾN</span>` : ""}
          </div>
        `;
      }

      container.querySelectorAll("[data-l9-tab]").forEach(b => b.addEventListener("click", () => { lab9Tab = b.getAttribute("data-l9-tab"); draw(); }));

      container.querySelectorAll("[data-l9-case]").forEach(btn => {
        btn.addEventListener("click", () => {
          const qc = quickCases[Number(btn.getAttribute("data-l9-case"))];
          fromPath = qc.from;
          toPath = qc.to;
          draw();
        });
      });
      container.querySelector("#l9-from").addEventListener("change", e => { fromPath = e.target.value; draw(); });
      container.querySelector("#l9-to").addEventListener("change", e => { toPath = e.target.value; draw(); });
      container.querySelectorAll("[data-tree-pick]").forEach(node => {
        node.addEventListener("click", () => {
          toPath = node.getAttribute("data-tree-pick");
          draw();
          if (window.innerWidth <= 960) {
            requestAnimationFrame(() => {
              const resPanel = container.querySelector("#l9-result-panel");
              if (resPanel) {
                resPanel.scrollIntoView({ behavior: "smooth", block: "center" });
                resPanel.classList.remove("track-pulse");
                void resPanel.offsetWidth;
                resPanel.classList.add("track-pulse");
              }
            });
          }
        });
      });
    }
    draw();
  }

  // =======================================================
  // LAB 10 (REDESIGNED FLAGSHIP): 4-in-1 Multimedia Studio
  // Image (Ratio/Alt/Figure) + Live Playable Video + 3-Track Audio + Interactive Iframe
  // =======================================================
  function renderLab10(container) {
    let tab = "img";

    // Tab 1: Image state
    let imgScene = "halong"; // halong | diagram | broken
    let imgWidth = 280;
    let imgDistort = false;
    let imgUseFigure = true;
    let imgAltText = "Toàn cảnh Vịnh Hạ Long lúc bình minh";

    // Tab 2: Video state
    let vidControls = true;
    let vidPoster = true;
    let vidMuted = false;
    let vidLoop = true;
    let vidAutoplay = false;
    let vidWidth = 340;
    let vidAnimTimer = null;

    // Tab 3: Audio state
    let audTrack = "melody";
    let audControls = true;
    let audLoop = false;
    let audMuted = false;

    // Tab 4: Iframe state
    let ifMode = "web"; // web | map | youtube
    let ifWidthPct = 100;
    let ifHeightPx = 190;
    let ifSandbox = false;
    let ifUseWrongYt = false;

    // Tab 5: Link -> Iframe (id / name + target) state
    let targetPage = "thethao"; // thethao | nghethuat | congnghe
    let iframeFrameName = "khung-chinh";
    let targetMismatch = false;

    const targetPages = {
      thethao: {
        file: "thethao.html",
        label: "⚽ Thể thao (thethao.html)",
        doc: `<body style="margin:0;padding:18px;font-family:sans-serif;background:linear-gradient(135deg,#ecfdf5,#d1fae5);color:#064e3b;">
          <div style="display:inline-block;background:#059669;color:#fff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;margin-bottom:8px;">📄 Đang hiển thị: thethao.html</div>
          <h2 style="margin:0 0 8px;font-size:18px;">⚽ Bản Tin Thể Thao Học Đường</h2>
          <p style="margin:0 0 8px;font-size:13.5px;">Giải bóng đá học sinh lớp 12 diễn ra sôi nổi với tinh thần fair-play tuyệt vời!</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;">
            <li>Trận chung kết: 12A1 vs 12A2 — 15:30 Thứ Bảy</li>
            <li>Giải cầu lông đôi nam nữ mở đăng ký tuần này</li>
          </ul>
        </body>`
      },
      nghethuat: {
        file: "nghethuat.html",
        label: "🎨 Nghệ thuật (nghethuat.html)",
        doc: `<body style="margin:0;padding:18px;font-family:sans-serif;background:linear-gradient(135deg,#fdf2f8,#fce7f3);color:#831843;">
          <div style="display:inline-block;background:#db2777;color:#fff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;margin-bottom:8px;">📄 Đang hiển thị: nghethuat.html</div>
          <h2 style="margin:0 0 8px;font-size:18px;">🎨 Góc Nghệ Thuật &amp; Âm Nhạc</h2>
          <p style="margin:0 0 8px;font-size:13.5px;">Triển lãm tranh ký họa và đêm nhạc Acoustic chào mừng 26/3 sắp khai mạc!</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;">
            <li>Câu lạc bộ Guitar biểu diễn lúc 19:00</li>
            <li>Cuộc thi vẽ poster thiết kế sáng tạo</li>
          </ul>
        </body>`
      },
      congnghe: {
        file: "congnghe.html",
        label: "💻 Công nghệ (congnghe.html)",
        doc: `<body style="margin:0;padding:18px;font-family:sans-serif;background:linear-gradient(135deg,#eef2ff,#e0f2fe);color:#1e1b4b;">
          <div style="display:inline-block;background:#4f46e5;color:#fff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;margin-bottom:8px;">📄 Đang hiển thị: congnghe.html</div>
          <h2 style="margin:0 0 8px;font-size:18px;">💻 Câu Lạc Bộ Tin Học 12/26 Lab</h2>
          <p style="margin:0 0 8px;font-size:13.5px;">Bạn vừa dùng liên kết <code>&lt;a target="khung-chinh"&gt;</code> để đổi mượt nội dung bên trong <code>&lt;iframe&gt;</code>!</p>
          <p style="margin:0;font-size:13px;">👉 Thử bấm lại <strong>Thể thao</strong> hoặc <strong>Nghệ thuật</strong> ở thanh liên kết bên trên nhé!</p>
        </body>`
      }
    };

    const audioTracks = {
      melody: {
        name: "Giai điệu Chào mừng (C-E-G-C)",
        file: "media/chao-mung.wav",
        uri: createOfflineWavDataUri([523.25, 659.25, 783.99, 1046.5], 0.38)
      },
      piano: {
        name: "Hợp âm Piano êm dịu",
        file: "media/piano-chill.wav",
        uri: createOfflineWavDataUri([261.63, 329.63, 392.0, 493.88, 392.0, 329.63], 0.35)
      },
      beat: {
        name: "Nhịp đếm Metronome (4 phách)",
        file: "media/nhip-dem.wav",
        uri: createOfflineWavDataUri([880, 440, 440, 440], 0.32)
      }
    };

    const svgHalong = "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="240" viewBox="0 0 440 240">
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="65%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient></defs>
        <rect width="440" height="240" fill="url(#sky)"/>
        <circle cx="348" cy="56" r="28" fill="#fde047"/>
        <path d="M0 168 L75 110 L145 152 L225 98 L310 156 L385 118 L440 162 L440 240 L0 240 Z" fill="#0f766e" opacity="0.88"/>
        <rect y="176" width="440" height="64" fill="#0369a1" opacity="0.72"/>
        <path d="M120 198 L175 198 L162 212 L132 212 Z" fill="#f8fafc"/>
        <path d="M148 164 L148 198 L172 192 Z" fill="#fef08a"/>
        <text x="20" y="38" fill="#ffffff" font-size="18" font-family="sans-serif" font-weight="bold">Vịnh Hạ Long — 440×240 (Tỷ lệ 11:6)</text>
      </svg>`
    );

    const svgDiagram = "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="240" viewBox="0 0 440 240">
        <rect width="440" height="240" fill="#0f172a"/>
        <rect x="24" y="74" width="120" height="86" rx="12" fill="#4f46e5"/>
        <text x="84" y="112" fill="#fff" font-size="15" text-anchor="middle" font-family="monospace" font-weight="bold">index.html</text>
        <text x="84" y="135" fill="#c7d2fe" font-size="11" text-anchor="middle" font-family="sans-serif">src="..."</text>
        <line x1="148" y1="117" x2="255" y2="117" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 5"/>
        <polygon points="255,109 273,117 255,125" fill="#38bdf8"/>
        <rect x="280" y="42" width="136" height="150" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <text x="348" y="84" fill="#7dd3fc" font-size="13" text-anchor="middle" font-family="sans-serif" font-weight="bold">Tệp Đa Phương Tiện</text>
        <text x="348" y="114" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="monospace">images/anh.jpg</text>
        <text x="348" y="138" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="monospace">media/clip.mp4</text>
        <text x="348" y="162" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="monospace">media/nhac.mp3</text>
      </svg>`
    );

    const svgPoster = "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270" viewBox="0 0 480 270">
        <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs>
        <rect width="480" height="270" fill="url(#pg)"/>
        <circle cx="240" cy="122" r="38" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="3"/>
        <polygon points="229,105 262,122 229,139" fill="#ffffff"/>
        <text x="240" y="196" fill="#ffffff" font-size="18" text-anchor="middle" font-family="sans-serif" font-weight="bold">ẢNH BÌA VIDEO (POSTER)</text>
        <text x="240" y="220" fill="#bae6fd" font-size="13" text-anchor="middle" font-family="sans-serif">Hiển thị trước khi bấm phát video</text>
      </svg>`
    );

    const iframeDocs = {
      web: `<body style="margin:0;padding:16px;font-family:sans-serif;background:linear-gradient(135deg,#eef2ff,#e0f2fe);color:#1e1b4b;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:15px;">🌐 Trang HTML Con (trang-thong-bao.html)</strong>
          <span style="background:#4f46e5;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;">Độc lập</span>
        </div>
        <p style="margin:0 0 10px;font-size:13px;">Trang này chạy hoàn toàn độc lập bên trong cửa sổ <strong>&lt;iframe&gt;</strong>!</p>
        <button onclick="this.textContent='✅ Nút bên trong Iframe vừa phản hồi!'" style="background:#4f46e5;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-weight:600;font-size:12px;">Bấm thử nút trong Iframe</button>
      </body>`,
      map: `<body style="margin:0;padding:0;font-family:sans-serif;background:#dcfce7;color:#065f46;height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;background-image:radial-gradient(#86efac 1.2px, transparent 1.2px);background-size:16px 16px;">
        <div style="background:#fff;padding:12px 18px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.1);text-align:center;border:1px solid #86efac;">
          <div style="font-size:24px;">📍</div>
          <strong style="font-size:14px;">Hồ Hoàn Kiếm, Hà Nội</strong>
          <div style="font-size:12px;color:#475569;margin-top:3px;">Mô phỏng Google Maps / OpenStreetMap Embed</div>
        </div>
      </body>`,
      youtube: `<body style="margin:0;padding:16px;font-family:sans-serif;background:#0f172a;color:#f8fafc;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;box-sizing:border-box;text-align:center;">
        <div style="width:62px;height:42px;background:#ef4444;border-radius:10px;display:grid;place-items:center;margin-bottom:8px;">
          <div style="width:0;height:0;border-left:16px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:4px;"></div>
        </div>
        <strong style="font-size:14px;">▶ Trình phát YouTube Embed hợp lệ</strong>
        <div style="font-size:12px;color:#94a3b8;margin-top:4px;">URL đúng: <code>youtube.com/embed/VIDEO_ID</code></div>
      </body>`,
      youtubeBlocked: `<body style="margin:0;padding:16px;font-family:sans-serif;background:#fef2f2;color:#991b1b;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;box-sizing:border-box;text-align:center;">
        <div style="font-size:28px;margin-bottom:4px;">🚫</div>
        <strong style="font-size:14px;">www.youtube.com đã từ chối kết nối!</strong>
        <div style="font-size:12px;margin-top:5px;max-width:360px;">Lý do: Bạn đã dán link xem thường <code>/watch?v=...</code> thay vì link nhúng <code>/embed/...</code>!</div>
      </body>`
    };

    function stopVideoAnim() {
      if (vidAnimTimer) {
        cancelAnimationFrame(vidAnimTimer);
        vidAnimTimer = null;
      }
    }

    function attachLiveVideoPlayer(root) {
      stopVideoAnim();
      const canvas = root.querySelector("#l10-vid-canvas");
      const videoEl = root.querySelector("#l10-real-video");
      const playDemoBtn = root.querySelector("#l10-start-stream");
      if (!canvas || !videoEl) return;

      const ctx = canvas.getContext("2d");
      let frame = 0;
      let running = false;

      function renderFrame() {
        frame++;
        const sec = ((frame / 30) % 10).toFixed(1);
        const grd = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grd.addColorStop(0, "#1e1b4b");
        grd.addColorStop(1, "#0284c7");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Moving wave circles
        const cx = 80 + ((frame * 2.4) % (canvas.width - 160));
        const cy = 115 + Math.sin(frame * 0.08) * 32;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fillStyle = "#fde047";
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.14)";
        ctx.fillRect(22, 20, canvas.width - 44, 42);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 17px sans-serif";
        ctx.fillText("🎬 HTML5 <video> Live Demo — " + sec + "s / 10.0s", 34, 47);

        ctx.fillStyle = "#bae6fd";
        ctx.font = "13px monospace";
        ctx.fillText("controls=" + vidControls + " | muted=" + vidMuted + " | loop=" + vidLoop, 34, canvas.height - 22);

        if (running) vidAnimTimer = requestAnimationFrame(renderFrame);
      }

      function startStream() {
        if (running) return;
        running = true;
        renderFrame();
        if (typeof canvas.captureStream === "function") {
          try {
            const stream = canvas.captureStream(30);
            videoEl.srcObject = stream;
            videoEl.muted = vidMuted || vidAutoplay;
            videoEl.play().catch(() => {});
            if (playDemoBtn) playDemoBtn.textContent = "🟢 Video đang phát trực tiếp trong thẻ <video>!";
          } catch {}
        }
      }

      if (vidAutoplay && vidMuted) {
        startStream();
      }
      if (playDemoBtn) {
        playDemoBtn.addEventListener("click", startStream);
      }
    }

    function draw() {
      stopVideoAnim();
      let bodyHtml = "";

      if (tab === "img") {
        const srcName = imgScene === "broken" ? "images/tep-bi-sai-ten.jpg" : (imgScene === "halong" ? "images/vinh-ha-long.jpg" : "images/so-do-html.svg");
        const realSrc = imgScene === "broken" ? "tep-khong-ton-tai-12345.jpg" : (imgScene === "halong" ? svgHalong : svgDiagram);
        const dimAttr = imgDistort ? `width="${imgWidth}" height="240"` : `width="${imgWidth}"`;
        const imgTag = `<img src="${srcName}"\n     alt="${imgAltText}"\n     ${dimAttr} loading="lazy">`;
        const code = imgUseFigure
          ? `<figure>\n  ${imgTag.replace(/\n/g, "\n  ")}\n  <figcaption>Hình 1: Chú thích ảnh chuẩn HTML5</figcaption>\n</figure>`
          : imgTag;

        bodyHtml = `
          <div class="lab-controls">
            <button class="lab-chip ${imgScene === "halong" ? "active" : ""}" data-img-sc="halong">🏞️ Ảnh Phong cảnh</button>
            <button class="lab-chip ${imgScene === "diagram" ? "active" : ""}" data-img-sc="diagram">📐 Ảnh Sơ đồ</button>
            <button class="lab-chip ${imgScene === "broken" ? "active" : ""}" data-img-sc="broken">💥 Giả lập ảnh lỗi (Test alt!)</button>
          </div>
          <div class="lab-controls" style="gap:12px;">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              width="${imgWidth}":
              <input id="l10-img-w" type="range" min="120" max="360" value="${imgWidth}" />
            </label>
            <button class="lab-chip ${imgDistort ? "active" : ""}" id="l10-img-distort">
              ${imgDistort ? "⚠️ Đang ép sai height='240' (Ảnh méo!)" : "✅ Khóa tỷ lệ gốc (chỉ đặt width)"}
            </button>
            <button class="lab-chip ${imgUseFigure ? "active" : ""}" id="l10-img-fig">
              Bọc &lt;figure&gt;: ${imgUseFigure ? "BẬT" : "Tắt"}
            </button>
          </div>
          <div class="lab-controls">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:8px;width:100%;">
              Sửa mô tả <code>alt</code>:
              <input id="l10-img-alt" type="text" value="${esc(imgAltText)}" style="flex:1;max-width:420px;padding:6px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);" />
            </label>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML sinh ra</div>
              <div class="code-block" style="margin:0;"><pre>${esc(code)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Kết quả hiển thị trực tiếp</div>
              <div class="lab-preview-frame" style="text-align:center;">
                <figure style="margin:0;">
                  <img src="${realSrc}" alt="${esc(imgAltText)}" width="${imgWidth}" ${imgDistort ? 'height="240"' : ""} style="max-width:100%;border-radius:10px;border:1px dashed #94a3b8;${imgDistort ? "height:240px;object-fit:fill;" : "height:auto;"}" />
                  ${imgUseFigure ? `<figcaption style="margin-top:8px;font-size:0.84rem;color:#475569;">Hình 1: Chú thích ảnh chuẩn HTML5</figcaption>` : ""}
                </figure>
                ${imgScene === "broken" ? `<p style="margin:10px 0 0;font-size:0.82rem;color:#dc2626;">👉 Khi ảnh sai đường dẫn, chữ <strong>"${esc(imgAltText)}"</strong> từ thuộc tính <code>alt</code> hiện ra thay thế!</p>` : ""}
                ${imgDistort && imgScene !== "broken" ? `<p style="margin:10px 0 0;font-size:0.82rem;color:#d97706;">⚠️ Thấy ảnh bị kéo dẹt/méo không? Hãy tắt ép <code>height="240"</code> để trình duyệt tự giữ đúng tỷ lệ gốc!</p>` : ""}
              </div>
            </div>
          </div>
        `;
      } else if (tab === "video") {
        const attrList = [
          `width="${vidWidth}"`,
          vidControls ? "controls" : "",
          vidPoster ? `poster="images/anh-bia.jpg"` : "",
          vidMuted ? "muted" : "",
          vidLoop ? "loop" : "",
          vidAutoplay ? "autoplay" : ""
        ].filter(Boolean).join(" ");
        const code = `<video ${attrList}>\n  <source src="media/bai-giang.mp4" type="video/mp4">\n  <source src="media/bai-giang.webm" type="video/webm">\n  Trình duyệt không hỗ trợ thẻ video.\n</video>`;

        bodyHtml = `
          <div class="lab-controls">
            <button class="lab-chip ${vidControls ? "active" : ""}" id="l10-v-ctrl">controls: ${vidControls ? "BẬT" : "TẮT"}</button>
            <button class="lab-chip ${vidPoster ? "active" : ""}" id="l10-v-poster">poster (Ảnh bìa): ${vidPoster ? "BẬT" : "Tắt"}</button>
            <button class="lab-chip ${vidMuted ? "active" : ""}" id="l10-v-muted">muted: ${vidMuted ? "BẬT" : "Tắt"}</button>
            <button class="lab-chip ${vidLoop ? "active" : ""}" id="l10-v-loop">loop: ${vidLoop ? "BẬT" : "Tắt"}</button>
            <button class="lab-chip ${vidAutoplay ? "active" : ""}" id="l10-v-auto">autoplay: ${vidAutoplay ? "BẬT" : "Tắt"}</button>
          </div>
          <div class="lab-controls">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              width="${vidWidth}":
              <input id="l10-v-w" type="range" min="220" max="420" value="${vidWidth}" />
            </label>
            <button id="l10-start-stream" class="btn btn-primary btn-sm" type="button">▶ Nạp &amp; Phát luồng Video thử nghiệm</button>
          </div>
          ${vidAutoplay && !vidMuted ? `<div class="callout warn" style="margin-top:0;">⚠️ <strong>Quy tắc thực tế của trình duyệt:</strong> Bạn đang bật <code>autoplay</code> nhưng chưa bật <code>muted</code> → Chrome/Edge/Safari sẽ <strong>chặn tự phát</strong>! Hãy bật thêm <code>muted</code> để xem nó tự phát ngay!</div>` : ""}
          ${!vidControls ? `<div class="callout danger" style="margin-top:0;">⚠️ Bạn vừa tắt <code>controls</code> → Thanh nút Play/Pause/Âm lượng trên video đã biến mất!</div>` : ""}
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML5 &lt;video&gt;</div>
              <div class="code-block" style="margin:0;"><pre>${esc(code)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Trình phát &lt;video&gt; thực tế</div>
              <div class="lab-preview-frame" style="text-align:center;">
                <canvas id="l10-vid-canvas" width="440" height="248" class="hidden"></canvas>
                <video id="l10-real-video" width="${vidWidth}" ${vidControls ? "controls" : ""} ${vidMuted ? "muted" : ""} ${vidLoop ? "loop" : ""} ${vidPoster ? `poster="${svgPoster}"` : ""} playsinline style="max-width:100%;border-radius:10px;background:#0f172a;aspect-ratio:16/9;"></video>
                <p style="margin:8px 0 0;font-size:0.8rem;color:#475569;">
                  ${vidPoster ? "🖼️ Đang hiện ảnh bìa từ thuộc tính <code>poster</code>. Bấm nút <strong>Nạp &amp; Phát luồng Video</strong> ở trên để xem video chuyển động!" : "Mẹo: Bật <code>poster</code> để hiển thị ảnh đại diện chuyên nghiệp trước khi người xem bấm Play."}
                </p>
              </div>
            </div>
          </div>
        `;
      } else if (tab === "audio") {
        const tr = audioTracks[audTrack];
        const attrs = [audControls ? "controls" : "", audLoop ? "loop" : "", audMuted ? "muted" : ""].filter(Boolean).join(" ");
        const code = `<audio${attrs ? " " + attrs : ""}>\n  <source src="${tr.file}" type="audio/wav">\n  Trình duyệt không hỗ trợ audio.\n</audio>`;
        bodyHtml = `
          <div class="lab-controls">
            ${Object.entries(audioTracks).map(([k, t]) => `
              <button class="lab-chip ${audTrack === k ? "active" : ""}" data-aud-tr="${k}">🎵 ${t.name}</button>
            `).join("")}
          </div>
          <div class="lab-controls">
            <button class="lab-chip ${audControls ? "active" : ""}" id="l10-aud-ctrl">controls: ${audControls ? "BẬT" : "TẮT (Ẩn trình phát!)"}</button>
            <button class="lab-chip ${audLoop ? "active" : ""}" id="l10-aud-loop">loop (Lặp vô hạn): ${audLoop ? "BẬT" : "Tắt"}</button>
            <button class="lab-chip ${audMuted ? "active" : ""}" id="l10-aud-muted">muted (Tắt tiếng): ${audMuted ? "BẬT" : "Tắt"}</button>
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML5 &lt;audio&gt;</div>
              <div class="code-block" style="margin:0;"><pre>${esc(code)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Trình phát âm thanh thật (Bấm Play để nghe!)</div>
              <div class="lab-preview-frame">
                <audio ${attrs} style="width:100%;">
                  <source src="${tr.uri}" type="audio/wav">
                </audio>
                <p style="margin:12px 0 0;font-size:0.84rem;color:#475569;">
                  ${audControls
                    ? `🎧 Đang nạp bản <strong>${tr.name}</strong> (tổng hợp WAV trực tiếp 100% offline). Bấm nút Play để nghe thử!`
                    : "⚠️ Khi tắt <code>controls</code>, thẻ <code>&lt;audio&gt;</code> hoàn toàn vô hình trên giao diện — người dùng không có nút để bấm!"}
                </p>
              </div>
            </div>
          </div>
        `;
      } else if (tab === "iframe") {
        const srcMap = {
          web: "trang-thong-bao.html",
          map: "https://www.openstreetmap.org/export/embed.html",
          youtube: ifUseWrongYt ? "https://www.youtube.com/watch?v=dQw4w9WgXcQ" : "https://www.youtube.com/embed/dQw4w9WgXcQ"
        };
        const titleMap = {
          web: "Trang thông báo nội bộ",
          map: "Bản đồ Hồ Hoàn Kiếm",
          youtube: "Video hướng dẫn HTML5"
        };
        const docKey = ifMode === "youtube" && ifUseWrongYt ? "youtubeBlocked" : ifMode;
        const code = `<iframe\n  src="${srcMap[ifMode]}"\n  title="${titleMap[ifMode]}"\n  width="${ifWidthPct}%"\n  height="${ifHeightPx}"${ifMode === "youtube" ? "\n  allowfullscreen" : ""}${ifSandbox ? "\n  sandbox" : ""}\n  loading="lazy">\n</iframe>`;

        bodyHtml = `
          <div class="lab-controls">
            <button class="lab-chip ${ifMode === "web" ? "active" : ""}" data-l10-if="web">🌐 Nhúng Trang Web Con</button>
            <button class="lab-chip ${ifMode === "map" ? "active" : ""}" data-l10-if="map">🗺️ Nhúng Bản Đồ</button>
            <button class="lab-chip ${ifMode === "youtube" ? "active" : ""}" data-l10-if="youtube">▶ Nhúng YouTube</button>
          </div>
          <div class="lab-controls" style="gap:12px;">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              width="${ifWidthPct}%":
              <input id="l10-if-w" type="range" min="50" max="100" value="${ifWidthPct}" />
            </label>
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              height="${ifHeightPx}px":
              <input id="l10-if-h" type="range" min="130" max="260" value="${ifHeightPx}" />
            </label>
            <button class="lab-chip ${ifSandbox ? "active" : ""}" id="l10-if-sb">sandbox (Khóa script): ${ifSandbox ? "BẬT" : "Tắt"}</button>
            ${ifMode === "youtube" ? `<button class="lab-chip ${ifUseWrongYt ? "active" : ""}" id="l10-if-ytbad">${ifUseWrongYt ? "🚫 Đang thử link /watch?v= (Bị chặn!)" : "✅ Đang dùng link /embed/ (Chuẩn)"}</button>` : ""}
          </div>
          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">Mã HTML5 &lt;iframe&gt;</div>
              <div class="code-block" style="margin:0;"><pre>${esc(code)}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">Cửa sổ &lt;iframe&gt; thực tế</div>
              <div class="lab-preview-frame" style="padding:10px;text-align:center;">
                <iframe title="${esc(titleMap[ifMode])}" ${ifSandbox ? 'sandbox=""' : ""} style="width:${ifWidthPct}%;height:${ifHeightPx}px;border:2px solid #6366f1;border-radius:10px;" srcdoc="${esc(iframeDocs[docKey])}"></iframe>
                ${ifSandbox && ifMode === "web" ? `<p style="margin:8px 0 0;font-size:0.8rem;color:#d97706;">🛡️ Thuộc tính <code>sandbox</code> đang BẬT: thử bấm nút trong khung trên — JavaScript bên trong iframe đã bị chặn để bảo vệ trang web của bạn!</p>` : ""}
              </div>
            </div>
          </div>
        `;
      } else {
        // Tab 5: Link -> Iframe (target matches iframe name/id!)
        const cleanName = (iframeFrameName || "khung-chinh").replace(/[^a-zA-Z0-9_-]/g, "") || "khung-chinh";
        const usedTarget = targetMismatch ? cleanName + "_sai" : cleanName;
        const activePg = targetPages[targetPage];
        const codeLines = [
          `<span class="code-line"><span class="tok-comment">&lt;!-- Thanh liên kết: target phải KHỚP với name/id của iframe --&gt;</span></span>`,
          `<span class="code-line"><span class="tok-tag">&lt;p&gt;</span></span>`,
          ...Object.entries(targetPages).map(([k, pg]) =>
            `<span class="code-line ${k === targetPage ? "hl-line" : ""}">  <span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-val">"${pg.file}"</span> <span class="tok-attr">target</span>=<span class="tok-val">"${esc(usedTarget)}"</span><span class="tok-tag">&gt;</span>${esc(pg.label)}<span class="tok-tag">&lt;/a&gt;</span></span>`
          ),
          `<span class="code-line"><span class="tok-tag">&lt;/p&gt;</span></span>`,
          `<span class="code-line"></span>`,
          `<span class="code-line"><span class="tok-comment">&lt;!-- Khung nội tuyến nhận trang từ các liên kết trên --&gt;</span></span>`,
          `<span class="code-line hl-line"><span class="tok-tag">&lt;iframe</span> <span class="tok-attr">id</span>=<span class="tok-val">"${esc(cleanName)}"</span> <span class="tok-attr">name</span>=<span class="tok-val">"${esc(cleanName)}"</span></span>`,
          `<span class="code-line hl-line">        <span class="tok-attr">src</span>=<span class="tok-val">"${activePg.file}"</span> <span class="tok-attr">width</span>=<span class="tok-val">"100%"</span> <span class="tok-attr">height</span>=<span class="tok-val">"200"</span><span class="tok-tag">&gt;&lt;/iframe&gt;</span></span>`
        ];

        const mismatchDoc = `<body style="margin:0;padding:18px;font-family:sans-serif;background:#fef2f2;color:#991b1b;">
          <h3 style="margin:0 0 6px;">⚠️ Không khớp tên khung!</h3>
          <p style="margin:0;font-size:13.5px;">Liên kết đang gửi tới <code>target="${esc(usedTarget)}"</code> nhưng khung <code>&lt;iframe&gt;</code> lại tên là <code>name="${esc(cleanName)}"</code> → Trình duyệt sẽ <strong>mở sang Tab mới</strong> thay vì đổi nội dung trong khung này!</p>
        </body>`;

        bodyHtml = `
          <div class="lab-controls" style="gap:10px;">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
              Tên khung (<code>id</code> &amp; <code>name</code>):
              <input id="l10-if-name" type="text" value="${esc(cleanName)}" style="padding:5px 9px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);width:140px;font-family:var(--font-mono);" />
            </label>
            <button class="lab-chip ${targetMismatch ? "active" : ""}" id="l10-if-mismatch" type="button">
              ${targetMismatch ? "💥 Đang gõ SAI target (Xem lỗi!)" : "✅ target khớp chính xác với name/id"}
            </button>
          </div>

          <div class="callout ${targetMismatch ? "danger" : "tip"}" style="margin-top:0;">
            ${targetMismatch
              ? `❌ <strong>Lỗi không khớp:</strong> <code>target="${esc(usedTarget)}"</code> ≠ <code>name="${esc(cleanName)}"</code> → Bấm liên kết sẽ bị bật sang tab mới thay vì hiện trong khung!`
              : `🔗 <strong>Đang bắt cặp chuẩn:</strong> <code>&lt;a target="${esc(cleanName)}"&gt;</code> ➔ <code>&lt;iframe id="${esc(cleanName)}" name="${esc(cleanName)}"&gt;</code>. Hãy bấm các liên kết bên khung phải để xem nội dung đổi trực tiếp!`}
          </div>

          <div class="lab-split">
            <div class="lab-panel">
              <div class="lab-panel-title">1. Mã HTML kết hợp &lt;a&gt; + &lt;iframe&gt;</div>
              <div class="code-block" style="margin:0;"><pre style="white-space:pre-wrap;">${codeLines.join("\n")}</pre></div>
            </div>
            <div class="lab-panel">
              <div class="lab-panel-title">2. Thử bấm chọn liên kết → Xem khung Iframe đổi trang!</div>
              <div class="lab-preview-frame" style="padding:12px;">
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #e2e8f0;">
                  ${Object.entries(targetPages).map(([k, pg]) => `
                    <a href="#${pg.file}" data-l10-tpage="${k}" style="padding:6px 11px;border-radius:8px;font-size:0.82rem;font-weight:700;text-decoration:none;${k === targetPage ? "background:#4f46e5;color:#fff;" : "background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;"}">
                      ${esc(pg.label)}
                    </a>
                  `).join("")}
                </div>
                <iframe title="Khung hiển thị chuyên mục" style="width:100%;height:190px;border:2px solid ${targetMismatch ? "#ef4444" : "#4f46e5"};border-radius:10px;" srcdoc="${esc(targetMismatch ? mismatchDoc : activePg.doc)}"></iframe>
              </div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="lab-header">
          <div class="lab-title-group">
            <h2>🔬 Phòng Thí Nghiệm 10 (5-trong-1): Xưởng Đa Phương Tiện &amp; Iframe Động</h2>
            <p>Thử trực tiếp đủ 5 tính năng: <strong>Ảnh</strong> • <strong>Video</strong> • <strong>Âm thanh</strong> • <strong>Iframe</strong> • <strong>Liên kết đổi trang trong Iframe</strong>!</p>
          </div>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <button class="lab-chip ${tab === "img" ? "active" : ""}" data-l10-tab="img">🖼️ 1. Hình ảnh</button>
            <button class="lab-chip ${tab === "video" ? "active" : ""}" data-l10-tab="video">🎬 2. Video</button>
            <button class="lab-chip ${tab === "audio" ? "active" : ""}" data-l10-tab="audio">🎵 3. Âm thanh</button>
            <button class="lab-chip ${tab === "iframe" ? "active" : ""}" data-l10-tab="iframe">🪟 4. Iframe cơ bản</button>
            <button class="lab-chip ${tab === "link-iframe" ? "active" : ""}" data-l10-tab="link-iframe">🔗 5. Link đổi trang trong Iframe ⭐</button>
          </div>
          ${bodyHtml}
        </div>
      `;

      // Bind tab switches
      container.querySelectorAll("[data-l10-tab]").forEach(b => {
        b.addEventListener("click", () => { tab = b.getAttribute("data-l10-tab"); draw(); });
      });

      // Bind Image controls
      container.querySelectorAll("[data-img-sc]").forEach(b => {
        b.addEventListener("click", () => { imgScene = b.getAttribute("data-img-sc"); draw(); });
      });
      const imgW = container.querySelector("#l10-img-w");
      if (imgW) imgW.addEventListener("input", e => { imgWidth = Number(e.target.value); draw(); });
      const imgDis = container.querySelector("#l10-img-distort");
      if (imgDis) imgDis.addEventListener("click", () => { imgDistort = !imgDistort; draw(); });
      const imgFig = container.querySelector("#l10-img-fig");
      if (imgFig) imgFig.addEventListener("click", () => { imgUseFigure = !imgUseFigure; draw(); });
      const imgAlt = container.querySelector("#l10-img-alt");
      if (imgAlt) imgAlt.addEventListener("input", e => {
        imgAltText = e.target.value;
        draw();
        const rf = container.querySelector("#l10-img-alt");
        if (rf) { rf.focus(); rf.setSelectionRange(imgAltText.length, imgAltText.length); }
      });

      // Bind Video controls
      const vCtrl = container.querySelector("#l10-v-ctrl");
      if (vCtrl) vCtrl.addEventListener("click", () => { vidControls = !vidControls; draw(); });
      const vPos = container.querySelector("#l10-v-poster");
      if (vPos) vPos.addEventListener("click", () => { vidPoster = !vidPoster; draw(); });
      const vMut = container.querySelector("#l10-v-muted");
      if (vMut) vMut.addEventListener("click", () => { vidMuted = !vidMuted; draw(); });
      const vLoop = container.querySelector("#l10-v-loop");
      if (vLoop) vLoop.addEventListener("click", () => { vidLoop = !vidLoop; draw(); });
      const vAuto = container.querySelector("#l10-v-auto");
      if (vAuto) vAuto.addEventListener("click", () => { vidAutoplay = !vidAutoplay; draw(); });
      const vW = container.querySelector("#l10-v-w");
      if (vW) vW.addEventListener("input", e => { vidWidth = Number(e.target.value); draw(); });
      if (tab === "video") attachLiveVideoPlayer(container);

      // Bind Audio controls
      container.querySelectorAll("[data-aud-tr]").forEach(b => {
        b.addEventListener("click", () => { audTrack = b.getAttribute("data-aud-tr"); draw(); });
      });
      const audC = container.querySelector("#l10-aud-ctrl");
      if (audC) audC.addEventListener("click", () => { audControls = !audControls; draw(); });
      const audL = container.querySelector("#l10-aud-loop");
      if (audL) audL.addEventListener("click", () => { audLoop = !audLoop; draw(); });
      const audM = container.querySelector("#l10-aud-muted");
      if (audM) audM.addEventListener("click", () => { audMuted = !audMuted; draw(); });

      // Bind Iframe controls
      container.querySelectorAll("[data-l10-if]").forEach(b => {
        b.addEventListener("click", () => { ifMode = b.getAttribute("data-l10-if"); draw(); });
      });
      const ifW = container.querySelector("#l10-if-w");
      if (ifW) ifW.addEventListener("input", e => { ifWidthPct = Number(e.target.value); draw(); });
      const ifH = container.querySelector("#l10-if-h");
      if (ifH) ifH.addEventListener("input", e => { ifHeightPx = Number(e.target.value); draw(); });
      const ifSb = container.querySelector("#l10-if-sb");
      if (ifSb) ifSb.addEventListener("click", () => { ifSandbox = !ifSandbox; draw(); });
      const ifYt = container.querySelector("#l10-if-ytbad");
      if (ifYt) ifYt.addEventListener("click", () => { ifUseWrongYt = !ifUseWrongYt; draw(); });

      // Bind Link -> Iframe (Tab 5) controls
      const ifNameIn = container.querySelector("#l10-if-name");
      if (ifNameIn) {
        ifNameIn.addEventListener("input", e => {
          iframeFrameName = e.target.value;
          draw();
          const rf = container.querySelector("#l10-if-name");
          if (rf) { rf.focus(); rf.setSelectionRange(iframeFrameName.length, iframeFrameName.length); }
        });
      }
      const ifMis = container.querySelector("#l10-if-mismatch");
      if (ifMis) ifMis.addEventListener("click", () => { targetMismatch = !targetMismatch; draw(); });
      container.querySelectorAll("[data-l10-tpage]").forEach(a => {
        a.addEventListener("click", e => {
          e.preventDefault();
          targetPage = a.getAttribute("data-l10-tpage");
          draw();
        });
      });
    }
    draw();
  }

  const registry = {
    "lab-1": renderLab1,
    "lab-2": renderLab2,
    "lab-3": renderLab3,
    "lab-4": renderLab4,
    "lab-5": renderLab5,
    "lab-6": renderLab6,
    "lab-7": renderLab7,
    "lab-8": renderLab8,
    "lab-9": renderLab9,
    "lab-10": renderLab10
  };

  return {
    mount(labId, container) {
      if (registry[labId]) {
        registry[labId](container);
      }
    }
  };
})();
