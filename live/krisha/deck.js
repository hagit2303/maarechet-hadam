// השקפים של המצגת החיה "המחלה המלכותית: קרישת הדם"
// מבוסס על מצגת של עינה סמט. כל שקף: title, html, steps (מספר לחיצות בתוך השקף), q (שאלה חיה).
// אלמנט עם data-s="k" מופיע בלחיצה ה-k בתוך השקף.

const P = (img, name, years, rel, age, how) => `
  <div class="pc" data-s="__S__">
    <img src="img/${img}.jpg" alt="${name}">
    <div><b>${name}</b><span class="yrs">${years} · ${rel}</span><span class="age">גיל ${age}</span><p>${how}</p></div>
  </div>`;

const people = [
  P("leopold", "לאופולד, דוכס אולבני", "1853–1884", "בן", "30", "החליק במדרגות בקאן שבצרפת ונחבל בברך ובראש. מת למחרת מדימום במוח."),
  P("frittie", "פרידריך (״פריטי״) מהסן", "1870–1873", "נכד", "שנתיים וחצי", "נפל מחלון בארמון. הדימום לא נעצר, ומת כעבור שעות."),
  P("leopold-b", "לאופולד מאונטבאטן", "1889–1922", "נכד", "32", "עבר ניתוח בירך ומת כעבור יום."),
  P("heinrich", "היינריך מפרוסיה", "1900–1904", "נין", "4", "טיפס על שולחן ונפל על הראש. מת למחרת מדימום במוח."),
  P("waldemar", "ולדמר מפרוסיה", "1889–1945", "נין", "56", "בסוף מלחמת העולם השנייה נזקק לעירויי דם. בזמן הבריחה מהצבא הסובייטי לא נמצא תורם, ומת."),
  P("alexei", "אלכסיי, יורש העצר של רוסיה", "1904–1918", "נין", "13", "סבל מדימומים קשים כל חייו. הוצא להורג עם משפחתו בידי הבולשביקים. המחלה שלו קירבה את רספוטין לחצר הצאר."),
  P("rupert", "רופרט מטק", "1907–1928", "נין", "20", "תאונת דרכים בצרפת וסדק קל בגולגולת. מת כעבור כשבועיים מדימום במוח."),
  P("alfonso", "אלפונסו, נסיך אסטוריאס (ספרד)", "1907–1938", "נין", "31", "תאונת דרכים קלה במיאמי. מת מדימום פנימי."),
  P("gonzalo", "גונסלו מספרד", "1914–1934", "נין", "19", "תאונת דרכים קלה באוסטריה, ונראה שלא נפגע. מת כעבור יומיים מדימום פנימי בבטן."),
].map((h, i) => h.replace("__S__", i + 1)).join("");

const T = (img, name, cls = "", s = 0) => `<div class="tn ${cls}" data-s="${s}"><img src="img/${img}.jpg" alt=""><span>${name}</span></div>`;

const dom = [
  ["💥", "פציעה", "דופן כלי הדם נקרעת"],
  ["III", "גורם רקמה", "נחשף מהרקמה הפגועה"],
  ["VII", "פקטור VII", "מופעל"],
  ["IX", "פקטור IX", "+ VIII", "ix"],
  ["X", "פקטור X", "+ V"],
  ["II", "פרותרומבין ← תרומבין", "תרומבין הוא אנזים"],
  ["I", "פיברינוגן ← פיברין", "סיבים שאינם מסיסים", "core"],
  ["XIII", "רשת יציבה", "הסיבים נקשרים זה לזה"],
  ["🩸", "קריש!", "הדימום נעצר"],
].map(([n, t, s, c = ""], i) => `<div class="dm ${c}" data-i="${i}"><div class="tile"><b>${n}</b><span>${t}</span></div><small>${s}</small></div>`).join("");

