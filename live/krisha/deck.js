// השקפים של המצגת החיה "המחלה המלכותית: קרישת הדם"
// כל שקף: title, html, steps (מספר לחיצות בתוך השקף), q (שאלה חיה).
// אלמנט עם data-s="k" מופיע בלחיצה ה-k בתוך השקף.

// סיפור לכל אחד מתשעת הצאצאים (מקורות: ויקיפדיה האנגלית לכל דמות, Unofficial Royalty)
const STORIES = [
  { img: "leopold", name: "לאופולד, דוכס אולבני", yrs: "1853–1884", rel: "הבן הצעיר של ויקטוריה", age: "30",
    story: ["ילד ״שביר״ שבילה שבועות במיטה אחרי כל מכה קטנה", "בגלל המחלה לא יכול היה להיות חייל. רצה להיות מושל בקנדה, אבל אמו סירבה", "נשלח לקאן שבצרפת להחלים. החליק במדרגות הווילה ונחבל בברך ובראש"],
    death: "מת למחרת מדימום במוח", twist: "👶 הבן שלו נולד ארבעה חודשים אחרי מותו", scene: ["🪜", "💥", "🤕"], tag: "החלקה במדרגות" },
  { img: "frittie", name: "פרידריך (״פריטי״) מהסן", yrs: "1870–1873", rel: "נכד, הבן של אליס", age: "2½",
    story: ["שיחק עם אחיו ארנסט בחדר השינה של אמו בארמון", "אמא יצאה לרגע להרחיק את ארנסט מהחלון", "פריטי טיפס על כיסא ליד חלון פתוח, הכיסא התהפך, והוא נפל כ-6 מטרים"],
    death: "שרד את הנפילה, ומת כעבור שעות מדימום במוח", twist: "🩺 ייתכן שילד בלי המחלה היה שורד", scene: ["🪟", "🪑", "⬇️"], tag: "נפילה מחלון" },
  { img: "heinrich", name: "היינריך מפרוסיה", yrs: "1900–1904", rel: "נין, הבן של אירנה", age: "4",
    story: ["אחיין של הקיסר הגרמני וילהלם השני", "אמו יצאה לרגע מהחדר. הוא טיפס על כיסא ואז על שולחן", "נפל עם הראש לרצפה ואיבד את ההכרה"],
    death: "מת למחרת מדימום במוח", twist: "👦 גם האח הגדול שלו, ולדמר, היה חולה", scene: ["🪑", "🧸", "💫"], tag: "נפילה משולחן" },
  { img: "waldemar", name: "ולדמר מפרוסיה", yrs: "1889–1945", rel: "נין, הבן של אירנה", age: "56",
    story: ["חי עם המחלה עד גיל 56, וקיבל עירויי דם", "באביב 1945 ברח עם אשתו מפני הצבא הסובייטי המתקדם", "הגיע למרפאה בבוואריה. הצבא האמריקאי הפנה את כל הציוד הרפואי לניצולי מחנות הריכוז"],
    death: "בלי עירוי דם, מת ב-2 במאי 1945", twist: "🗓️ ימים ספורים לפני סוף המלחמה באירופה", scene: ["🚂", "💉", "❌"], tag: "אין עירוי דם" },
  { img: "alexei", name: "אלכסיי, יורש העצר של רוסיה", yrs: "1904–1918", rel: "נין, הבן של אלכסנדרה", age: "13",
    story: ["1912: נחבל בסירה, ואחרי נסיעה בכרכרה הדימום בירך חזר. כמעט מת", "כבר פרסמו הודעה על מותו הקרוב. ואז הגיע מברק מרספוטין: ״הקטן לא ימות״", "הוא החלים, והשפעת רספוטין על המשפחה המלכותית גדלה"],
    death: "לא מת מדימום: הוצא להורג עם כל משפחתו ב-1918", twist: "🧬 ב-2009 בדקו את ה-DNA בעצמות שלו וגילו בדיוק איזו מחלה הייתה לו 🤫", scene: ["👑", "🛶", "✉️"], tag: "המשבר של 1912" },
  { img: "leopold-b", name: "לאופולד מאונטבאטן", yrs: "1889–1922", rel: "נכד, הבן של ביאטריס", age: "32",
    story: ["אמו, ביאטריס, הייתה המזכירה של המלכה ויקטוריה וגרה איתה", "ב-1922 עבר ניתוח בירך בארמון קנזינגטון", "בהתחלה נראה שהוא מחלים, ואז מצבו הידרדר"],
    death: "מת יום אחרי הניתוח", twist: "🔪 כל ניתוח היה סכנת חיים", scene: ["🏥", "🔪", "🩸"], tag: "ניתוח בירך" },
  { img: "rupert", name: "רופרט מטק", yrs: "1907–1928", rel: "נין, הבן של אליס מאולבני", age: "20",
    story: ["הנכד של לאופולד, דוכס אולבני", "נהג עם שני חברים בדרך מפריז לליון, וניסה לעקוף רכב", "המכונית פגעה בעץ והתהפכה. סדק קל בגולגולת"],
    death: "לא התעורר, ומת כעבור שבועיים מדימום במוח", twist: "👨‍👦 בדיוק כמו הסבא שלו", scene: ["🚗", "🌳", "💥"], tag: "תאונה בצרפת" },
  { img: "alfonso", name: "אלפונסו, נסיך אסטוריאס", yrs: "1907–1938", rel: "נין, הבן של ויקטוריה אז׳ני", age: "31",
    story: ["יורש העצר של ספרד, ויתר על הכתר כדי להתחתן עם אישה קובנית שלא הייתה ממשפחת אצולה", "התגרש, התחתן שוב, התגרש שוב", "בלילה במיאמי, אמנית הבידור שנהגה סטתה מפני משאית, והמכונית פגעה בתא טלפון"],
    death: "פציעות קלות, אבל מת מדימום פנימי", twist: "🌴 נסיך אירופאי שמת במיאמי", scene: ["🌴", "🚗", "☎️"], tag: "תאונה במיאמי" },
  { img: "gonzalo", name: "גונסלו מספרד", yrs: "1914–1934", rel: "נין, הבן של ויקטוריה אז׳ני", age: "19",
    story: ["הבן הצעיר של מלך ספרד, אח של אלפונסו", "בחופשה באוסטריה, אחותו ביאטריס נהגה. היא סטתה מפני רוכב אופניים, והמכונית פגעה בקיר", "שניהם נראו בסדר וחזרו לווילה"],
    death: "כעבור שעות התחיל דימום בבטן. מת כעבור יומיים", twist: "🚲 ארבע שנים לפני אחיו", scene: ["🚲", "🚗", "🧱"], tag: "תאונה באוסטריה" },
];
const personSlide = (p, i) => ({
  title: p.name, steps: 3, cls: "person", html: `
  <div class="ps">
    <div class="ps-photo"><div class="frame"><img src="img/${p.img}.jpg" alt="${p.name}"></div><span class="ps-num">${i + 1} / 9</span></div>
    <div class="ps-body">
      <h2>${p.name}</h2>
      <p class="ps-meta">${p.yrs} · ${p.rel} · <b>גיל ${p.age}</b></p>
      <ul class="ps-story">${p.story.map((x, k) => `<li data-s="${k === 0 ? 0 : 1}">${x}</li>`).join("")}</ul>
      <div class="ps-death" data-s="2">⚰️ ${p.death}</div>
      <div class="ps-twist" data-s="3">${p.twist}</div>
    </div>
    <div class="scene" data-s="1"><span class="s1">${p.scene[0]}</span><span class="s2">${p.scene[1]}</span><span class="s3">${p.scene[2]}</span><em>${p.tag}</em></div>
  </div>` });

