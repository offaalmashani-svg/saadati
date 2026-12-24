// سعادتي: ويدجت شاشة القفل والشاشة الرئيسية لتطبيق Scriptable
// سمّي هذا السكربت Saadati بالضبط، لأن زر «حدّثي الويدجت» في التطبيق يفتحه بهذا الاسم.
const APP = "https://offaalmashani-svg.github.io/saadati/";
const PLAN = {6:"الصدر والذراعين الخلفية",0:"الأرجل والأرداف",1:"الظهر والأكتاف",2:"الكارديو والبطن",3:"راحة نشطة ومرونة",4:"الجسم كامل",5:"راحة"};
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "saadati.json");
const ymd = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");

// ١) فتحه من زر التطبيق: يحفظ بيانات اليوم والأيام القادمة على الجوال فقط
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

// ٢) رسم الويدجت: مرتبط باليوم
const now = new Date(), today = ymd(now);
let v = null;
try { if (fm.fileExists(file)) v = JSON.parse(fm.readString(file)); } catch (e) {}
let nx, imp = "", tn = "", me = "", go = 1;
if (v && v.d === today) { nx = v.nx; imp = v.imp; tn = v.tn; me = v.me || ""; go = v.go; }
else {
  const f = v && v.days && v.days[today];
  const rest = f ? f.rest : PLAN[now.getDay()] === "راحة";
  nx = rest ? "يوم راحة 🌙" : "الإحماء ٥:٠٠"; go = rest ? 0 : 1;
  if (f) { imp = f.imp; tn = f.tn; }
}

const w = new ListWidget();
w.url = go ? APP + "?go=1" : APP;
w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
const fam = config.widgetFamily || "accessoryRectangular";
const line = (t, f) => { const x = w.addText(t); x.font = f; x.lineLimit = 1; x.minimumScaleFactor = 0.7; return x; };
const first = nx + (go ? "  ▶ ابدئي" : "");
if (fam === "accessoryInline") {
  w.addText("🌸 " + first);
} else if (fam === "accessoryCircular") {
  w.addAccessoryWidgetBackground = true;
  const t = w.addText(go ? "▶" : "✓"); t.font = Font.boldSystemFont(20); t.centerAlignText();
} else if (fam.startsWith("accessory")) {
  line(first, Font.boldSystemFont(13));
  if (imp) line(imp, Font.systemFont(12));
  if (tn) line("الليلة: " + tn, Font.systemFont(12));
} else {
  w.backgroundColor = new Color("#fff8f9");
  const t0 = line("سعادتي", Font.boldSystemFont(15)); t0.textColor = new Color("#d9467f");
  w.addSpacer(4);
  const t1 = line(first, Font.boldSystemFont(14)); t1.textColor = new Color("#2c2f4a");
  w.addSpacer(4);
  if (imp) { const t = line(imp, Font.systemFont(12)); t.textColor = new Color("#3f5b8f"); }
  if (tn) { const t = line("الليلة: " + tn, Font.systemFont(12)); t.textColor = new Color("#3f5b8f"); }
  if (me && fam !== "small") { const t = line("🌷 " + me, Font.systemFont(12)); t.textColor = new Color("#3f5b8f"); }
  w.addSpacer();
}
if (config.runsInWidget) Script.setWidget(w); else await w.presentSmall();
Script.complete();
