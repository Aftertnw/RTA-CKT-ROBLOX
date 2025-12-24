const form = document.getElementById("infoForm");
const outEl = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const toast = document.getElementById("toast");
const charCount = document.getElementById("charCount");

const nameEl = document.getElementById("name");
const posEl = document.getElementById("position");
const noteEl = document.getElementById("note");
const otherEl = document.getElementById("other");

function setToast(msg, ok = true) {
  toast.textContent = msg || "";
  toast.style.color = ok ? "#0a7a2f" : "#b42318";
  if (msg) setTimeout(() => (toast.textContent = ""), 2200);
}

function setError(fieldId, msg) {
  const err = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (err) err.textContent = msg || "";
}

function validate() {
  let ok = true;

  const name = nameEl.value.trim();
  const position = posEl.value.trim();

  setError("name", "");
  setError("position", "");

  if (!name) {
    setError("name", "กรุณากรอกชื่อ");
    ok = false;
  }
  if (!position) {
    setError("position", "กรุณากรอกตำแหน่ง");
    ok = false;
  }

  return ok;
}

function buildFormattedText({ name, position, note, other }) {
  return [
    `[ ชื่อ ]: ${name}`,
    `[ ตำแหน่ง ]: ${position}`,
    `[ หมายเหตุ ]: ${note || "-"}`,
    `[ อื่นๆ ]: ${other || "-"}`,
  ].join("\n");
}

function renderOutput() {
  const data = {
    name: nameEl.value.trim(),
    position: posEl.value.trim(),
    note: noteEl.value.trim(),
    other: otherEl.value.trim(),
  };
  const formatted = buildFormattedText(data);

  outEl.textContent = formatted;
  copyBtn.disabled = formatted.length === 0;
  charCount.textContent = `${formatted.length} ตัวอักษร`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validate()) {
    setToast("ข้อมูลยังไม่ครบถ้วน กรุณาตรวจสอบอีกครั้ง", false);
    return;
  }

  renderOutput();
  setToast("สรุปข้อมูลเรียบร้อย ✅");
});

copyBtn.addEventListener("click", async () => {
  const text = outEl.textContent || "";
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    setToast("คัดลอกแล้ว ✅");
  } catch (err) {
    // fallback (บาง browser/บางเงื่อนไข clipboard ใช้ไม่ได้)
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    setToast("คัดลอกแล้ว ✅ (fallback)");
  }
});

clearBtn.addEventListener("click", () => {
  form.reset();
  outEl.textContent = "";
  copyBtn.disabled = true;
  charCount.textContent = "0 ตัวอักษร";
  setError("name", "");
  setError("position", "");
  setToast("ล้างข้อมูลแล้ว");
});

// (เสริม) ถ้าอยากให้พิมพ์แล้ว preview สด ให้เปิดใช้งานบรรทัดล่าง
// [nameEl, posEl, noteEl, otherEl].forEach(el => el.addEventListener("input", renderOutput));