const T = (img, name, cls = "", s = 0, sp = "") => `<div class="tn ${cls}" data-s="${s}"><img src="img/${img}.jpg" alt=""><span>${name}</span>${sp ? `<em class="sp">💍 ${sp}</em>` : ""}</div>`;

const dom = [
  ["💥", "פציעה", "דופן כלי הדם נקרעת"],
  ["III", "גורם רקמה", "נחשף מהרקמה הפגועה"],
  ["VII", "פקטור VII", "מופעל", "", "ca k"],
  ["IX", "פקטור IX", "+ VIII", "ix", "ca k"],
  ["X", "פקטור X", "+ V", "", "ca k"],
  ["II", "פרותרומבין ← תרומבין", "תרומבין הוא אנזים", "", "ca k"],
  ["I", "פיברינוגן ← פיברין", "סיבים שאינם מסיסים", "core"],
  ["XIII", "רשת יציבה", "הסיבים נקשרים זה לזה", "", "ca"],
  ["🩸", "קריש!", "הדימום נעצר"],
].map(([n, t, s, c = "", h = ""], i) => `<div class="dm ${c}" data-i="${i}"><div class="hlp">${h.includes("ca") ? '<em class="bca">Ca²⁺</em>' : ""}${h.includes("k") ? '<em class="bk">K</em>' : ""}</div><div class="tile"><b>${n}</b><span>${t}</span></div><small>${s}</small></div>`).join("");

