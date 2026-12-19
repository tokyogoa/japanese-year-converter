"use strict";

/* wareki.org hub — converter, age calculator, and app links.
   To add an app: add one .app-card in index.html and its label keys below. */

const ERAS = [
  { id: "reiwa",  kanji: "令和", ko: "레이와",   en: "Reiwa",  zh: "令和", start: "2019-05-01", end: null,         offset: 2018, max: null },
  { id: "heisei", kanji: "平成", ko: "헤이세이", en: "Heisei", zh: "平成", start: "1989-01-08", end: "2019-04-30", offset: 1988, max: 31 },
  { id: "showa",  kanji: "昭和", ko: "쇼와",     en: "Shōwa",  zh: "昭和", start: "1926-12-25", end: "1989-01-07", offset: 1925, max: 64 },
  { id: "taisho", kanji: "大正", ko: "다이쇼",   en: "Taishō", zh: "大正", start: "1912-07-30", end: "1926-12-24", offset: 1911, max: 15 },
  { id: "meiji",  kanji: "明治", ko: "메이지",   en: "Meiji",  zh: "明治", start: "1868-01-25", end: "1912-07-29", offset: 1867, max: 45 }
];

const I18N = {
  ja: {
    skip: "アプリへ移動", eyebrow: "毎日使う道具を、ひとつの入口に", headline: "開いてすぐ、使える。",
    today: (d, e) => `今日は <strong>${d}</strong> · <strong>${e}</strong>`,
    converterTitle: "和暦・西暦変換", converterSub: "入力すると、その場で変換します", thisYear: "今年",
    western: "西暦", wareki: "和暦", yearUnit: "年", copy: "コピー", copied: "コピーしました",
    result: (w, e) => `${w}年 = ${e}`,
    crossover: (y, prev, prevEnd, next, nextStart) => `${y}年は切り替わりの年です。${prev}は${prevEnd}まで、${next}は${nextStart}から。`,
    tooEarly: "1868年（明治元年）以降を入力してください。",
    eraEnded: (era, max) => `${era}は${max}年までです。`,
    ageTitle: "年齢計算", ageSub: "生年月日から満年齢と和暦を表示", birth: "生年月日", reference: "基準日",
    ageResult: (age, era) => era ? `満${age}歳 · ${era}生まれ` : `満${age}歳`,
    ageFuture: "生年月日が基準日より後です。",
    appsTitle: "よく使うアプリ", appsSub: "タップしてすぐ開く",
    appEnglish: "英語を少しずつ、毎日", appSosiName: "서시유학", appSosi: "セブ留学の総費用を先に公開",
    appParking: "東京の無料駐車スポット探し", appPdf: "PDFを手早く整える", appLogos: "聖書通読の記録",
    appAge: "このページですぐ計算", appsNote: "新しいアプリができたら、ここに足していきます。",
    about: "サイト概要", guide: "利用ガイド", privacy: "プライバシー",
    title: "和暦・西暦変換と便利ツール | wareki.org"
  },
  ko: {
    skip: "앱으로 이동", eyebrow: "매일 쓰는 도구를 하나의 입구에", headline: "열면 바로, 쓸 수 있게.",
    today: (d, e) => `오늘은 <strong>${d}</strong> · <strong>${e}</strong>`,
    converterTitle: "와레키·서력 변환", converterSub: "입력하면 그 자리에서 변환해요", thisYear: "올해",
    western: "서력", wareki: "와레키", yearUnit: "년", copy: "복사", copied: "복사했어요",
    result: (w, e) => `${w}년 = ${e}`,
    crossover: (y, prev, prevEnd, next, nextStart) => `${y}년은 연호가 바뀌는 해예요. ${prev}는 ${prevEnd}까지, ${next}는 ${nextStart}부터예요.`,
    tooEarly: "1868년(메이지 원년) 이후를 입력해 주세요.",
    eraEnded: (era, max) => `${era}는 ${max}년까지예요.`,
    ageTitle: "나이 계산기", ageSub: "생년월일로 만 나이와 와레키를 표시해요", birth: "생년월일", reference: "기준일",
    ageResult: (age, era) => era ? `만 ${age}세 · ${era}생` : `만 ${age}세`,
    ageFuture: "생년월일이 기준일보다 뒤예요.",
    appsTitle: "자주 쓰는 앱", appsSub: "눌러서 바로 열기",
    appEnglish: "영어를 조금씩, 매일", appSosiName: "서시유학", appSosi: "세부 유학 총비용을 먼저 공개",
    appParking: "도쿄 무료 주차 자리 찾기", appPdf: "PDF를 빠르게 다듬기", appLogos: "성경 통독 기록",
    appAge: "이 페이지에서 바로 계산", appsNote: "새 앱이 생기면 여기에 하나씩 더해갈게요.",
    about: "사이트 소개", guide: "이용 안내", privacy: "개인정보",
    title: "와레키·서력 변환과 편리한 도구 | wareki.org"
  },
  en: {
    skip: "Skip to apps", eyebrow: "Everyday tools, one front door", headline: "Open it. Use it.",
    today: (d, e) => `Today is <strong>${d}</strong> · <strong>${e}</strong>`,
    converterTitle: "Wareki ↔ Western year", converterSub: "Converts as you type", thisYear: "This year",
    western: "Western", wareki: "Wareki", yearUnit: "", copy: "Copy", copied: "Copied",
    result: (w, e) => `${w} = ${e}`,
    crossover: (y, prev, prevEnd, next, nextStart) => `${y} is a changeover year: ${prev} ends ${prevEnd}, ${next} begins ${nextStart}.`,
    tooEarly: "Enter 1868 (Meiji 1) or later.",
    eraEnded: (era, max) => `${era} ended at year ${max}.`,
    ageTitle: "Age calculator", ageSub: "Age and birth era from a birth date", birth: "Date of birth", reference: "As of",
    ageResult: (age, era) => era ? `Age ${age} · born in ${era}` : `Age ${age}`,
    ageFuture: "Date of birth is after the reference date.",
    appsTitle: "Apps I use often", appsSub: "Tap to open",
    appEnglish: "A little English, every day", appSosiName: "Sosi Abroad", appSosi: "Cebu study costs, up front",
    appParking: "Free parking spots in Tokyo", appPdf: "Tidy up PDFs quickly", appLogos: "Bible reading record",
    appAge: "Calculate on this page", appsNote: "New apps will be added here as they arrive.",
    about: "About", guide: "Guide", privacy: "Privacy",
    title: "Wareki converter and handy tools | wareki.org"
  },
  zh: {
    skip: "跳到应用", eyebrow: "每天用的工具，一个入口", headline: "打开就能用。",
    today: (d, e) => `今天是 <strong>${d}</strong> · <strong>${e}</strong>`,
    converterTitle: "和历・西历转换", converterSub: "输入即转换", thisYear: "今年",
    western: "西历", wareki: "和历", yearUnit: "年", copy: "复制", copied: "已复制",
    result: (w, e) => `${w}年 = ${e}`,
    crossover: (y, prev, prevEnd, next, nextStart) => `${y}年是年号交替之年：${prev}到${prevEnd}，${next}从${nextStart}开始。`,
    tooEarly: "请输入1868年（明治元年）之后。",
    eraEnded: (era, max) => `${era}只到${max}年。`,
    ageTitle: "年龄计算", ageSub: "由出生日期显示周岁与和历", birth: "出生日期", reference: "基准日",
    ageResult: (age, era) => era ? `${age}岁 · ${era}出生` : `${age}岁`,
    ageFuture: "出生日期晚于基准日。",
    appsTitle: "常用应用", appsSub: "点按打开",
    appEnglish: "每天学一点英语", appSosiName: "서시유학", appSosi: "先公开宿务留学总费用",
    appParking: "东京免费停车位", appPdf: "快速整理 PDF", appLogos: "圣经通读记录",
    appAge: "在本页直接计算", appsNote: "新应用会陆续加到这里。",
    about: "关于本站", guide: "使用指南", privacy: "隐私",
    title: "和历・西历转换与便利工具 | wareki.org"
  }
};

