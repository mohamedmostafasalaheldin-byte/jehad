// ======================================================
//  محتوى اللعبة الأصلي — الداشبورد بيعدّل عليه من غير ما يلمس الملف ده
// ======================================================
window.FAN_STEPS = {
  rules: {type: "note", text: "قبل ما نبدأ ⚠️", sub: "اللعبة دي بتتلعب مرة واحدة بس، ومش هتفتح تاني… فركّزي في اختياراتك 🧐", btn: "يلا نبدأ 🎮", next: "name"},
  name: {type: "q", text: "قبل ما نبدأ اللعبة… اسمك إيه؟ 😄", input: {ph: "اكتبي اسمك هنا"}, isName: true, next: "hello"},
  hello: {type: "inter", text: "أهلاً يا {n} 👋", sub: "يلا نلعب لعبة صغيرة… كام سؤال، ووعد مش هطوّل 😄", next: "w1"},
  w1: {type: "q", text: "إيه أكتر حاجة بتحبيها في شغلك؟", input: {ph: "اكتبي هنا"}, next: "w2"},
  w2: {type: "q", text: "إيه أكتر حاجة بتحبيها في يوم الشغل؟", input: {ph: "اكتبي هنا"}, next: "w3"},
  w3: {type: "q", text: "مين أقرب حد ليكي في الشغل؟", opts: [{t: "هكتب اسمه ✍️", input: {ph: "اكتبي الاسم هنا"}}, {t: "أتمنى أكون أنا 🙈"}], next: "knew"},
  knew: {type: "inter", text: "كنت عارف إنو نو على فكرة 🤣🤣", next: "say1"},
  say1: {type: "inter", text: "كنت عايز أقول ااااااا…", next: "say2"},
  say2: {type: "q", text: "أقول اااا؟ 😅", opts: [{t: "لا إحنا بننام بدري 😴"}], next: "serious"},
  serious: {type: "note", text: "إن دي مش لعبة، وأنا مش بتاع لعب…", sub: "بس فيه أسئلة جاية مهمة", next: "piece"},
  piece: {type: "q", text: "إيه أكتر قطعة سوشي بتحبيها؟ 🍣", input: {ph: "اكتبي هنا"}, next: "common"},
  common: {type: "inter", text: "إيه ده، بينا حاجات مشتركة 😁", next: "travel"},
  travel: {type: "q", text: "إيه أكتر مكان عايزة تسافري ليه؟", input: {ph: "اكتبي المكان هنا"}, key: "travel", next: "metoo"},
  metoo: {type: "inter", echo: "travel", text: "إيه ده، وأنا كمان ☺️", next: "ahem"},
  ahem: {type: "inter", text: "احم احم…", next: "final"},
  final: {type: "q", text: "مش حابة تديني المروحة بقى؟ ولا تديني رقم بابا أطلبها منه 🙈", sub: "(وعلى فكرة دي مش لعبة 😉)", opts: [
    {t: "المجهود تحفة.. خد رقم بابا اطلبها منه 📞", input: {ph: "اكتبي رقم بابا هنا", type: "tel"}, go: "ringYes", full: true},
    {t: "خضّتني يا حمزة، فيه إيه؟ 😳", go: "scared"},
    {t: "اديني فرصة أفكر (مش كتير)", go: "end"},
    {t: "لا مش حابة، وإحنا صحاب 🤍", go: "ringNo"}]},
  ringYes: {type: "ring", mode: "open", text: "", btn: "كمّل", next: "end"},
  ringNo: {type: "ring", mode: "closed", text: "العلبة دي هتفضل موجودة", btn: "كمّل", next: "bye"},
  scared: {type: "inter", text: "ولا حاجة… بس بجد المرة دي 🙈", next: "final2"},
  bye: {type: "big", text: "في النهاية، أيًا كان ردك وأيًا كان اختيارك…", sub: "هتفضلي نفس معزتك عندي، وهنفضل أصدقاء، ونطلب سوشي 🤗", area: "لو حابة تكتبي حاجة، اكتبيها هنا", btn: "تمام", next: "end"},
  think: {type: "big", text: "خدي وقتك براحتك، مفيش أي استعجال 🤍", area: "لو حابة تقوليلي حاجة، اكتبيها هنا", btn: "تمام", next: "end"},
  end: {type: "big", text: "شكرًا يا {n} 🤍", next: "quote"},
  played: {type: "page", text: "اللعبة دي اتلعبت خلاص 🤍", sub: "ومعزتك عندي زي ما هي"},
  quote: {type: "quote", text: "أنا مقتنع بحاجة، فمحتاج أقولها… يمكن أنا مش عادي، فعشان كده قولتلها بالطريقة دي", quote: "When you feel a spark for someone, trying is never a loss. The real loss is choosing not to try.", next: "credit"},
  credit: {type: "credit", text: "Created for", sub: "{n}", btn: "إغلاق"},
};

// أسماء الكروت في الداشبورد
window.FAN_NAMES = {
  rules: "كارت البداية", name: "سؤال الاسم", hello: "كارت الترحيب",
  w1: "سؤال الشغل ١", w2: "سؤال الشغل ٢", w3: "سؤال أقرب حد",
  knew: "كارت كنت عارف", say1: "كارت كنت عايز أقول", say2: "سؤال أقول اااا",
  serious: "كارت دي مش لعبة", piece: "سؤال السوشي", common: "كارت حاجات مشتركة",
  travel: "سؤال السفر", metoo: "كارت وأنا كمان", ahem: "كارت احم احم",
  final: "السؤال الأخير", scared: "كارت خضّتني", bye: "رسالة النهاية (بتظهر لو قالت لا بس)",
  end: "كارت الشكر", quote: "كارت الجملة الإنجليزي", credit: "آخر شاشة (Created for)", played: "صفحة اتلعبت خلاص",
  ringYes: "علبة الخاتم (لو قالت المجهود تحفة)", ringNo: "علبة الخاتم (لو قالت لا)"
};

// ترتيب الكروت الأصلي (الجزء اللي ينفع يتعدل ترتيبه ويتمسح ويتضاف فيه)
window.FAN_FLOW = ["rules", "name", "hello", "w1", "w2", "w3", "knew", "say1", "say2", "serious", "piece", "common", "travel", "metoo", "ahem"];

// الجزء الأخير الثابت
window.FAN_TAIL = ["final", "scared", "ringYes", "ringNo", "bye", "end", "quote", "credit", "played"];

window.FAN_THEME = {
  name: "جهاد",
  title: "THE SPARK", tagline: "Where our forever begins.",
  fontHead: "El Messiri", fontBody: "Tajawal", fontQuote: "Cormorant Garamond",
  accent: "#2aa3dc", card1: "#2c9fd5", card2: "#136597", card3: "#0a3552",
  bgTop: "#0d2636", bg: "#050607"
};
