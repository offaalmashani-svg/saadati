// سعادتي: ويدجت شاشة القفل والشاشة الرئيسية لتطبيق Scriptable
// سمّي هذا السكربت Saadati بالضبط، لأن زر «حدّثي الويدجت» في التطبيق يفتحه بهذا الاسم.
const APP = "https://offaalmashani-svg.github.io/saadati/";
const PLAN = {6:"الصدر والذراعين الخلفية",0:"الأرجل والأرداف",1:"الظهر والأكتاف",2:"الكارديو والبطن",3:"راحة نشطة ومرونة",4:"الجسم كامل",5:"راحة"};
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "saadati.json");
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

// ٢) رسم الويدجت: الخطوة التالية فقط
const now = new Date(), today = ymd(now);
let s = null;
try { if (fm.fileExists(file)) { const v = JSON.parse(fm.readString(file)); if (v.d === today) s = v; } } catch (e) {}
const rest = PLAN[now.getDay()] === "راحة";
const nx = s ? s.nx : (rest ? "يوم راحة 🌙" : "الإحماء · ٥ دقائق");
const imp = s ? s.imp : "";
const me = s ? s.me : "";

const w = new ListWidget();
w.url = APP;
w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
const fam = config.widgetFamily || "accessoryRectangular";
const line = (t, f) => { const x = w.addText(t); x.font = f; x.lineLimit = 1; x.minimumScaleFactor = 0.75; return x; };
if (fam === "accessoryInline") {
  w.addText("🌸 " + nx);
} else if (fam === "accessoryCircular") {
  w.addAccessoryWidgetBackground = true;
  const t = w.addText(nx.includes("✓") ? "✓" : "🌸"); t.font = Font.boldSystemFont(18); t.centerAlignText();
} else if (fam.startsWith("accessory")) {
  line("💪 " + nx, Font.boldSystemFont(13));
  if (imp) line("✨ " + imp, Font.systemFont(12));
  if (me) line("🌷 " + me, Font.systemFont(12));
} else {
  w.backgroundColor = new Color("#fff8f9");
  const t0 = line("سعادتي", Font.boldSystemFont(15)); t0.textColor = new Color("#d9467f");
  w.addSpacer(4);
  if (s && s.st) { const t = line(s.st, Font.systemFont(11)); t.textColor = new Color("#8a8fa8"); }
  const t1 = line(nx, Font.boldSystemFont(14)); t1.textColor = new Color("#2c2f4a");
  w.addSpacer(6);
  if (imp) { const t = line("✨ " + imp, Font.systemFont(12)); t.textColor = new Color("#3f5b8f"); }
  if (me) { const t = line("🌷 " + me, Font.systemFont(12)); t.textColor = new Color("#3f5b8f"); }
  w.addSpacer();
}
if (config.runsInWidget) Script.setWidget(w); else await w.presentSmall();
Script.complete();
