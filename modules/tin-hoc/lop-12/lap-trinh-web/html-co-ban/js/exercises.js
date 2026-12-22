/* =========================================================
   HTML LAB — Interactive 4-Mode Practice Engine
   1. Conceptual Quiz (A/B/C/D)
   2. Fill-in-the-Blank Code with Word Bank
   3. Live HTML Code Challenge with Real-Time Preview & DOM Auto-Grader
   4. Spot-the-Bug Debugger & Code Block Ordering Puzzle
   ========================================================= */

window.HTML_EXERCISES = (function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrapPreviewDoc(rawHtml) {
    // If user wrote a full <html> document, keep it; otherwise wrap with friendly baseline styling
    if (/<html[\s>]/i.test(rawHtml)) {
      return rawHtml;
    }
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: 'Be Vietnam Pro', system-ui, sans-serif; padding: 14px 16px; color: #0f172a; line-height: 1.6; margin: 0; }
    table { border-collapse: collapse; }
    th, td { padding: 6px 10px; }
    img { max-width: 100%; }
  </style>
</head>
<body>${rawHtml}</body>
</html>`;
  }

  function renderPracticeSuite(container, lesson, progressStore, onProgressChange) {
    const lessonProg = progressStore.getLesson(lesson.id);
    let activeTab = "quiz";

    // Local transient state per lesson session
    const quizAnswers = {};
    let blankValues = lesson.exercises.fillBlank.blanks.map(() => "");
    let blankChecked = false;
    let activeBlankIdx = 0;

    let codeValue = lesson.exercises.codeChallenge.starter;
    let codeChecksResult = null;
    let showHint = false;

    const puzzle = lesson.exercises.puzzle;
    let debugValue = puzzle.type === "debug" ? puzzle.buggyCode : "";
    let debugResult = null;

    let orderItems = puzzle.type === "order" ? shuffleDeterministic(puzzle.correctOrder) : [];
    let orderResult = null;

    function shuffleDeterministic(arr) {
      // Deterministic non-sorted permutation so every load is clearly scrambled
      const copy = arr.slice();
      if (copy.length <= 1) return copy;
      const rotated = copy.slice(1).concat(copy[0]);
      if (rotated.length >= 4) {
        const tmp = rotated[0];
        rotated[0] = rotated[2];
        rotated[2] = tmp;
      }
      return rotated;
    }

    function markDone(part) {
      progressStore.markPart(lesson.id, part);
      if (onProgressChange) onProgressChange();
      updateTabChecks();
    }

    function updateTabChecks() {
      const p = progressStore.getLesson(lesson.id);
      container.querySelectorAll("[data-ptab]").forEach(btn => {
        const k = btn.getAttribute("data-ptab");
        const checkEl = btn.querySelector(".tab-check");
        if (checkEl) checkEl.textContent = p[k] ? "✓" : "";
      });
    }

    function renderShell() {
      const p = progressStore.getLesson(lesson.id);
      const puzzleTabLabel = puzzle.type === "debug" ? "🐞 Săn lỗi HTML" : "🧩 Xếp khối Code";

      container.innerHTML = `
        <div class="practice-header">
          <div class="practice-header-top">
            <div>
              <h2>🎯 Thực hành &amp; Kiểm tra Bản chất — Bài ${lesson.id}</h2>
              <p class="muted" style="margin:4px 0 0;font-size:0.86rem;">Hoàn thành các chế độ bên dưới để củng cố trí nhớ chủ động thay vì chỉ đọc lướt!</p>
            </div>
            <span id="lesson-done-pill" class="pill ${p.completed ? "success" : ""}">
              ${p.completed ? "✅ Đã làm chủ bài này" : "⏳ Đang thực hành"}
            </span>
          </div>
          <div class="practice-tabs" role="tablist">
            <button class="practice-tab ${activeTab === "quiz" ? "active" : ""}" data-ptab="quiz" type="button">
              📝 Trắc nghiệm A/B/C/D <span class="tab-check">${p.quiz ? "✓" : ""}</span>
            </button>
            <button class="practice-tab ${activeTab === "blank" ? "active" : ""}" data-ptab="blank" type="button">
              ✏️ Điền mã còn thiếu <span class="tab-check">${p.blank ? "✓" : ""}</span>
            </button>
            <button class="practice-tab ${activeTab === "code" ? "active" : ""}" data-ptab="code" type="button">
              💻 Gõ Code trực tiếp <span class="tab-check">${p.code ? "✓" : ""}</span>
            </button>
            <button class="practice-tab ${activeTab === "puzzle" ? "active" : ""}" data-ptab="puzzle" type="button">
              ${puzzleTabLabel} <span class="tab-check">${p.puzzle ? "✓" : ""}</span>
            </button>
          </div>
        </div>
        <div class="practice-body" id="practice-body"></div>
      `;

      container.querySelectorAll("[data-ptab]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-ptab");
          container.querySelectorAll("[data-ptab]").forEach(b => b.classList.toggle("active", b === btn));
          renderBody();
        });
      });

      renderBody();
    }

    function renderBody() {
      const body = container.querySelector("#practice-body");
      if (activeTab === "quiz") renderQuiz(body);
      else if (activeTab === "blank") renderFillBlank(body);
      else if (activeTab === "code") renderCodeChallenge(body);
      else renderPuzzle(body);

      const pill = container.querySelector("#lesson-done-pill");
      const p = progressStore.getLesson(lesson.id);
      if (pill) {
        pill.className = `pill ${p.completed ? "success" : ""}`;
        pill.textContent = p.completed ? "✅ Đã làm chủ bài này" : "⏳ Đang thực hành";
      }
    }

    // -----------------------------------------------------
    // MODE 1: QUIZ (A, B, C, D)
    // -----------------------------------------------------
    function renderQuiz(body) {
      const questions = lesson.exercises.quiz;
      const letters = ["A", "B", "C", "D"];
      let correctCount = 0;
      let answeredCount = 0;
      questions.forEach((q, i) => {
        if (quizAnswers[i] !== undefined) {
          answeredCount++;
          if (quizAnswers[i] === q.answer) correctCount++;
        }
      });

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <span class="muted" style="font-size:0.88rem;">Chọn đáp án đúng nhất — giải thích bản chất hiện ngay sau mỗi câu!</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill ${answeredCount === questions.length && correctCount === questions.length ? "success" : ""}">
              Điểm: ${correctCount} / ${questions.length}
            </span>
            ${answeredCount > 0 ? `<button id="quiz-reset-btn" class="btn btn-ghost btn-sm" type="button">↻ Làm lại</button>` : ""}
          </div>
        </div>
        ${questions.map((item, qIdx) => {
          const picked = quizAnswers[qIdx];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === item.answer;
          return `
            <div class="quiz-item">
              <div class="quiz-question">Câu ${qIdx + 1}: ${esc(item.q)}</div>
              <div class="quiz-options">
                ${item.options.map((opt, oIdx) => {
                  let cls = "";
                  if (isAnswered) {
                    if (oIdx === item.answer) cls = "correct";
                    else if (oIdx === picked) cls = "wrong";
                  }
                  return `
                    <button class="quiz-opt ${cls}" data-q="${qIdx}" data-o="${oIdx}" type="button" ${isAnswered ? "disabled" : ""}>
                      <span class="quiz-opt-letter">${letters[oIdx]}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${isAnswered ? `
                <div class="quiz-feedback ${isCorrect ? "ok" : "no"}">
                  <strong>${isCorrect ? "✅ Chính xác!" : "❌ Chưa đúng rồi!"}</strong> ${esc(item.explain)}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      `;

      body.querySelectorAll(".quiz-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.getAttribute("data-q"));
          const oi = Number(btn.getAttribute("data-o"));
          quizAnswers[qi] = oi;

          // Check if all answered with >= 75% correct
          let c = 0, a = 0;
          questions.forEach((q, idx) => {
            if (quizAnswers[idx] !== undefined) {
              a++;
              if (quizAnswers[idx] === q.answer) c++;
            }
          });
          if (a === questions.length && c >= Math.ceil(questions.length * 0.75)) {
            markDone("quiz");
          }
          renderBody();
        });
      });

      const resetBtn = body.querySelector("#quiz-reset-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
          renderBody();
        });
      }
    }

    // -----------------------------------------------------
    // MODE 2: FILL-IN-THE-BLANK CODE
    // -----------------------------------------------------
    function renderFillBlank(body) {
      const fb = lesson.exercises.fillBlank;

      // Replace {{0}}, {{1}}... with actual <input> HTML
      const escapedTemplate = esc(fb.template);
      const renderedCode = escapedTemplate.replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
        const idx = Number(numStr);
        const blank = fb.blanks[idx];
        const val = blankValues[idx] || "";
        let statusCls = "";
        if (blankChecked) {
          statusCls = isBlankCorrect(idx, val) ? "ok" : "bad";
        }
        const widthCh = Math.max(8, (blank.answers[0]?.length || 6) + 3);
        return `<input class="blank-input ${statusCls}" data-blank-idx="${idx}" type="text" value="${esc(val)}" placeholder="${esc(blank.placeholder)}" style="width:${widthCh}ch;" autocomplete="off" spellcheck="false" />`;
      });

      function isBlankCorrect(idx, val) {
        const blank = fb.blanks[idx];
        const clean = val.trim().toLowerCase();
        if (!clean) return false;
        if (blank.matchIndex !== undefined) {
          const refVal = (blankValues[blank.matchIndex] || "").trim().toLowerCase();
          if (refVal && clean !== refVal) return false;
        }
        return blank.answers.some(a => a.toLowerCase() === clean);
      }

      const allRight = blankChecked && fb.blanks.every((_, i) => isBlankCorrect(i, blankValues[i] || ""));

      body.innerHTML = `
        <p class="blank-prompt">${fb.prompt}</p>
        <div style="font-size:0.82rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">
          💡 Ngân hàng từ khóa gợi ý (bấm vào từ để điền nhanh vào ô đang chọn):
        </div>
        <div class="word-bank">
          ${fb.wordBank.map(w => `<button class="word-chip" data-chip="${esc(w)}" type="button">${esc(w)}</button>`).join("")}
        </div>
        <div class="blank-code-box">${renderedCode}</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <button id="fb-check-btn" class="btn btn-primary" type="button">✔ Kiểm tra đáp án</button>
          <button id="fb-show-btn" class="btn btn-secondary" type="button">👁 Xem lời giải</button>
          <button id="fb-clear-btn" class="btn btn-ghost" type="button">↻ Xóa làm lại</button>
        </div>
        ${blankChecked ? `
          <div class="callout ${allRight ? "tip" : "danger"}" style="margin-top:14px;margin-bottom:0;">
            ${allRight
              ? "🎉 <strong>Hoàn hảo 100%!</strong> Bạn đã điền chính xác mọi mảnh ghép mã HTML!"
              : "⚠️ Một số ô viền <strong>đỏ</strong> chưa chính xác. Hãy kiểm tra lại chính tả hoặc bấm vào từ khóa gợi ý phía trên nhé!"}
          </div>
        ` : ""}
      `;

      body.querySelectorAll(".blank-input").forEach(inp => {
        const idx = Number(inp.getAttribute("data-blank-idx"));
        inp.addEventListener("focus", () => { activeBlankIdx = idx; });
        inp.addEventListener("input", e => {
          blankValues[idx] = e.target.value;
          blankChecked = false;
        });
      });

      body.querySelectorAll(".word-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const word = chip.getAttribute("data-chip");
          // Put into active blank if empty, else find first empty blank, else overwrite active
          let targetIdx = activeBlankIdx;
          if ((blankValues[targetIdx] || "").trim() !== "") {
            const firstEmpty = blankValues.findIndex(v => !v.trim());
            if (firstEmpty !== -1) targetIdx = firstEmpty;
          }
          blankValues[targetIdx] = word;
          activeBlankIdx = Math.min(fb.blanks.length - 1, targetIdx + 1);
          blankChecked = false;
          renderBody();
        });
      });

      body.querySelector("#fb-check-btn").addEventListener("click", () => {
        blankChecked = true;
        const ok = fb.blanks.every((_, i) => isBlankCorrect(i, blankValues[i] || ""));
        if (ok) markDone("blank");
        renderBody();
      });

      body.querySelector("#fb-show-btn").addEventListener("click", () => {
        blankValues = fb.blanks.map(b => b.answers[0]);
        blankChecked = true;
        renderBody();
      });

      body.querySelector("#fb-clear-btn").addEventListener("click", () => {
        blankValues = fb.blanks.map(() => "");
        blankChecked = false;
        activeBlankIdx = 0;
        renderBody();
      });
    }

    // -----------------------------------------------------
    // MODE 3: LIVE CODING CHALLENGE + AUTO-GRADER
    // -----------------------------------------------------
    function renderCodeChallenge(body) {
      const ch = lesson.exercises.codeChallenge;

      body.innerHTML = `
        <div class="callout" style="margin-top:0;">
          <strong>📋 Đề bài thực hành:</strong> ${ch.prompt}
        </div>
        <div class="code-challenge-grid">
          <div class="editor-pane">
            <div class="pane-bar">
              <span>✏️ Trình soạn thảo HTML</span>
              <span class="muted">Tự động cập nhật bên phải</span>
            </div>
            <textarea id="ch-editor" class="code-textarea" spellcheck="false">${esc(codeValue)}</textarea>
          </div>
          <div class="preview-pane">
            <div class="pane-bar">
              <span>🌐 Kết quả hiển thị trực tiếp</span>
              <span class="muted">Live Preview</span>
            </div>
            <iframe id="ch-preview" class="preview-iframe" title="Xem trước bài tập HTML" sandbox="allow-same-origin"></iframe>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center;">
          <button id="ch-grade-btn" class="btn btn-primary" type="button">🚀 Chấm bài tự động</button>
          <button id="ch-hint-btn" class="btn btn-secondary" type="button">💡 ${showHint ? "Ẩn gợi ý" : "Xem gợi ý"}</button>
          <button id="ch-sol-btn" class="btn btn-ghost" type="button">👁 Xem lời giải mẫu</button>
          <button id="ch-reset-btn" class="btn btn-ghost" type="button">↻ Khôi phục đề</button>
        </div>
        ${showHint ? `<div class="callout warn" style="margin-top:12px;"><strong>💡 Gợi ý:</strong> ${esc(ch.hint)}</div>` : ""}
        <div id="ch-checks-area" class="checks-list"></div>
      `;

      const editor = body.querySelector("#ch-editor");
      const preview = body.querySelector("#ch-preview");
      const checksArea = body.querySelector("#ch-checks-area");

      function updatePreview() {
        preview.srcdoc = wrapPreviewDoc(codeValue);
      }

      function renderChecks() {
        checksArea.innerHTML = ch.checks.map((c, idx) => {
          const state = codeChecksResult ? (codeChecksResult[idx] ? "pass" : "fail") : "";
          const icon = codeChecksResult ? (codeChecksResult[idx] ? "✅" : "❌") : "⬜";
          return `<div class="check-row ${state}"><span>${icon}</span><span>${esc(c.label)}</span></div>`;
        }).join("");
      }

      updatePreview();
      renderChecks();

      editor.addEventListener("input", () => {
        codeValue = editor.value;
        updatePreview();
      });

      // Allow Tab key to insert 2 spaces inside editor
      editor.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + "  " + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 2;
          codeValue = editor.value;
          updatePreview();
        }
      });

      body.querySelector("#ch-grade-btn").addEventListener("click", () => {
        const parser = new DOMParser();
        const parsed = parser.parseFromString(codeValue, "text/html");
        codeChecksResult = ch.checks.map(c => {
          try {
            return !!c.test(parsed, codeValue);
          } catch {
            return false;
          }
        });
        renderChecks();
        if (codeChecksResult.every(Boolean)) {
          markDone("code");
          window.HTML_APP_TOAST && window.HTML_APP_TOAST("🎉 Xuất sắc! Bài code của bạn vượt qua toàn bộ tiêu chí kiểm tra!");
        }
      });

      body.querySelector("#ch-hint-btn").addEventListener("click", () => {
        showHint = !showHint;
        renderBody();
      });

      body.querySelector("#ch-sol-btn").addEventListener("click", () => {
        codeValue = ch.solution;
        codeChecksResult = null;
        renderBody();
      });

      body.querySelector("#ch-reset-btn").addEventListener("click", () => {
        codeValue = ch.starter;
        codeChecksResult = null;
        renderBody();
      });
    }

    // -----------------------------------------------------
    // MODE 4: SPOT-THE-BUG DEBUGGER OR CODE ORDERING PUZZLE
    // -----------------------------------------------------
    function renderPuzzle(body) {
      if (puzzle.type === "debug") {
        body.innerHTML = `
          <h3 style="margin:0 0 8px;">${puzzle.title}</h3>
          <p class="muted" style="margin:0 0 12px;">${puzzle.prompt}</p>
          <div class="editor-pane">
            <div class="pane-bar">
              <span>🐞 Mã HTML đang bị lỗi — Hãy sửa trực tiếp bên dưới</span>
            </div>
            <textarea id="dbg-editor" class="code-textarea" style="min-height:170px;" spellcheck="false">${esc(debugValue)}</textarea>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
            <button id="dbg-check-btn" class="btn btn-primary" type="button">✔ Kiểm tra bản sửa lỗi</button>
            <button id="dbg-sol-btn" class="btn btn-secondary" type="button">👁 Xem cách sửa chuẩn</button>
            <button id="dbg-reset-btn" class="btn btn-ghost" type="button">↻ Đặt lại lỗi ban đầu</button>
          </div>
          ${debugResult !== null ? `
            <div class="callout ${debugResult ? "tip" : "danger"}" style="margin-top:14px;margin-bottom:0;">
              ${debugResult ? `✅ ${esc(puzzle.feedbackOk)}` : `❌ ${esc(puzzle.feedbackFail)}`}
            </div>
          ` : ""}
        `;

        const ed = body.querySelector("#dbg-editor");
        ed.addEventListener("input", () => {
          debugValue = ed.value;
          debugResult = null;
        });

        body.querySelector("#dbg-check-btn").addEventListener("click", () => {
          debugResult = !!puzzle.validate(debugValue);
          if (debugResult) markDone("puzzle");
          renderBody();
        });

        body.querySelector("#dbg-sol-btn").addEventListener("click", () => {
          debugValue = puzzle.solution;
          debugResult = true;
          renderBody();
        });

        body.querySelector("#dbg-reset-btn").addEventListener("click", () => {
          debugValue = puzzle.buggyCode;
          debugResult = null;
          renderBody();
        });
      } else {
        // Code Ordering Puzzle
        body.innerHTML = `
          <h3 style="margin:0 0 8px;">${puzzle.title}</h3>
          <p class="muted" style="margin:0 0 12px;">${puzzle.prompt} (Dùng nút ▲ / ▼ để di chuyển vị trí các khối)</p>
          <div class="order-list">
            ${orderItems.map((line, i) => `
              <div class="order-row">
                <span style="color:#94a3b8;font-size:0.78rem;min-width:20px;">#${i + 1}</span>
                <span style="white-space:pre-wrap;">${esc(line)}</span>
                <div class="order-row-btns">
                  <button class="order-move-btn" data-move-up="${i}" type="button" ${i === 0 ? "disabled style='opacity:0.35'" : ""} title="Đưa lên">▲</button>
                  <button class="order-move-btn" data-move-down="${i}" type="button" ${i === orderItems.length - 1 ? "disabled style='opacity:0.35'" : ""} title="Đưa xuống">▼</button>
                </div>
              </div>
            `).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
            <button id="ord-check-btn" class="btn btn-primary" type="button">✔ Kiểm tra thứ tự</button>
            <button id="ord-sol-btn" class="btn btn-secondary" type="button">👁 Xem thứ tự chuẩn</button>
            <button id="ord-reset-btn" class="btn btn-ghost" type="button">↻ Xáo trộn lại</button>
          </div>
          ${orderResult !== null ? `
            <div class="callout ${orderResult ? "tip" : "danger"}" style="margin-top:14px;margin-bottom:0;">
              ${orderResult
                ? "🎉 <strong>Chính xác tuyệt đối!</strong> Bạn nắm rất vững logic trình tự cấu trúc HTML!"
                : "❌ Thứ tự vẫn chưa khớp hoàn toàn. Hãy đọc kỹ từ đầu đến cuối và kiểm tra lại cặp thẻ mở/đóng nhé!"}
            </div>
          ` : ""}
        `;

        body.querySelectorAll("[data-move-up]").forEach(btn => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-move-up"));
            if (i > 0) {
              [orderItems[i - 1], orderItems[i]] = [orderItems[i], orderItems[i - 1]];
              orderResult = null;
              renderBody();
            }
          });
        });

        body.querySelectorAll("[data-move-down]").forEach(btn => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-move-down"));
            if (i < orderItems.length - 1) {
              [orderItems[i + 1], orderItems[i]] = [orderItems[i], orderItems[i + 1]];
              orderResult = null;
              renderBody();
            }
          });
        });

        body.querySelector("#ord-check-btn").addEventListener("click", () => {
          orderResult = orderItems.every((item, idx) => item === puzzle.correctOrder[idx]);
          if (orderResult) markDone("puzzle");
          renderBody();
        });

        body.querySelector("#ord-sol-btn").addEventListener("click", () => {
          orderItems = puzzle.correctOrder.slice();
          orderResult = true;
          renderBody();
        });

        body.querySelector("#ord-reset-btn").addEventListener("click", () => {
          orderItems = shuffleDeterministic(puzzle.correctOrder);
          orderResult = null;
          renderBody();
        });
      }
    }

    renderShell();
  }

  return {
    renderPracticeSuite,
    wrapPreviewDoc
  };
})();
