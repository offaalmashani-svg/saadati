// سعادتي: ويدجت شاشة القفل والشاشة الرئيسية لتطبيق Scriptable
// سمّي هذا السكربت Saadati بالضبط، لأن زر «حدّثي الويدجت» في التطبيق يفتحه بهذا الاسم.
const APP = "https://offaalmashani-svg.github.io/saadati/";
const PLAN = {6:"الصدر والذراعين الخلفية",0:"الأرجل والأرداف",1:"الظهر والأكتاف",2:"الكارديو والبطن",3:"راحة نشطة ومرونة",4:"الجسم كامل",5:"راحة"};
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "saadati.json");
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const ymd = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");

// ١) فتحه من زر التطبيق: يحفظ تقدم اليوم على الجوال فقط
if (args.queryParameters && args.queryParameters.data) {
  try {
    fm.writeString(file, args.queryParameters.data);
    const a = new Alert();
    a.title = "تم تحديث الويدجت 🌸";
    a.message = "ارجعي إلى سعادتي. الويدجت يتحدث خلال لحظات.";
    a.addAction("تمام");
    await a.presentAlert();
  } catch (e) {}
  Script.complete();
  return;
}

// ٢) رسم الويدجت
const now = new Date(), today = ymd(now);
let s = null;
try { if (fm.fileExists(file)) { const v = JSON.parse(fm.readString(file)); if (v.d === today) s = v; } } catch (e) {}
const work = (s && s.w) || PLAN[now.getDay()];
const h = now.getHours();
const slot = h >= 5 && h < 11 ? "صباحي" : h >= 11 && h < 18 ? "بعد التمرين" : "مسائي";
let wLine, rLine;
if (s && s.tot) wLine = s.done ? "أنهيت تمرين اليوم ✓" : ar(s.n) + " من " + ar(s.tot) + " تمارين";
else wLine = (s && s.tot === 0) || PLAN[now.getDay()] === "راحة" ? "يوم راحة" : "لم تبدئي بعد";
const r = s && s.r ? s.r : {};
rLine = "روتين " + slot + (r[slot] ? " ✓" : "");

const w = new ListWidget();
w.url = APP;
w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
const fam = config.widgetFamily || "accessoryRectangular";
if (fam === "accessoryInline") {
  w.addText("🌸 " + work + " · " + (s && s.done ? "✓" : wLine));
} else if (fam === "accessoryCircular") {
  w.addAccessoryWidgetBackground = true;
  const t = w.addText(s && s.tot ? ar(s.n) + "/" + ar(s.tot) : "🌸");
  t.font = Font.boldSystemFont(14); t.centerAlignText();
} else if (fam.startsWith("accessory")) {
  const t1 = w.addText("🌸 " + work); t1.font = Font.boldSystemFont(13); t1.lineLimit = 1;
  const t2 = w.addText(wLine); t2.font = Font.systemFont(12);
  const t3 = w.addText(rLine); t3.font = Font.systemFont(12);
} else {
  w.backgroundColor = new Color("#fff8f9");
  const t0 = w.addText("سعادتي"); t0.font = Font.boldSystemFont(15); t0.textColor = new Color("#d9467f");
  w.addSpacer(6);
  const t1 = w.addText(work); t1.font = Font.boldSystemFont(14); t1.textColor = new Color("#2c2f4a"); t1.minimumScaleFactor = 0.7;
  const t2 = w.addText(wLine); t2.font = Font.systemFont(13); t2.textColor = new Color("#3f5b8f");
  w.addSpacer(4);
  const t3 = w.addText(rLine); t3.font = Font.systemFont(13); t3.textColor = new Color("#3f5b8f");
  w.addSpacer();
}
if (config.runsInWidget) Script.setWidget(w); else await w.presentSmall();
Script.complete();