function eraName(era, lang) {
  if (lang === "ko") return era.ko;
  if (lang === "en") return era.en;
  return era.kanji;
}
function eraYearLabel(era, year, lang) {
  const n = year - era.offset;
  if (lang === "en") return `${era.en} ${n}`;
  if (lang === "ko") return `${era.ko} ${n}년`;
  return `${era.kanji}${n === 1 ? "元" : n}年`;
}
function eraForYear(year) {
  return ERAS.find(e => year >= Number(e.start.slice(0, 4)) &&
    (!e.end || year <= Number(e.end.slice(0, 4)))) || null;
}
function eraForDate(iso) {
  return ERAS.find(e => iso >= e.start && (!e.end || iso <= e.end)) || null;
}
function westernFromEra(era, eraYear) {
  if (!era || !Number.isInteger(eraYear) || eraYear < 1) return null;
  if (era.max && eraYear > era.max) return null;
  return era.offset + eraYear;
}
function crossoverFor(year) {
  const next = ERAS.find(e => Number(e.start.slice(0, 4)) === year && e.id !== "meiji");
  if (!next) return null;
  const prev = ERAS[ERAS.indexOf(next) + 1];
  return prev ? { prev, next } : null;
}
function fullAge(birthIso, refIso) {
  const [by, bm, bd] = birthIso.split("-").map(Number);
  const [ry, rm, rd] = refIso.split("-").map(Number);
  let age = ry - by;
  if (rm < bm || (rm === bm && rd < bd)) age -= 1;
  return age;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ERAS, eraForYear, eraForDate, westernFromEra, crossoverFor, fullAge, eraYearLabel };
}