export const SLIDES = [
  { title: "פתיחה", kind: "lobby", html: `
    <div class="cover">
      <div class="cv-txt">
        <span class="kicker">ביולוגיה · כיתה י · רקמת הדם</span>
        <h1>המחלה<br><em>המלכותית</em></h1>
        <p class="sub">👑 + 🩸 = ? &nbsp;סיפור על מלכה, דם, ואבני דומינו</p>
      </div>
      <div class="cv-join card">
        <p>📱 פותחים בטלפון ומקלידים את הקוד</p>
        <div id="gcode" class="code">····</div>
        <div id="qr"></div>
        <div id="jurl" class="url"></div>
        <div class="joined"><span id="pcount">0</span> התחברו <div id="plist" class="players"></div></div>
      </div>
    </div>` },

  { title: "מה נלמד היום", html: `
    <h2>🎯 מה נלמד היום <small>מתוך תוכנית הלימודים</small></h2>
    <div class="topics">
      <div class="tp"><i>🩸</i><b>רקמת הדם</b><span>טסיות (לוחיות) הדם ותפקודן</span></div>
      <div class="tp"><i>🧱</i><b>קרישת הדם</b><span>פיברינוגן ← פיברין, ויצירת קריש</span></div>
      <div class="tp"><i>⚖️</i><b>הומאוסטזיס</b><span>קרישה כתגובה לפציעה, ולכן נפח הדם נשמר</span></div>
      <div class="tp"><i>🏥</i><b>מחלות קרישה</b><span>מה קורה כשהקרישה לא עובדת, וקרישת יתר</span></div>
    </div>
    <p class="note">⭐ לבגרות: הפיכת פיברינוגן לפיברין, בלי שלבי הביניים. כל שאר הפקטורים הם להעשרה.</p>` },

  { title: "מי בתמונה?", q: "who" },

  { title: "המלכה ויקטוריה", steps: 2, html: `
    <div class="split">
      <img class="photo tall" src="img/victoria.jpg" alt="המלכה ויקטוריה">
      <div>
        <h2>👑 המלכה ויקטוריה</h2>
        <ul class="big">
          <li>מלכת בריטניה 63 שנה (1837–1901)</li>
          <li data-s="1">9 ילדים ו-42 נכדים, שהתחתנו עם בתי מלוכה בכל אירופה</li>
          <li data-s="1">קראו לה ״הסבתא של אירופה״ 🇬🇧 🇩🇪 🇷🇺 🇪🇸</li>
          <li data-s="2" class="hl">ואיתה עברה במשפחות המלוכה גם ״המחלה המלכותית״…</li>
        </ul>
      </div>
    </div>` },

  { title: "המשפחה", html: `
    <h2>👨‍👩‍👧‍👦 ויקטוריה, אלברט ותשעת ילדיהם</h2>
    <img class="photo wide" src="img/family.jpg" alt="צילום משפחתי של ויקטוריה, אלברט וילדיהם">
    <p class="note">שימו לב ללאופולד, הילד הקטן בשורה התחתונה. עוד נחזור אליו.</p>` },

  { title: "מה משותף?", q: "common", html: `
    <div class="thumbs">
      ${T("leopold", "30")}${T("frittie", "2.5")}${T("leopold-b", "32")}${T("heinrich", "4")}${T("waldemar", "56")}${T("alexei", "13")}${T("rupert", "20")}${T("alfonso", "31")}${T("gonzalo", "19")}
    </div>` },

  ...STORIES.map(personSlide),

  { title: "מה גרם למוות?", q: "cause" },

  { title: "המחלה המלכותית", steps: 2, html: `
    <div class="split">
      <div>
        <h2>🩸 המחלה המלכותית 🤫</h2>
        <ul class="big">
          <li>מחלה שבה <b>הדם נקרש לאט מאוד</b></li>
          <li data-s="1">פציעה קלה, נפילה או ניתוח גורמים לדימום שנמשך זמן רב</li>
          <li data-s="1">דימומים פנימיים, בעיקר במפרקים, בשרירים ובמוח</li>
          <li data-s="2" class="hl">השאלה הגדולה: מה ״מתקלקל״ בדם?</li>
          <li data-s="2">🤫 ואיך קוראים למחלה? זה סוד. נגלה אותו בסוף</li>
        </ul>
      </div>
      <img class="photo" src="img/rbc-clot.jpg" alt="תאי דם אדומים">
    </div>` },

  { title: "השושלת", steps: 4, cls: "tree-s", html: `
    <h2>🌳 השושלת <small>מי חלה ומי העבירה</small></h2>
    <div class="tree">
      <div class="gen">${T("victoria-s", "ויקטוריה", "car", 1, "אלברט 🇩🇪")}</div>
      <div class="gen g3">
        <div class="br">${T("alice", "אליס", "car", 2, "לודוויג מהסן 🇩🇪")}</div>
        <div class="br">${T("leopold", "לאופולד", "sick", 2, "הלנה מוולדק 🇩🇪")}</div>
        <div class="br">${T("beatrice", "ביאטריס", "car", 2, "הנרי מבטנברג 🇩🇪")}</div>
      </div>
      <div class="gen g3">
        <div class="br">${T("irene", "אירנה", "car", 3, "היינריך מפרוסיה 🇩🇪")}${T("frittie", "פריטי", "sick", 3)}${T("alix", "אלכסנדרה", "car", 3, "הצאר ניקולאי ה-2 🇷🇺")}</div>
        <div class="br">${T("alice-albany", "אליס", "car", 3, "אלכסנדר מטק 🇬🇧")}</div>
        <div class="br">${T("ena", "ויקטוריה אז׳ני", "car", 3, "אלפונסו ה-13, מלך ספרד 🇪🇸")}${T("leopold-b", "לאופולד", "sick", 3)}</div>
      </div>
      <div class="gen g3">
        <div class="br">${T("waldemar", "ולדמר", "sick", 4)}${T("heinrich", "היינריך", "sick", 4)}${T("alexei", "אלכסיי 🇷🇺", "sick", 4)}</div>
        <div class="br">${T("rupert", "רופרט", "sick", 4)}</div>
        <div class="br">${T("alfonso", "אלפונסו 🇪🇸", "sick", 4)}${T("gonzalo", "גונסלו 🇪🇸", "sick", 4)}</div>
      </div>
    </div>
    <p class="legend"><span class="lg sick"></span> חלה במחלה המלכותית &nbsp; <span class="lg car"></span> נשאית: לא חלתה, ולה נולד בן חולה &nbsp; <span class="mut">מוצגים רק הענפים שבהם הופיעה המחלה</span></p>` },

  { title: "מה רואים בשושלת?", q: "tree" },

  { title: "איך המחלה התפשטה?", steps: 4, html: `
    <h2>💍 איך ״המחלה המלכותית״ הגיעה לכל אירופה?</h2>
    <div class="spread">
      <div class="st" data-s="0"><i>🇬🇧</i><b>בריטניה</b><span>ויקטוריה, ״הסבתא של אירופה״</span></div>
      <em data-s="1">⟵ 💍 אליס, ואחר כך הבת אירנה</em>
      <div class="st" data-s="1"><i>🇩🇪</i><b>הסן ופרוסיה</b><span>פריטי, ולדמר, היינריך</span></div>
      <em data-s="2">⟵ 💍 אלכסנדרה והצאר</em>
      <div class="st" data-s="2"><i>🇷🇺</i><b>רוסיה</b><span>אלכסיי, יורש העצר</span></div>
      <em data-s="3">⟵ 💍 ויקטוריה אז׳ני ומלך ספרד</em>
      <div class="st" data-s="3"><i>🇪🇸</i><b>ספרד</b><span>אלפונסו וגונסלו</span></div>
    </div>
    <div class="two" data-s="4" style="margin-top:20px">
      <div class="box sm"><i>👩</i><b>הבנות: נשאיות</b><p>הבנות לא חלו, אבל העבירו את המחלה לבנים שלהן. כל חתונה של בת נשאית עם נסיך זר העבירה את המחלה לבית מלוכה חדש.</p></div>
      <div class="box sm"><i>🧔</i><b>הבנים: חולים</b><p>הבנים חלו. לאופולד החולה העביר את המחלה לבתו אליס, והיא העבירה אותה לבנה רופרט.</p></div>
    </div>
    <p class="mut" style="font-size:20px" data-s="4">🎬 על הצאר ניקולאי השני, אלכסנדרה ובנם אלכסיי יש סרט: ״ניקולאי ואלכסנדרה״ (1971). למה זה קורה דווקא כך? נלמד בפרק התורשה.</p>` },

  { title: "מה חסר בדם שלהם?", html: `
    <div class="center">
      <h1 class="huge">מה חסר בדם שלהם? 🤔</h1>
      <p class="sub">כדי לענות, צריך להבין איך דם נקרש</p>
    </div>` },

  { title: "🎬 היה היה... החיים", html: `
    <h2>🎬 היה היה... החיים: טסיות הדם <small>פרק 6</small></h2>
    <div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/pRqQSrJKNlk?rel=0&start=0" title="🎬 היה היה... החיים" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
    <p class="vnote">שימו לב: מה עושות הטסיות כשכלי הדם נקרע? ומה נוצר בסוף?</p>` },
  { title: "קרישה והומאוסטזיס", html: `
    <div class="split">
      <img class="photo" src="img/homeo.jpg" alt="גרף: ערכים שמשתנים סביב ערך מיטבי, עם תיקון של כל סטייה">
      <div>
        <h2>⚖️ הומאוסטזיס: שמירה על סביבה פנימית יציבה</h2>
        <ul class="big">
          <li>כל סטייה מהטווח המיטבי מתוקנת</li>
          <li>פציעה = סטייה: הדם יוצא מכלי הדם</li>
          <li class="hl">שאלה לטלפון 📱</li>
        </ul>
      </div>
    </div>` },

  { title: "למה הומאוסטטי?", q: "homeo" },

  { title: "מהיר אבל מבוקר", steps: 1, html: `
    <h2>⏱️ תהליך שחייב להיות מבוקר</h2>
    <div class="two">
      <div class="box"><i>⚡</i><b>מצד אחד</b><p>אחרי פציעה: קרישה איטית = איבוד דם רב</p></div>
      <div class="box"><i>🛑</i><b>מצד שני</b><p>בכלי דם שלם אסור שייווצר קריש</p></div>
    </div>
    <p class="answer" data-s="1">🔑 הפתרון: החומרים שמשתתפים בקרישה נמצאים בפלסמה כל הזמן, <b>במצב לא פעיל</b>. רק פציעה מפעילה אותם.</p>` },

  { title: "מי משתתף?", html: `
    <h2>🧪 מי משתתף בקרישה?</h2>
    <div class="cards4">
      <div class="c4"><img src="img/platelets.jpg" alt="טסיות דם"><b>טסיות (לוחיות) דם</b><span>שברי תאים קטנים, בלי גרעין, שנוצרים במח העצם</span></div>
      <div class="c4"><img src="img/factors.jpg" alt="פקטורי קרישה"><b>פקטורי קרישה</b><span>חלבונים בפלסמה, רובם אנזימים לא פעילים</span></div>
      <div class="c4 txt"><i>Ca²⁺</i><b>יוני סידן</b><span>נדרשים ברוב השלבים (פקטור IV)</span></div>
      <div class="c4 txt"><i>K</i><b>ויטמין K</b><span>נדרש בכבד לייצור פקטורים II, VII, IX, X</span></div>
    </div>` },

  { title: "שלב 1: פקק טסיות", steps: 2, html: `
    <div class="split">
      <img class="photo" src="img/plug-steps.jpg" alt="איור: טסיות נצמדות לקרע בדופן כלי הדם, ואחר כך קריש עם פיברין">
      <div>
        <h2>🧱 שלב 1: פקק טסיות</h2>
        <ol class="big">
          <li>הטסיות נתקלות בקרע בדופן כלי הדם, עוברות שינוי ונצמדות אליו ← <b>פקק ראשוני</b></li>
          <li data-s="1">מהטסיות ומהרקמה הפגועה משתחררים חומרים שמפעילים <b>שרשרת של תהליכים</b></li>
          <li data-s="2">בסוף השרשרת: החלבון המסיס <b>פיברינוגן</b> הופך לחלבון שאינו מסיס, <b>פיברין</b></li>
        </ol>
      </div>
    </div>` },

  { title: "🁢 אפקט הדומינו", kind: "domino", html: `
    <h2>🁢 אפקט הדומינו: שרשרת הקרישה <small>כל אבן מפעילה את הבאה</small></h2>
    <p class="dleg"><b class="bca">Ca²⁺</b> יוני סידן נדרשים בשלב &nbsp;·&nbsp; <b class="bk">K</b> הפקטור נוצר בכבד בעזרת ויטמין K</p>
    <div class="dstage" id="dstage">${dom}</div>
    <div class="dcap" id="dcap">לחצו ▶ ותראו מה קורה כשדופן כלי הדם נפצעת</div>
    <div class="dbtns">
      <button class="btn red" data-d="run">▶ הפעלה</button>
      <button class="btn alt" data-d="reset">↺ מחדש</button>
      <button class="btn alt" data-d="noIX">🚫 בלי פקטור IX</button>
      <button class="btn alt" data-d="noVIII">🚫 בלי פקטור VIII</button>
      <button class="btn alt" data-d="noCa">🚫 בלי יוני סידן</button>
      <button class="btn alt" data-d="noK">🚫 בלי ויטמין K</button>
      <button class="btn alt" data-d="all">📋 כל הפקטורים</button>
    </div>
    <div class="facts hide" id="dfacts">
      <b>כל הפקטורים (I–XIII)</b>
      <span>I פיברינוגן</span><span>II פרותרומבין</span><span>III גורם רקמה</span><span>IV יוני סידן</span><span>V</span><span>VII</span><span>VIII</span><span>IX</span><span>X</span><span>XI</span><span>XII</span><span>XIII</span>
      <em>אין פקטור VI (השם בוטל). פקטורים XII ו-XI יכולים גם הם להפעיל את IX. תרומבין מפעיל גם פקטורים קודמים בשרשרת, ולכן השרשרת מתגברת.</em>
    </div>` },

  { title: "כל השלבים והפקטורים", steps: 4, html: `
    <h2>🗺️ המפה המלאה: כל השלבים והפקטורים <small>🎓 להעשרה</small></h2>
    <div class="casc">
      <div class="paths">
        <div class="path"><b>🩸 מגע עם הדופן הפגועה</b><div class="ch"><span class="f">XII</span><i>←</i><span class="f">XI</span><i>←</i><span class="f">IX <em class="bk">K</em></span><small>+ VIII, <b class="bca">Ca²⁺</b></small></div></div>
        <div class="path"><b>💥 גורם רקמה מהרקמה הפגועה</b><div class="ch"><span class="f">III</span><i>+</i><span class="f">VII <em class="bk">K</em></span><small>+ <b class="bca">Ca²⁺</b></small></div></div>
      </div>
      <div class="down">⬇ שני המסלולים מפעילים את ⬇</div>
      <div class="ch mid" data-s="1"><span class="f big">X <em class="bk">K</em></span><small>+ V, <b class="bca">Ca²⁺</b>, על פני הטסיות</small><i>⟵</i><span class="f">II פרותרומבין <em class="bk">K</em></span><i>⟵</i><span class="f hot">תרומבין ⭐</span></div>
      <div class="ch mid" data-s="2"><span class="f">I פיברינוגן (מסיס)</span><i>⟵ תרומבין ⟵</i><span class="f hot">פיברין (סיבים)</span><i>⟵ XIII + <b class="bca">Ca²⁺</b> ⟵</i><span class="f deep">🕸️ רשת יציבה: קריש</span></div>
      <p class="loop" data-s="3">🔁 תרומבין מפעיל גם את V, VIII, XI ו-XIII ואת הטסיות, ולכן נוצר עוד ועוד תרומבין</p>
      <p class="mut" style="font-size:19px;margin:0">אין פקטור VI (השם בוטל) · פקטור IV = יוני סידן · <b class="bk">K</b> = נוצר בכבד בעזרת ויטמין K</p>
    </div>` },

  { title: "🔬 סימולציה: שלב אחרי שלב", html: `
    <h2>🔬 סימולציה: מהפציעה ועד הקריש <small>11 שלבים, עם זום לכל שלב</small></h2>
    <div class="card" style="display:flex;flex-direction:column;gap:18px;align-items:flex-start">
      <p>נעבור שלב אחרי שלב ונראה <b>איפה</b> כל דבר קורה:</p>
      <p>🟡 <b>בפלזמה</b> &nbsp;·&nbsp; 🧱 <b>בדופן כלי הדם</b> &nbsp;·&nbsp; 🟣 <b>על הטסיות</b></p>
      <a class="btn red" style="font-size:34px;padding:18px 40px;text-decoration:none" href="../../lesson-11/krisha-sim.html" target="_blank" rel="noopener">פתיחת הסימולציה ←</a>
    </div>` },

  { title: "בקרה ברמת החלבון", steps: 4, html: `
    <h2>🧠 עיקרון חשוב: בקרה ברמת החלבון <small>נחזור אליו בהמשך השנה</small></h2>
    <div class="zym">
      <div class="zrow"><span class="pz off">פקטור לא פעיל<small>מבנה מרחבי ״סגור״</small></span><i>🔑 האנזים הפעיל הקודם חותך קשר אחד בפקטור ⟵ <b>המבנה המרחבי משתנה</b> ⟵</i><span class="pz on">פקטור פעיל<small>נוצר אתר פעיל: אנזים</small></span><i data-s="1">⟵ הוא משנה את הפקטור הבא ⟵</i><span class="pz off" data-s="1">הפקטור הבא<small>לא פעיל</small></span></div>
      <p class="answer" data-s="2">🔑 רוב פקטורי הקרישה הם <b>אנזימים</b> שנמצאים בדם <b>במצב לא פעיל</b>. האנזים הפעיל הקודם בשרשרת חותך קשר מסוים בפקטור הבא, ובעקבות זאת <b>משתנה המבנה המרחבי</b> שלו ונוצר אתר פעיל. החלבון כבר קיים, ומשתנה רק <b>הפעילות</b> שלו: זו <b>בקרה ברמת החלבון</b>.</p>
      <div class="cards3">
        <div class="box sm" data-s="3"><i>🧬</i><b>ייצור חלבון חדש</b><p>דנ״א ← רנ״א ← חלבון: שעתוק ותרגום. לוקח זמן רב יחסית</p></div>
        <div class="box sm" data-s="3"><i>⚡</i><b>הפעלת חלבון קיים</b><p>שינוי מבנה של חלבון שכבר נמצא בדם: תוך שניות</p></div>
        <div class="box sm warn" data-s="4"><i>⚠️</i><b>זו לא דנטורציה!</b><p>בדנטורציה (חום, חומציות) המבנה המרחבי נהרס והחלבון מאבד את פעילותו. כאן השינוי במבנה מבוקר, והחלבון דווקא <b>הופך לפעיל</b></p></div>
      </div>
    </div>` },
  { title: "למה לא לייצר רק אחרי פציעה?", q: "zymo" },

  { title: "סידן וויטמין K", steps: 2, html: `
    <h2>🔑 שני חומרים שבלעדיהם הדומינו לא נופל</h2>
    <div class="two">
      <div class="box ca" data-s="0"><i><b class="bca" style="font-size:44px;padding:6px 18px">Ca²⁺</b></i><b>יוני סידן</b>
        <p>נדרשים בכמה משלבי השרשרת, למשל בהפיכת <b>פרותרומבין לתרומבין</b>. יוני הסידן קושרים את הפקטורים אל פני הטסיות.</p>
        <p class="ex" data-s="1">🩸 <b>בבנק הדם</b> מוסיפים לשקית הדם חומר (ציטרט) שקושר את יוני הסידן, ולכן הדם בשקית לא נקרש.</p></div>
      <div class="box k" data-s="0"><i><b class="bk" style="font-size:44px;padding:6px 18px">K</b></i><b>ויטמין K</b>
        <p>ויטמין K נדרש בכבד לייצור פקטורים <b>II, VII, IX, X</b> תקינים. בלי ויטמין K נוצרים פקטורים שאינם תקינים, ולכן הדם לא נקרש כראוי.</p>
        <p class="ex" data-s="2">👶 <b>כל תינוק</b> מקבל זריקת ויטמין K אחרי הלידה, כי לתינוקות יש מעט ממנו. 🥬 מקורות: ירקות עלים ירוקים וחיידקי המעי.</p></div>
    </div>` },
  { title: "שקית הדם", q: "citrate" },

  { title: "🎥 כמה זה מורכב?", html: `
    <h2>🎥 ועכשיו בגרסה המלאה: כמה זה מורכב! <small>Thrombosis Adviser, באנגלית</small></h2>
    <div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/cy3a__OOa2M?rel=0&start=0" title="🎥 כמה זה מורכב?" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
    <p class="vnote">לא צריך לזכור את כל זה 😅 רק לראות כמה שלבים יש. מה שחשוב לבגרות, בשקף הבא ⬅️</p>` },
  { title: "רגע WOW: הגברה", steps: 6, html: `
    <h2>🤯 רגע WOW: למה השרשרת דווקא <span style="color:var(--red)">מהירה</span>?</h2>
    <div class="amp2">
      <div class="hd"><span>🪖 גיוס מילואים בשרשרת טלפונים</span><span></span><span>🩸 שרשרת הקרישה</span></div>
      <div class="row" data-s="0"><span>🎖️ מפקד אחד מקבל את הצו</span><b>1</b><span>פקטור פעיל אחד, ליד הפצע</span></div>
      <div class="row" data-s="1"><span>📞 הוא מתקשר ל-10 מפקדי פלוגות</span><b>10</b><span>הוא מפעיל 10 מולקולות של הפקטור הבא</span></div>
      <div class="row" data-s="2"><span>📞📞 כל אחד מהם מתקשר ל-10 מפקדי מחלקות</span><b>100</b><span>כל אחת מהן מפעילה 10 נוספות</span></div>
      <div class="row" data-s="3"><span>🪖🪖🪖 וכל אחד מהם ל-10 חיילים</span><b>1,000</b><span>1,000 מולקולות תרומבין</span></div>
      <div class="row fin" data-s="4"><span>🚌 כל הגדוד בדרך, תוך שעות</span><b>מיליונים</b><span>🕸️ סיבי פיברין: קריש תוך דקות</span></div>
    </div>
    <div class="two" style="margin-top:14px">
      <div class="box sm" data-s="5"><i>🔑</i><b>למה זה מהיר?</b><p>פקטור פעיל הוא <b>אנזים</b>. אנזים לא מתכלה בתגובה, ולכן מולקולה אחת שלו מפעילה <b>הרבה</b> מולקולות של הפקטור הבא. כל שלב מכפיל את הכמות.</p></div>
      <div class="box sm" data-s="6"><i>🚫</i><b>ומה אם מפקד אחד לא עונה?</b><p>כל מי שתחתיו לא מגויס. כך גם בשרשרת: כשפקטור אחד חסר (כמו במשפחת המלוכה 🤫), ההגברה כמעט נעלמת.</p></div>
    </div>
    <p class="mut" style="font-size:18px;margin-top:4px">המספרים להמחשה</p>` },

  { title: "⏸️ עצירה: תרומבין", steps: 3, html: `
    <h2>⏸️ עוצרים רגע: תרומבין, הכוכב של השרשרת ⭐</h2>
    <div class="thr">
      <div class="eq big2"><span>פרותרומבין<small>לא פעיל · נוצר בכבד בעזרת ויטמין K</small></span><i>✂️ פקטור X פעיל + <b class="bca">Ca²⁺</b> ⟵</i><span class="on">תרומבין<small>אנזים פעיל</small></span></div>
      <div class="cards3">
        <div class="box sm" data-s="1"><i>🕸️</i><b>1. הופך פיברינוגן לפיברין</b><p>תרומבין חותך את הפיברינוגן המסיס, ונוצרים סיבי פיברין שאינם מסיסים</p></div>
        <div class="box sm" data-s="2"><i>🔁</i><b>2. מפעיל פקטורים קודמים</b><p>תרומבין מפעיל גם פקטורים שקודמים לו בשרשרת (V, VIII, XI) ואת פקטור XIII, ולכן נוצר עוד ועוד תרומבין</p></div>
        <div class="box sm" data-s="3"><i>💊</i><b>3. מטרה לתרופות</b><p>חלק מהתרופות נוגדות הקרישה מעכבות את תרומבין, ולכן לא נוצר פיברין</p></div>
      </div>
    </div>` },

  { title: "לא קורה סתם", steps: 4, html: `
    <h2>🔒 אז למה הדם לא נקרש סתם, בתוך כלי דם שלם?</h2>
    <div class="locks">
      <div class="box" data-s="1"><i>😴</i><b>מנעול 1: הפקטורים לא פעילים</b><p>הפקטורים נמצאים בפלסמה כל הזמן, אבל <b>במצב לא פעיל</b></p></div>
      <div class="box" data-s="2"><i>💥</i><b>מנעול 2: רק פציעה מפילה את האבן הראשונה</b><p>גורם הרקמה (III) נמצא מחוץ לכלי הדם. רק כשהדופן נקרעת הדם פוגש אותו, ורק אז השרשרת מתחילה</p></div>
      <div class="box" data-s="3"><i>📍</i><b>מנעול 3: רק במקום הפצע</b><p>השלבים מתרחשים על פני הטסיות שנצמדו לפצע, ולכן הקריש נוצר רק שם</p></div>
      <div class="box" data-s="4"><i>🛑</i><b>מנעול 4: בלמים בדם</b><p>בפלסמה יש חומרים שמעכבים פקטורים פעילים שהתרחקו מהפצע, ולכן הקרישה לא מתפשטת לכל הגוף</p></div>
    </div>` },

  { title: "מה עוצר את הקרישה?", steps: 5, html: `
    <h2>🛑 ומה עוצר את הקרישה?</h2>
    <div class="locks stop">
      <div class="box" data-s="1"><i>🧱</i><b>דופן כלי דם שלמה</b><p>משטח הדופן התקינה מעכב הצמדות של טסיות, ולכן הקריש לא מתפשט מעבר לפצע</p></div>
      <div class="box" data-s="2"><i>🌊</i><b>זרימת הדם</b><p>הדם סוחף ומדלל פקטורים פעילים שהתרחקו מהפצע</p></div>
      <div class="box" data-s="3"><i>🚫</i><b>אנטיתרומבין</b><p>חלבון בפלסמה שמעכב את תרומבין ואת פקטור X הפעיל. הפרין מגביר את פעולתו</p></div>
      <div class="box" data-s="4"><i>🔄</i><b>חלבון C</b><p>תרומבין שנקשר לדופן השלמה מפעיל את חלבון C, וחלבון C מנטרל את פקטורים V ו-VIII. כך תרומבין משתתף גם בעצירה</p></div>
    </div>
    <p class="answer" data-s="5">🧽 ואחרי שהפצע נרפא: האנזים <b>פלסמין</b> מפרק את סיבי הפיברין, והקריש מתמוסס</p>` },

  { title: "מה חובה לבגרות", html: `
    <div class="split">
      <div>
        <h2>⭐ השורה התחתונה (לבגרות)</h2>
        <div class="eq"><span>פיברינוגן</span><i>תרומבין ⟵</i><span>פיברין</span></div>
        <ul class="big">
          <li>פיברינוגן: חלבון <b>מסיס</b> בפלסמה</li>
          <li>פיברין: <b>סיבים שאינם מסיסים</b></li>
          <li>רשת הפיברין לוכדת טסיות ותאי דם אדומים ← <b>קריש</b> שעוצר את הדימום</li>
        </ul>
      </div>
      <img class="photo" src="img/clot.jpg" alt="איור תלת־ממדי של קריש: תאי דם אדומים לכודים ברשת סיבי פיברין">
    </div>` },

  { title: "איזו אבן חסרה?", q: "missing" },
  { title: "השלב האחרון", q: "last" },

  { title: "🤫 הסוד", q: "secret" },

  { title: "🤫 הסוד נחשף", html: `
    <h2>🤫 הסוד נחשף: המחלה המלכותית היא המופיליה (דממת)</h2>
    <div class="cards3">
      <div class="box"><i>🧬</i><b>שני סוגים עיקריים</b><p>המופיליה A: חסר בפקטור VIII<br>המופיליה B: חסר בפקטור IX (המחלה המלכותית)</p></div>
      <div class="box"><i>💉</i><b>טיפול</b><p>הזרקה קבועה של הפקטור החסר, שמיוצר היום בהנדסה גנטית</p></div>
      <div class="box"><i>🔬</i><b>חדש</b><p>טיפול גנטי: מאז 2022 אושרו טיפולים שמכניסים לתאי הכבד גן תקין של הפקטור</p></div>
    </div>
    <p class="note">בזמן לאופולד ואלכסיי לא היה שום טיפול. היום אנשים עם המופיליה חיים חיים מלאים.</p>` },

  { title: "הצד השני: קרישת יתר", steps: 2, html: `
    <h2>⚠️ הצד השני: קרישת יתר</h2>
    <div class="cards3 img">
      <div class="box"><img src="img/thrombosis.jpg" alt="קריש בכלי דם"><b>פקיק (תרומבוס)</b><p>קריש שנוצר בכלי דם שלם ונשאר צמוד לדופן</p></div>
      <div class="box" data-s="1"><img src="img/dvt.jpg" alt="קריש בווריד ברגל"><b>תסחיף (אמבוליה)</b><p>פקיק שהתנתק וזורם עם הדם, עד שנתקע בכלי דם צר</p></div>
      <div class="box" data-s="2"><img src="img/coronary.jpg" alt="חסימה בכלי דם של הלב"><b>התוצאה</b><p>חסימה בכלי דם של הלב: התקף לב<br>חסימה בכלי דם במוח: שבץ</p></div>
    </div>` },

  { title: "נוגדי קרישה", html: `
    <h2>🧯 חומרים נוגדי קרישה</h2>
    <div class="cards3">
      <div class="box"><i>✂️</i><b>פירוק הקריש</b><p>אחרי שכלי הדם מתאחה, האנזים <b>פלסמין</b> מפרק את הפיברין והקריש מתמוסס (פיברינוליזה)</p></div>
      <div class="box"><i>💊</i><b>הפרין</b><p>מעכב את פעולת התרומבין. משמש כתרופה, ומוסיפים אותו למבחנות של בדיקות דם</p></div>
      <div class="box"><i>🦟</i><b>עלוקות ויתושים</b><p>ברוק שלהם יש חומרים נוגדי קרישה, ולכן הדם של הפונדקאי לא נקרש בזמן המציצה</p></div>
    </div>` },

  { title: "הפרין", q: "heparin" },
  { title: "דממת או קרישת יתר? 1", q: "m1" },
  { title: "דממת או קרישת יתר? 2", q: "m2" },
  { title: "דממת או קרישת יתר? 3", q: "m3" },

  { title: "מקרה: אריאל שרון", steps: 2, html: `
    <h2>📰 מקרה מהחדשות: ראש הממשלה אריאל שרון</h2>
    <ul class="big timeline">
      <li><b>18.12.2005</b> שבץ קל, שנגרם כנראה מקריש דם שהגיע למוח. בבדיקת אקו נמצא חור קטן בין העליות בלב</li>
      <li data-s="1"><b>עד הצנתור</b> קיבל תרופות נוגדות קרישה, כדי למנוע קריש נוסף</li>
      <li data-s="2"><b>4.1.2006</b> שבץ קשה: <b>שטף דם במוח</b>. שרון לא התעורר ממנו</li>
    </ul>` },
  { title: "שרון: מה קרה?", q: "sharon" },

  { title: "תרגול", html: `
    <div class="center">
      <h1 class="huge">📝 תרגול</h1>
      <p class="sub">2 שאלות אמריקאיות ושאלה אחת פתוחה. עונים בטלפון, ואחר כך בודקים יחד</p>
    </div>` },
  { title: "תרגול 1", q: "b1" },
  { title: "תרגול 2", q: "b2" },
  { title: "תרגול 3", q: "b3" },

  { title: "🎬 חוזרים לסרטון", html: `
    <h2>🎬 חוזרים ל״היה היה... החיים״ <small>עכשיו אתם המומחים</small></h2>
    <div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/pRqQSrJKNlk?rel=0&start=0" title="🎬 היה היה... החיים" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
    <p class="vnote">🔎 צפו שוב, ושימו לב: מי בסרטון מייצג את הטסיות? מה מייצג את הפיברין? איפה רואים את הפצע? ומה הסרטון מפשט?</p>` },
  { title: "מה מייצג מה?", q: "videomap" },

  { title: "סיכום", kind: "end", html: `
    <h2>🏁 סיכום: מהמלכה ועד הדומינו</h2>
    <div class="sum">
      <span>👑 ויקטוריה</span><i>←</i><span>🩸 המופיליה בצאצאים</span><i>←</i><span>🁢 חסר בפקטור IX</span><i>←</i><span>🧱 אין מספיק פיברין</span><i>←</i><span>⚠️ הדימום לא נעצר</span>
    </div>
    <div id="endstats" class="endstats"></div>` },
];