export const SLIDES = [
  { title: "פתיחה", kind: "lobby", html: `
    <div class="cover">
      <div class="cv-txt">
        <span class="kicker">ביולוגיה · כיתה י · רקמת הדם</span>
        <h1>המחלה<br><em>המלכותית</em></h1>
        <p class="sub">👑 + 🩸 = ? &nbsp;סיפור על מלכה, דם, ואבני דומינו</p>
        <p class="credit">מבוסס על מצגת של עינה סמט</p>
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
      <div class="tp"><i>⚖️</i><b>הומאוסטזיס</b><span>קרישה כתגובה לפציעה ששומרת על נפח הדם</span></div>
      <div class="tp"><i>🏥</i><b>מחלות קרישה</b><span>המופיליה (דממת) וקרישת יתר</span></div>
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

  { title: "איך הם מתו", steps: 9, html: `
    <h2 style="font-size:46px">⚰️ תשעה צאצאים, סיפור אחד <small>לחצו כדי לחשוף</small></h2>
    <div class="people">${people}</div>` },

  { title: "מה גרם למוות?", q: "cause" },

  { title: "המחלה המלכותית", steps: 2, html: `
    <div class="split">
      <div>
        <h2>🩸 המחלה המלכותית = המופיליה (דממת)</h2>
        <ul class="big">
          <li>מחלה שבה <b>הדם לא נקרש כמו שצריך</b></li>
          <li data-s="1">פציעה קלה, נפילה או ניתוח גורמים לדימום שנמשך זמן רב</li>
          <li data-s="1">דימומים פנימיים, בעיקר במפרקים, בשרירים ובמוח</li>
          <li data-s="2" class="hl">השאלה הגדולה: מה ״מתקלקל״ בדם?</li>
        </ul>
      </div>
      <img class="photo" src="img/rbc-clot.jpg" alt="תאי דם אדומים">
    </div>` },

  { title: "השושלת", steps: 4, cls: "tree-s", html: `
    <h2>🌳 השושלת <small>מי חלה ומי העבירה</small></h2>
    <div class="tree">
      <div class="gen">${T("victoria-s", "ויקטוריה", "car", 1)}</div>
      <div class="gen g3">
        <div class="br">${T("alice", "אליס", "car", 2)}</div>
        <div class="br">${T("leopold", "לאופולד", "sick", 2)}</div>
        <div class="br">${T("beatrice", "ביאטריס", "car", 2)}</div>
      </div>
      <div class="gen g3">
        <div class="br">${T("irene", "אירנה", "car", 3)}${T("frittie", "פריטי", "sick", 3)}${T("alix", "אלכסנדרה", "car", 3)}</div>
        <div class="br">${T("alice-albany", "אליס", "car", 3)}</div>
        <div class="br">${T("ena", "ויקטוריה אז׳ני", "car", 3)}${T("leopold-b", "לאופולד", "sick", 3)}</div>
      </div>
      <div class="gen g3">
        <div class="br">${T("waldemar", "ולדמר", "sick", 4)}${T("heinrich", "היינריך", "sick", 4)}${T("alexei", "אלכסיי", "sick", 4)}</div>
        <div class="br">${T("rupert", "רופרט", "sick", 4)}</div>
        <div class="br">${T("alfonso", "אלפונסו", "sick", 4)}${T("gonzalo", "גונסלו", "sick", 4)}</div>
      </div>
    </div>
    <p class="legend"><span class="lg sick"></span> חלה בהמופיליה &nbsp; <span class="lg car"></span> לא חלתה, ולה נולד בן חולה &nbsp; <span class="mut">מוצגים רק הענפים שבהם הופיעה המחלה</span></p>` },

  { title: "מה רואים בשושלת?", q: "tree" },

  { title: "מה חסר בדם שלהם?", html: `
    <div class="center">
      <h1 class="huge">מה חסר בדם שלהם? 🤔</h1>
      <p class="sub">כדי לענות, צריך להבין איך דם נקרש</p>
    </div>` },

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
      <div class="box"><i>⚡</i><b>מצד אחד</b><p>אחרי פציעה הקרישה צריכה להתרחש מהר</p></div>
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
    <div class="dstage" id="dstage">${dom}</div>
    <div class="dcap" id="dcap">לחצו ▶ ותראו מה קורה כשדופן כלי הדם נפצעת</div>
    <div class="dbtns">
      <button class="btn red" data-d="run">▶ הפעלה</button>
      <button class="btn alt" data-d="reset">↺ מחדש</button>
      <button class="btn alt" data-d="noIX">🚫 בלי פקטור IX (המופיליה B)</button>
      <button class="btn alt" data-d="noVIII">🚫 בלי פקטור VIII (המופיליה A)</button>
      <button class="btn alt" data-d="all">📋 כל הפקטורים</button>
    </div>
    <div class="facts hide" id="dfacts">
      <b>כל הפקטורים (I–XIII)</b>
      <span>I פיברינוגן</span><span>II פרותרומבין</span><span>III גורם רקמה</span><span>IV יוני סידן</span><span>V</span><span>VII</span><span>VIII</span><span>IX</span><span>X</span><span>XI</span><span>XII</span><span>XIII</span>
      <em>אין פקטור VI (השם בוטל). פקטורים XII ו-XI יכולים גם הם להפעיל את IX. תרומבין מפעיל גם פקטורים קודמים בשרשרת, ולכן השרשרת מתגברת.</em>
    </div>` },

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

  { title: "המופיליה היום", html: `
    <h2>💉 המופיליה היום</h2>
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

  { title: "תרגול מהבגרות", html: `
    <div class="center">
      <h1 class="huge">📝 תרגול מהבגרות</h1>
      <p class="sub">2 שאלות אמריקאיות ושאלה אחת פתוחה. עונים בטלפון, ואחר כך בודקים יחד</p>
    </div>` },
  { title: "בגרות 1", q: "b1" },
  { title: "בגרות 2", q: "b2" },
  { title: "בגרות 3", q: "b3" },

  { title: "סיכום", kind: "end", html: `
    <h2>🏁 סיכום: מהמלכה ועד הדומינו</h2>
    <div class="sum">
      <span>👑 ויקטוריה</span><i>←</i><span>🩸 המופיליה בצאצאים</span><i>←</i><span>🁢 חסר בפקטור IX</span><i>←</i><span>🧱 אין מספיק פיברין</span><i>←</i><span>⚠️ הדימום לא נעצר</span>
    </div>
    <div id="endstats" class="endstats"></div>` },
];
