const form = document.getElementById('infoForm');
const outEl = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const toast = document.getElementById('toast');
const charCount = document.getElementById('charCount');

// fields
const judgmentNoYearEl = document.getElementById('judgmentNoYear'); // ✅ NEW

const informantNameEl = document.getElementById('informantName');
const informerRankEl = document.getElementById('informerRank');
const offenderNameEl = document.getElementById('offenderName');
const offenderRankEl = document.getElementById('offenderRank');

const lawArticlesEl = document.getElementById('lawArticles');
const staffPenaltyEl = document.getElementById('staffPenalty');

const judgeEl = document.getElementById('judge');
const prosecutorEl = document.getElementById('prosecutor');
const coordinatorEl = document.getElementById('coordinator');

function setToast(msg, ok = true) {
  toast.textContent = msg || '';
  toast.style.color = ok ? '#0a7a2f' : '#b42318';
  if (msg) setTimeout(() => (toast.textContent = ''), 2200);
}

function setError(fieldId, msg) {
  const err = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (err) err.textContent = msg || '';
}

function safe(v) {
  return v && v.trim() ? v.trim() : '-';
}

// แปลงข้อความให้เป็น bullet list (รองรับหลายบรรทัด)
function toBulletLines(text) {
  const lines = (text || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  if (!lines.length) return '-';

  return lines.map((line) => (line.startsWith('-') ? line : `- ${line}`)).join('\n');
}

function validate() {
  let ok = true;

  const required = [
    {
      id: 'judgmentNoYear',
      el: judgmentNoYearEl,
      msg: 'กรุณากรอกครั้งที่ | ปีที่ลงคำพิพากษา',
    },
    { id: 'informantName', el: informantNameEl, msg: 'กรุณากรอกชื่อผู้แจ้ง' },
    { id: 'informerRank', el: informerRankEl, msg: 'กรุณากรอกยศผู้แจ้ง' },
    { id: 'offenderName', el: offenderNameEl, msg: 'กรุณากรอกชื่อผู้กระทำผิด' },
    { id: 'offenderRank', el: offenderRankEl, msg: 'กรุณากรอกยศผู้กระทำผิด' },
    { id: 'lawArticles', el: lawArticlesEl, msg: 'กรุณากรอกมาตราที่เจ้าหน้าที่สั่งฟ้อง' },
    { id: 'staffPenalty', el: staffPenaltyEl, msg: 'กรุณากรอกโทษที่เจ้าหน้าที่สั่งฟ้อง' },
  ];

  required.forEach((f) => setError(f.id, ''));

  required.forEach((f) => {
    if (!f.el.value.trim()) {
      setError(f.id, f.msg);
      ok = false;
    }
  });

  return ok;
}

function buildFormattedText(data) {
  const SEPARATOR = '-'.repeat(120);

  return [
    `# ${safe(data.judgmentNoYear)}`, // ✅ NEW (บรรทัดแรก)
    `[ 𝙉𝙖𝙢𝙚 𝙤𝙛 𝙞𝙣𝙛𝙤𝙧𝙢𝙖𝙣𝙩 | ชื่อผู้แจ้ง ] : ${safe(data.informantName)}`,
    `[ 𝙄𝙣𝙛𝙤𝙧𝙢𝙚𝙧'𝙨 𝙧𝙖𝙣𝙠|  ยศผู้แจ้ง ] : ${safe(data.informerRank)}`,
    `[ 𝙊𝙛𝙛𝙚𝙣𝙙𝙚𝙧'𝙨 𝙣𝙖𝙢𝙚 | ชื่อผู้กระทำผิด ] : ${safe(data.offenderName)}`,
    `[ 𝙊𝙛𝙛𝙚𝙣𝙙𝙚𝙧'𝙨 𝙧𝙖𝙣𝙠 | ยศ ] : ${safe(data.offenderRank)}`,
    `[ 𝘾𝙝𝙖𝙧𝙜𝙚𝙨 | ข้อหา ] : `,
    ``,
    `# มาตราที่เจ้าหน้าที่สั่งฟ้อง`,
    `ประมวลกฎหมายอาญาทหาร`,
    `**${toBulletLines(data.lawArticles)}**`,
    SEPARATOR,
    `**กำหนดประเภทอัตราโทษ`,
    `# โทษที่เจ้าหน้าที่สั่งฟ้อง (โทษสถานหนัก)`,
    `${toBulletLines(data.staffPenalty)}**`,
    ``,
    `[ ผู้พิพากษา ] : ${safe(data.judge)}`,
    `[ อัยการผู้รับผิดชอบคดี ] : ${safe(data.prosecutor)}`,
    `[ ผู้ประสานงาน ] : ${safe(data.coordinator)}`,
  ].join('\n');
}

function renderOutput() {
  const data = {
    judgmentNoYear: judgmentNoYearEl.value.trim(), // ✅ NEW
    informantName: informantNameEl.value.trim(),
    informerRank: informerRankEl.value.trim(),
    offenderName: offenderNameEl.value.trim(),
    offenderRank: offenderRankEl.value.trim(),
    lawArticles: lawArticlesEl.value.trim(),
    staffPenalty: staffPenaltyEl.value.trim(),
    judge: judgeEl.value.trim(),
    prosecutor: prosecutorEl.value.trim(),
    coordinator: coordinatorEl.value.trim(),
  };

  const formatted = buildFormattedText(data);
  outEl.textContent = formatted;

  copyBtn.disabled = formatted.length === 0;
  charCount.textContent = `${formatted.length} ตัวอักษร`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validate()) {
    setToast('ข้อมูลยังไม่ครบถ้วน กรุณาตรวจสอบอีกครั้ง', false);
    return;
  }

  renderOutput();
  setToast('สรุปข้อมูลเรียบร้อย ✅');
});

copyBtn.addEventListener('click', async () => {
  const text = outEl.textContent || '';
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    setToast('คัดลอกแล้ว ✅');
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    setToast('คัดลอกแล้ว ✅ (fallback)');
  }
});

clearBtn.addEventListener('click', () => {
  form.reset();
  outEl.textContent = '';
  copyBtn.disabled = true;
  charCount.textContent = '0 ตัวอักษร';

  [
    'judgmentNoYear', // ✅ NEW
    'informantName',
    'informerRank',
    'offenderName',
    'offenderRank',
    'lawArticles',
    'staffPenalty',
  ].forEach((id) => setError(id, ''));

  setToast('ล้างข้อมูลแล้ว');
});
