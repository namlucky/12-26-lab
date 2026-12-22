/**
 * 12/26 LAB — Script tự động quét thư mục docs/ và cập nhật js/documents-data.js
 * Cách dùng: Chạy `node scripts/sync-docs.js` hoặc nhấp đúp `cap-nhat-tai-lieu.bat`
 * - Tự động nhận diện file trong 8 thư mục: toan, li, tin, anh, ngu-van, ktpl, su, dia
 * - Tự tính dung lượng, ngày cập nhật, định dạng file (PDF, DOCX, PPTX, XLSX, ZIP...)
 * - GIỮ NGUYÊN mọi link Google Drive / link ngoài và mô tả bạn đã thêm thủ công!
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const DOCS_DIR = path.join(ROOT, "docs");
const OUTPUT_FILE = path.join(ROOT, "js", "documents-data.js");

const SUBJECT_IDS = ["toan", "li", "tin", "anh", "ngu-van", "ktpl", "su", "dia"];

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1).replace(/\.0$/, "") + " KB";
  return (bytes / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, "") + " MB";
}

function formatDate(d) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function detectFileType(ext) {
  const e = ext.toLowerCase().replace(".", "");
  if (e === "pdf") return "PDF";
  if (["doc", "docx"].includes(e)) return "DOCX";
  if (["ppt", "pptx"].includes(e)) return "PPTX";
  if (["xls", "xlsx", "csv"].includes(e)) return "XLSX";
  if (["zip", "rar", "7z"].includes(e)) return "ZIP";
  if (["png", "jpg", "jpeg", "webp", "svg"].includes(e)) return "IMG";
  if (["html", "htm"].includes(e)) return "HTML";
  if (["txt", "md"].includes(e)) return "TXT";
  return (e || "FILE").toUpperCase();
}

function detectGrade(relPath) {
  const low = relPath.toLowerCase();
  if (/lop[-_\s]?10|\/10\/|10\b/.test(low)) return 10;
  if (/lop[-_\s]?11|\/11\/|11\b/.test(low)) return 11;
  if (/lop[-_\s]?12|\/12\/|12\b/.test(low)) return 12;
  return 12; // Mặc định Lớp 12 (có thể sửa trong documents-data.js nếu cần)
}

function detectCategory(relPath) {
  const low = relPath.toLowerCase();
  if (/de[-_\s]?thi|kiem[-_\s]?tra|dap[-_\s]?an|thi[-_\s]?thu/.test(low)) return "de-thi";
  if (/bai[-_\s]?tap|luyen[-_\s]?tap|chuyen[-_\s]?de|trac[-_\s]?nghiem/.test(low)) return "bai-tap";
  if (/slide|so[-_\s]?do|mindmap|pptx/.test(low)) return "slide";
  return "ly-thuyet";
}

function prettifyTitle(filename) {
  const base = filename.replace(/\.[^.]+$/, "");
  return base.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}

function walkFiles(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name.toLowerCase() === "readme.txt") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

// 1. Load existing data to preserve custom descriptions and external/Drive links
let existingDocs = [];
if (fs.existsSync(OUTPUT_FILE)) {
  try {
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(OUTPUT_FILE, "utf8"), ctx);
    if (Array.isArray(ctx.window.LAB_1226_DOCUMENTS)) {
      existingDocs = ctx.window.LAB_1226_DOCUMENTS;
    }
  } catch (err) {
    console.warn("Cảnh báo: không đọc được dữ liệu cũ, sẽ tạo mới:", err.message);
  }
}

const existingByUrl = new Map();
const externalDocs = [];
existingDocs.forEach(doc => {
  if (doc.source === "drive" || doc.source === "link" || /^https?:\/\//i.test(doc.url || "")) {
    externalDocs.push(doc);
  } else if (doc.url) {
    existingByUrl.set(doc.url, doc);
  }
});

// 2. Scan all 8 subject folders
const localDocs = [];
SUBJECT_IDS.forEach(subj => {
  const subjDir = path.join(DOCS_DIR, subj);
  const files = walkFiles(subjDir);
  files.forEach(fullPath => {
    const relFromRoot = path.relative(ROOT, fullPath).split(path.sep).join("/");
    const relInsideSubject = path.relative(subjDir, fullPath).split(path.sep);
    const folderPath = relInsideSubject.slice(0, -1); // [] if in subject root, ["Folder 1", "Subfolder 2"] if nested!
    const stat = fs.statSync(fullPath);
    const ext = path.extname(fullPath);
    const prev = existingByUrl.get(relFromRoot);
    const shortHash = crypto.createHash("sha1").update(relFromRoot).digest("hex").slice(0, 10);

    const isLegacyCollidingId = prev?.id && /^local-[a-z-]+-ZG9jcy/i.test(prev.id);
    localDocs.push({
      id: (!isLegacyCollidingId && prev?.id) || `local-${subj}-${shortHash}`,
      subject: subj,
      folderPath,
      grade: prev?.grade || detectGrade(relFromRoot),
      category: prev?.category || detectCategory(relFromRoot),
      title: prev?.title || prettifyTitle(path.basename(fullPath)),
      description: prev?.description || (folderPath.length ? `Thư mục: ${folderPath.join(" › ")}` : `Tài liệu tải trực tiếp từ kho 12/26 Lab.`),
      type: detectFileType(ext),
      size: formatBytes(stat.size),
      updated: formatDate(stat.mtime),
      source: "local",
      url: relFromRoot
    });
  });
});

const merged = [...localDocs, ...externalDocs];

const header = `/* =========================================================
   12/26 LAB — Kho Tài Liệu Học Tập (8 Môn Học)
   - File nội bộ trong thư mục docs/<mon>/ được tự động cập nhật
     khi bạn chạy cap-nhat-tai-lieu.bat (hoặc node scripts/sync-docs.js)
   - Link Google Drive / link ngoài được giữ nguyên tự động!
   ========================================================= */

window.LAB_1226_DOCUMENTS = ${JSON.stringify(merged, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, header, "utf8");

// Tự động cập nhật số phiên bản (?v=...) trong tai-lieu.html để tránh lỗi cache trình duyệt trên GitHub Pages!
const DOCS_HTML = path.join(ROOT, "tai-lieu.html");
if (fs.existsSync(DOCS_HTML)) {
  const stamp = Date.now();
  const html = fs.readFileSync(DOCS_HTML, "utf8").replace(
    /js\/documents-data\.js(?:\?v=\d+)?/g,
    `js/documents-data.js?v=${stamp}`
  );
  fs.writeFileSync(DOCS_HTML, html, "utf8");
}

console.log(`✅ Đã đồng bộ thành công ${localDocs.length} tệp nội bộ + ${externalDocs.length} liên kết Drive/ngoài -> js/documents-data.js`);