if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const westernInput = $("western-year"), eraSelect = $("era-select"), eraYearInput = $("era-year");
  const resultText = $("result-text"), note = $("converter-note"), copyBtn = $("copy-btn");
  const birthInput = $("birth-date"), refInput = $("reference-date"), ageResult = $("age-result");
  let lang = "ja", updating = false;

  const t = () => I18N[lang];
  const localIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function formatMonthDay(iso) {
    const [, m, d] = iso.split("-").map(Number);
    if (lang === "ko") return `${m}월 ${d}일`;
    if (lang === "en") return new Date(Date.UTC(2000, m - 1, d))
      .toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
    return `${m}月${d}日`;
  }
  function formatToday(d) {
    const locale = { ja: "ja-JP", ko: "ko-KR", en: "en-US", zh: "zh-CN" }[lang];
    return d.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", weekday: "short" });
  }

  function showResult(western, era) {
    resultText.textContent = t().result(western, eraYearLabel(era, western, lang));
    const cross = crossoverFor(western);
    note.textContent = cross
      ? t().crossover(western, eraName(cross.prev, lang), formatMonthDay(cross.prev.end),
          eraName(cross.next, lang), formatMonthDay(cross.next.start))
      : "";
  }
  function clearResult(message) {
    resultText.textContent = "—";
    note.textContent = message || "";
  }

  function fromWestern() {
    if (updating) return;
    updating = true;
    const year = parseInt(westernInput.value, 10);
    if (!westernInput.value) { eraYearInput.value = ""; clearResult(""); }
    else if (!Number.isInteger(year) || year < 1868) { eraYearInput.value = ""; clearResult(t().tooEarly); }
    else {
      const era = eraForYear(year);
      eraSelect.value = era.id;
      eraYearInput.value = year - era.offset;
      showResult(year, era);
    }
    updating = false;
  }
  function fromEra() {
    if (updating) return;
    updating = true;
    const era = ERAS.find(e => e.id === eraSelect.value);
    const eraYear = parseInt(eraYearInput.value, 10);
    if (!eraYearInput.value) { westernInput.value = ""; clearResult(""); }
    else {
      const western = westernFromEra(era, eraYear);
      if (western === null) {
        westernInput.value = "";
        clearResult(era.max ? t().eraEnded(eraName(era, lang), era.max) : t().tooEarly);
      } else {
        westernInput.value = western;
        showResult(western, era);
      }
    }
    updating = false;
  }

  function calculateAge() {
    if (!birthInput.value || !refInput.value) { ageResult.textContent = ""; return; }
    if (birthInput.value > refInput.value) {
      ageResult.textContent = t().ageFuture;
      ageResult.classList.add("error");
      return;
    }
    ageResult.classList.remove("error");
    const era = eraForDate(birthInput.value);
    const birthYear = Number(birthInput.value.slice(0, 4));
    ageResult.textContent = t().ageResult(
      fullAge(birthInput.value, refInput.value),
      era ? eraYearLabel(era, birthYear, lang) : null);
  }

  function setLanguage(next) {
    if (!I18N[next]) return;
    lang = next;
    document.documentElement.lang = next === "zh" ? "zh-Hans" : next;
    document.title = t().title;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = t()[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll(".lang button").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.lang === next));
    const selected = eraSelect.value || "reiwa";
    eraSelect.innerHTML = ERAS.map(e =>
      `<option value="${e.id}">${eraName(e, lang)}</option>`).join("");
    eraSelect.value = selected;
    const now = new Date();
    const era = eraForDate(localIso(now));
    $("today-line").innerHTML = t().today(formatToday(now), eraYearLabel(era, now.getFullYear(), lang));
    copyBtn.textContent = t().copy;
    fromWestern();
    calculateAge();
    try { localStorage.setItem("wareki-lang", next); } catch (e) { /* private mode */ }
  }

  westernInput.addEventListener("input", fromWestern);
  eraSelect.addEventListener("change", fromEra);
  eraYearInput.addEventListener("input", fromEra);
  birthInput.addEventListener("change", calculateAge);
  refInput.addEventListener("change", calculateAge);
  document.querySelectorAll(".lang button").forEach(btn =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
  document.querySelectorAll("[data-year]").forEach(btn =>
    btn.addEventListener("click", () => { westernInput.value = btn.dataset.year; fromWestern(); }));
  $("today-btn").addEventListener("click", () => {
    westernInput.value = new Date().getFullYear();
    fromWestern();
    westernInput.focus();
  });
  copyBtn.addEventListener("click", async () => {
    const text = resultText.textContent;
    if (!text || text === "—") return;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = t().copied;
      setTimeout(() => { copyBtn.textContent = t().copy; }, 1600);
    } catch (e) { /* clipboard unavailable */ }
  });

  const now = new Date();
  westernInput.value = now.getFullYear();
  refInput.value = localIso(now);
  $("copyright-year").textContent = now.getFullYear();

  let saved = null;
  try { saved = localStorage.getItem("wareki-lang"); } catch (e) { /* ignore */ }
  const browser = (navigator.language || "ja").split("-")[0];
  setLanguage(saved || (I18N[browser] ? browser : "ja"));
}
