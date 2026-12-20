/* ---------- Optional J-League match while in Tokyo ----------
   The 2027-28 fixture list is not published yet, so the likelihood per trip day is an estimate from the Oct 2024-2026 home matches
   of the Tokyo-area clubs (FC Tokyo, Tokyo Verdy, FC Machida Zelvia, Kawasaki Frontale, Yokohama F. Marinos / FC), read from jleague.jp:
   42 home matches in those Octobers: Sat 15, Wed 14 (cups + midweek rounds), Sun 10, Fri 2, Tue 1.
   The FIFA window 20 Sep - 5 Oct 2027 most likely pauses the league around Oct 1-3 (as in 2026: league resumed Fri 9 Oct).
   Keyed by trip day (Tokyo days only): hi = best chance, mid = possible. Unlikely days (2, 3: FIFA break) are left unmarked, as are 1, 18, 19, 21. */
const SOC={
 days:{17:'hi',20:'mid'},
 lbl:{
  hi:{he:'הסיכוי הטוב ביותר',ru:'лучший шанс',en:'best chance'},
  mid:{he:'אפשרי',ru:'возможно',en:'possible'}
 },
 x:{
  hi:{
   he:'יום ראשון הוא היום הסביר ביותר בטיול. בסוף השבוע של 16–17 באוקטובר היו משחקי בית של קבוצות באזור טוקיו ב-2024, 2025 ו-2026 (משחקי ליגה בימי ראשון מתחילים בדרך כלל ב-14:00–16:00). שימו לב: זה יום החזרה מפוג׳י והחזרת הרכב, אז הלו״ז צפוף; אם המשחק ב-14:00 עדיף לדלג על שיבויה. ייתכן גם שהמשחק יהיה בשבת (יום 16), כשאתם בפוג׳י.',
   ru:'Воскресенье — самый вероятный день поездки. В выходные 16–17 октября в 2024, 2025 и 2026 годах у токийских клубов были домашние матчи (воскресные матчи лиги обычно в 14:00–16:00). Но это день возвращения из Фудзи и сдачи машины, расписание плотное; при матче в 14:00 лучше пропустить Сибую. Матч может оказаться и в субботу (день 16), когда вы у Фудзи.',
   en:'Sunday is the most likely day of the trip. The 16–17 Oct weekend had Tokyo-area home matches in 2024, 2025 and 2026 (Sunday league kickoffs are usually 14:00–16:00). Note it is also the Fuji return and car drop-off day, so the schedule is tight; with a 14:00 kickoff skip Shibuya. The match could also fall on Saturday (day 16) while you are at Fuji.'},
  mid:{
   he:'ייתכן משחק אמצע שבוע בערב (בדרך כלל 19:00): ב-21 באוקטובר 2026 שלוש קבוצות מטוקיו ומסביבה שיחקו בבית, וב-30 באוקטובר 2024 קבוצה אחת. זה יום קניות קל, אז הוא מתאים טוב אם יש משחק.',
   ru:'Возможен вечерний матч в середине недели (обычно 19:00): 21 октября 2026 дома играли три клуба Токио и окрестностей, 30 октября 2024 — один. Это лёгкий день с покупками, так что матч в него хорошо вписывается.',
   en:'A midweek evening match is possible (usually 19:00): three Tokyo-area clubs played at home on Wed 21 Oct 2026, and one on Wed 30 Oct 2024. This is the light shopping day, so a match fits well if there is one.'}
 },
 h:{he:'⚽ משחק כדורגל בטוקיו (אופציה)',ru:'⚽ Футбольный матч в Токио (по желанию)',en:'⚽ Soccer match in Tokyo (optional)'},
 note:{
  he:'לוח המשחקים של עונת 2027-28 עדיין לא פורסם, אז אלה הערכות לפי משחקי הבית של קבוצות אזור טוקיו (FC Tokyo, Tokyo Verdy, FC Machida Zelvia, Kawasaki Frontale, Yokohama F. Marinos) באוקטובר 2024–2026: שבת ומשחקי אמצע שבוע (רביעי) הנפוצים ביותר, ואחריהם ראשון. הליגה היפנית עברה לעונה של אוגוסט–יוני, כך שאוקטובר 2027 הוא באמצע העונה. עם פרסום הלוח (בדרך כלל באמצע השנה) כדאי לבדוק ב-jleague.jp. משחקי ליגה מתחילים בדרך כלל ב-14:00–16:00 בסוף השבוע וב-19:00 באמצע השבוע. FC Tokyo ו-Verdy משחקות באצטדיון Ajinomoto בצ׳ופו (קו Keio), מצ׳ידה ב-Machida GION, וקוואסאקי ב-Todoroki. כרטיסים: J.League Ticket, Ticket Pia, Lawson או אתרי המועדונים — לא בדקתי את התהליך. אם נבחר משחק של Yokohama F. Marinos, כדאי לשלב עמו את Yokohama Cosmo World (רכבת ההרים Vanish, גלגל ענק Cosmo Clock 21, שקיעה) — מזומן בלבד למתקנים, סגור ברוב ימי חמישי. לא מוסיפים את יוקוהמה כטיול יום נפרד.',
  ru:'Расписание сезона 2027-28 пока не опубликовано, поэтому это оценка по домашним матчам клубов Токио и окрестностей (FC Tokyo, Tokyo Verdy, FC Machida Zelvia, Kawasaki Frontale, Yokohama F. Marinos) в октябре 2024–2026: чаще всего суббота и среда (матчи в середине недели), затем воскресенье. Лига перешла на сезон август–июнь, поэтому октябрь 2027 — середина сезона. Когда расписание выйдет (обычно в середине года), проверьте jleague.jp. Матчи лиги обычно в 14:00–16:00 по выходным и в 19:00 в будни. FC Tokyo и Verdy играют на Ajinomoto Stadium в Тёфу (линия Keio), Machida — на Machida GION, Kawasaki — на Todoroki. Билеты: J.League Ticket, Ticket Pia, Lawson или сайты клубов — процесс не проверял. Если выбран матч Yokohama F. Marinos, с ним сочетается Yokohama Cosmo World (аттракцион Vanish, колесо Cosmo Clock 21, закат) — на аттракционы только наличные, в большинстве четвергов закрыт. Йокогаму отдельной поездкой на день не добавляем.',
  en:'The 2027-28 fixture list is not published yet, so this is an estimate from the home matches of the Tokyo-area clubs (FC Tokyo, Tokyo Verdy, FC Machida Zelvia, Kawasaki Frontale, Yokohama F. Marinos) in October 2024–2026: Saturday and midweek (Wednesday) matches were the most common, then Sunday. The league moved to an August–June season, so October 2027 is mid-season. Check jleague.jp when the schedule comes out (usually mid-year). League kickoffs are typically 14:00–16:00 on weekends and 19:00 midweek. FC Tokyo and Verdy play at Ajinomoto Stadium in Chofu (Keio line), Machida at Machida GION Stadium, Kawasaki at Todoroki. Tickets: J.League Ticket, Ticket Pia, Lawson or the club sites — I have not checked the purchase process. If a Yokohama F. Marinos match is chosen, Yokohama Cosmo World (Vanish coaster, Cosmo Clock 21 wheel, sunset) pairs with it — cash only for rides, closed most Thursdays. Do not add Yokohama as a separate day trip.'}
};
