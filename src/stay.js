/* ---------- STAY: pros / cons per Booking.com candidate (key = stop index | hotel name) ----------
   rp / rc = pros / cons that depend on the itinerary of that city (shown first, highlighted)
   gp / gc = general pros / cons. Price, rating, reviews and cancellation bullets are derived from the data text. */
const B=(he,ru,en)=>({he,ru,en});
const PC={
 /* ----- Tokyo, days 1–3 (arrival, Asakusa, teamLab/Odaiba, Shinkansen on day 4) [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '0|新御徒町駅徒歩3分 ZAITO Tokyo Okachimachi Hotel':{
  rp:[B('Ueno ברגל ל-Skyliner מנריטה (יום 1)','Уэно пешком до Skyliner из Нариты (день 1)','Ueno on foot for the Skyliner from Narita (day 1)'),B('Tsukuba Express תחנה אחת ל-Asakusa (יום 2)','Tsukuba Express — одна остановка до Асакусы (день 2)','Tsukuba Express one stop to Asakusa (day 2)'),B('תחנת Tokyo קרובה ב-Yamanote לשינקנסן (יום 4)','Станция Tokyo рядом по Yamanote для синкансэн (день 4)','Tokyo Station close on the Yamanote for the Shinkansen (day 4)')],
  gc:[B('לוודא שיש מקום ל-7','Проверить, что вмещает 7','Check it sleeps 7')]},
 '0|Section L Tsukiji':{
  rp:[B('Toyosu (teamLab) במרחק קצר (יום 3)','Toyosu (teamLab) рядом (день 3)','Toyosu (teamLab) is a short hop (day 3)'),B('תחנת Tokyo קרובה לשינקנסן (יום 4)','Станция Tokyo близко для синкансэн (день 4)','Tokyo Station close for the Shinkansen (day 4)'),B('Asakusa דרך קו Ginza (יום 2)','Асакуса по линии Ginza (день 2)','Asakusa via the Ginza line (day 2)')]},
 '0|Section L Shimbashi West':{
  rp:[B('Yurikamome מגיע ל-Shin-Toyosu (teamLab) ול-Odaiba (יום 3)','Yurikamome до Shin-Toyosu (teamLab) и Одайбы (день 3)','Yurikamome to Shin-Toyosu (teamLab) and Odaiba (day 3)'),B('תחנת Tokyo תחנה אחת — נוח לשינקנסן (יום 4)','До станции Tokyo одна остановка — удобно для синкансэн (день 4)','Tokyo Station one stop away for the Shinkansen (day 4)'),B('קו Ginza ל-Asakusa (יום 2)','Линия Ginza до Асакусы (день 2)','Ginza line to Asakusa (day 2)')]},
 '0|Hotel Resol Stay Akihabara':{
  rp:[B('תחנת Tokyo 1–2 תחנות (יום 4)','До станции Tokyo 1–2 остановки (день 4)','Tokyo Station 1–2 stops (day 4)'),B('Tsukuba Express ל-Asakusa (יום 2)','Tsukuba Express до Асакусы (день 2)','Tsukuba Express to Asakusa (day 2)'),B('Ueno קרוב ל-Skyliner (יום 1)','Уэно рядом для Skyliner (день 1)','Ueno close for the Skyliner (day 1)')]},
 '0|Section L Akihabara':{
  rp:[B('אותו אזור כמו Resol: תחנת Tokyo, Asakusa ו-Ueno קרובים','Тот же район, что у Resol: рядом Tokyo, Асакуса и Уэно','Same area as Resol: Tokyo, Asakusa and Ueno all close')]},
 '0|Section L Hamamatsucho':{
  rp:[B('חיבורי Monorail ו-Yurikamome ל-teamLab/Odaiba (יום 3)','Monorail и Yurikamome до teamLab/Одайбы (день 3)','Monorail and Yurikamome connections to teamLab/Odaiba (day 3)'),B('תחנת Tokyo כ-4 דקות ב-Yamanote (יום 4)','До станции Tokyo около 4 мин по Yamanote (день 4)','Tokyo Station about 4 min on the Yamanote (day 4)')],
  rc:[B('רחוק יותר מ-Asakusa (יום 2)','Дальше от Асакусы (день 2)','Farther from Asakusa (day 2)')]},
 '0|Section L Ginza East':{
  rp:[B('טוב ל-Ginza ולתחנת Tokyo (יום 4)','Хорошо для Гинзы и станции Tokyo (день 4)','Good for Ginza and Tokyo Station (day 4)')],
  rc:[B('קצת רחוק יותר מ-Toyosu (יום 3)','Чуть дальше от Toyosu (день 3)','A bit farther from Toyosu (day 3)')]},
 '0|Hotel Tomos Asakusa':{
  rp:[B('Senso-ji ברגל (יום 2)','Сэнсо-дзи пешком (день 2)','Senso-ji on foot (day 2)')],
  rc:[B('יום 3 חוצים את העיר ל-Toyosu; ביום 4 חוצים אותה עם מזוודות לשינקנסן','День 3 — поездка через весь город в Toyosu; в день 4 — через город с багажом на синкансэн','Day 3 is a cross-town trip to Toyosu; day 4 means crossing town with luggage for the Shinkansen')]},
 '0|Stay SAKURA Tokyo Asakusa ART':{
  rp:[B('Senso-ji ברגל (יום 2)','Сэнсо-дзи пешком (день 2)','Senso-ji on foot (day 2)')],
  rc:[B('יום 3 חוצים את העיר ל-Toyosu; ביום 4 חוצים אותה עם מזוודות לשינקנסן','День 3 — поездка через весь город в Toyosu; в день 4 — через город с багажом на синкансэн','Day 3 is a cross-town trip to Toyosu; day 4 means crossing town with luggage for the Shinkansen')]},
 '0|銀座線徒歩9分 松が谷アパート':{
  rp:[B('9 דקות הליכה לקו Ginza (Tawaramachi), אפשר ללכת ל-Asakusa','9 минут пешком до линии Ginza (Tawaramachi), до Асакусы можно дойти','9-min walk to the Ginza line (Tawaramachi), walkable to Asakusa')]},
 '0|Vacances Skytree Plaza':{
  rp:[B('נוח ל-Skytree (יום 2)','Удобно для Skytree (день 2)','Handy for Skytree (day 2)')],
  rc:[B('8.1 ק״מ מהמרכז: רחוק מ-Toyosu (יום 3) ומתחנת Tokyo (יום 4)','8,1 км от центра: далеко от Toyosu (день 3) и станции Tokyo (день 4)','8.1 km out: far from Toyosu (day 3) and Tokyo Station (day 4)')]},
 '0|LoveTokyo Maisonette Terrace':{
  rc:[B('4.8 ק״מ מהמרכז — פחות נוח למסלול','4,8 км от центра — менее удобно для маршрута','4.8 km out — less central for the route'),B('תפוס ב-17–21 באוקטובר, לא ניתן להשתמש בו גם כמלון האחרון','Занят 17–21 октября — не подойдёт и как последний отель','Sold out 17–21 Oct, so it can’t double as the final hotel')]},

 /* ----- Kyoto, days 4–7 [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '1|Kyoto Four Sisters Residence':{
  rp:[B('Nakagyo: שוק Nishiki (יום 4) ואזור Kamogawa המרכזי','Nakagyo: рынок Nishiki (день 4) и центр у реки Kamogawa','Nakagyo: Nishiki Market (day 4) and the central Kamogawa district')],
  gc:[B('נראה כמו מגורים בסגנון דירה — לוודא שיש מקום ל-7','Похоже на апартаменты — проверить, что вмещает 7','Looks like an apartment-style residence — check it sleeps 7')]},
 '1|RESI STAY Hotel SUN CHLORELLA':{
  rp:[B('כנראה הקרוב ביותר לתחנת Kyoto — נוח בימים 4, 5, 7 ו-8','Вероятно, ближе всех к станции Kyoto — удобно в дни 4, 5, 7 и 8','Probably the closest to Kyoto Station — handy on days 4, 5, 7 and 8')]},
 '1|Kyoto Sanjo Ohashi':{
  rp:[B('ליד Gion ו-Kiyomizu-dera; קו Keihan ישיר ל-Fushimi Inari (יום 6)','Рядом с Гионом и Киёмидзу-дэра; прямая линия Keihan до Фусими Инари (день 6)','Near Gion and Kiyomizu-dera; direct Keihan line to Fushimi Inari (day 6)')],
  rc:[B('יותר החלפות בימי השינקנסן, נארה ואוסקה','Больше пересадок в дни синкансэн, Нары и Осаки','More transfers on the Shinkansen, Nara and Osaka days')]},
 '1|RESI STAY Kuon':{
  rp:[B('Nakagyo, בין Karasuma ל-Kawaramachi — קרוב לשוק Nishiki (יום 4) ול-Kamogawa','Nakagyo, между Karasuma и Kawaramachi — рядом с рынком Nishiki (день 4) и Kamogawa','Nakagyo, between Karasuma and Kawaramachi — close to Nishiki Market (day 4) and the Kamogawa')],
  rc:[B('רק 172 ביקורות; לוודא שהמחיר כולל חדרים ל-7','Всего 172 отзыва; проверить, что цена включает номера на 7','Only 172 reviews; check the price covers rooms for 7')]},
 '1|HIZ HOTEL Kyoto-Nijo Castle':{
  rp:[B('ליד קו JR ל-Arashiyama (יום 5)','Рядом с линией JR до Арасиямы (день 5)','Close to the JR line to Arashiyama (day 5)')],
  rc:[B('צריך החלפות כדי להגיע לתחנת Kyoto','Нужны пересадки до станции Kyoto','Transfers needed to reach Kyoto Station')]},
 '1|EnSe Kiyomizu Villa':{
  rp:[B('ממש ליד Kiyomizu-dera (יום 6)','Прямо у Киёмидзу-дэра (день 6)','Right by Kiyomizu-dera (day 6)')],
  rc:[B('באזור הררי ורחוק מהתחנה — קשה לוותיקים ולילד בן 5 ביום ההגעה ועם מזוודות','Холмистый район, далеко от станции — тяжело старшим и 5-летнему ребёнку в день приезда и с багажом','Hilly and far from the station — hard on the seniors and the 5-year-old on arrival day and with luggage')]},

 /* ----- Osaka, days 8–9 [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '2|最大15名 大阪中心部 築浅 難波 心斎橋':{
  rp:[B('הכי קרוב ל-Dotonbori ול-Kuromon (שני יעדי הביקור)','Ближе всего к Дотонбори и Куромон — главным пунктам плана','Closest to Dotonbori and Kuromon, the two main stops')],
  gp:[B('עד 15 אורחים — ל-7 יש מקום בקלות','Вмещает до 15 гостей — 7 помещаются легко','Sleeps up to 15 — 7 fit easily')]},
 '2|桜の舞3号館 Sakura Dance 3':{
  rp:[B('ליד Namba, 3.8 ק״מ מהמרכז','Рядом с Намба, 3,8 км от центра','Near Namba, 3.8 km from downtown')],
  gp:[B('וילה, מתאימה ל-7','Вилла, вмещает 7','A villa, sleeps 7')]},
 '2|ESLEAD HOTEL Namba East':{
  rp:[B('באזור Shinsaibashi/Namba/Yotsubashi — קרוב לאזורי הביקור','Район Синсайбаси/Намба/Ёцубаси — рядом с местами плана','In the Shinsaibashi/Namba/Yotsubashi area, close to the sights')],
  gc:[B('מלון רגיל — מתאים ל-7 בהזמנת 3 חדרים','Обычный отель — вмещает 7 при бронировании 3 номеров','A regular hotel — sleeps 7 when booking 3 rooms'),
   B('מ-Shin-Osaka: 2 מוניות (~15 דק׳, ~¥7,400–11,000 לשתי המוניות יחד לכיוון, ~¥14,800–22,000 הלוך-חזור) — הכי קל לוותיקים ולילד בן 5, בלי מזוודות במדרגות','От Shin-Osaka: 2 такси (~15 мин, ~¥7 400–11 000 за оба такси вместе в одну сторону, ~¥14 800–22 000 туда-обратно) — проще всего для старших и 5-летнего, без чемоданов по лестницам','From Shin-Osaka: 2 taxis (~15 min, ~¥7,400–11,000 for both cabs together one way, ~¥14,800–22,000 round trip) — easiest for the seniors and the 5-year-old, no luggage on stairs'),
   B('או metro: Midosuji ל-Namba + העברה/הליכה 10–12 דק׳ (~20–27 דק׳, ~¥1,960 ל-7 לכיוון) — זול, אבל מייגע עם מזוודות ל-7 אנשים; כדאי לשלוח מזוודות מראש (Takkyubin)','Или метро: Midosuji до Namba + пересадка/10–12 мин пешком (~20–27 мин, ~¥1 960 на 7 в одну сторону) — дёшево, но тяжело с багажом на 7 человек; можно отправить чемоданы заранее (Takkyubin)','Or metro: Midosuji to Namba + transfer/10–12 min walk (~20–27 min, ~¥1,960 for 7 one way) — cheap, but tiring with luggage for 7; consider forwarding bags ahead (Takkyubin)'),
   B('עם מוניות הלוך-חזור (4 ו-7 באוק׳) עדיין זול יותר מ-Fraser (ליד Namba) אחרי תוספת המיטה (¥9,000), אבל ההפרש קטן — בקצה העליון של המוניות כמעט שווה','С такси туда-обратно (4 и 7 окт.) всё ещё дешевле Fraser (у Namba) с учётом доплаты за кровать (¥9 000), но разница небольшая — при верхней границе цен на такси почти равны','With round-trip taxis (Oct 4 and 7) still cheaper than Fraser (by Namba Station) after its ¥9,000 extra bed, but the gap is small — at the top of the taxi range they are nearly equal')]},
 '2|Bijou Suites Serenity':{
  rp:[B('באזור Namba/Sennichimae, קרוב ל-Dotonbori','Район Намба/Сэнничимаэ, рядом с Дотонбори','In the Namba/Sennichimae area, close to Dotonbori')],
  gp:[B('סוויטה בסגנון דירה לפי התמונות','Судя по фото — апарт-сьют','Apartment-style suite from the photos')],
  gc:[B('מתאימה ל-7 רק בהזמנת 3 דירות','Вмещает 7 только при бронировании 3 апартаментов','Sleeps 7 only when booking 3 apartments')]},
 '2|Fraser Residence Nankai Osaka':{
  rp:[B('ליד תחנת Namba (Midosuji) — קרוב ל-Dotonbori ול-Kuromon','У станции Намба (Midosuji) — рядом с Дотонбори и Куромон','By Namba Station (Midosuji) — close to Dotonbori and Kuromon')],
  gp:[B('דירות שירות 4 כוכבים, ביטול חינם, 2,514 ביקורות','4-звёздочные сервисные апартаменты, бесплатная отмена, 2 514 отзывов','4-star serviced apartments, free cancellation, 2,514 reviews')],
  gc:[B('באחד החדרים צריך מיטה נוספת: ¥9,000 (~₪555)','В одном из номеров нужна дополнительная кровать: ¥9 000 (~₪555)','One room needs an extra bed: ¥9,000 (~₪555)')]},
 '2|鶴Inn 鶴橋駅徒歩5分':{
  rp:[B('5 דקות ל-Tsuruhashi (JR Loop ו-Kintetsu), Namba ו-Umeda בנסיעה קצרה; אזור אוכל קוריאני','5 минут до Цурухаси (JR Loop и Kintetsu), Намба и Умеда — недалеко; корейский квартал с едой','5 min to Tsuruhashi (JR Loop and Kintetsu), Namba and Umeda a short ride; Korean-food district')],
  rc:[B('5.7 ק״מ מהמרכז — רחוק מ-Dotonbori','5,7 км от центра — далеко от Дотонбори','5.7 km from downtown — farther from Dotonbori')]},
 '2|Apartment Hotel 11 Villa Hanazonocho':{
  rp:[B('כמה תחנות מ-Namba','Несколько остановок до Намба','A few stops from Namba')],
  rc:[B('6.3 ק״מ מהמרכז','6,3 км от центра','6.3 km out')],
  gc:[B('באזור שחלק מהמטיילים מוצאים פחות נעים בלילה — לבדוק ביקורות עדכניות','Район, который некоторые находят менее приятным ночью — проверить свежие отзывы','An area some travellers find less pleasant at night — check recent reviews')]},

 /* ----- Kanazawa, days 10–11 [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '3|INOVA Kanazawa':{
  rp:[B('1.7 ק״מ מהמרכז','1,7 км от центра','1.7 km from downtown')],
  gp:[B('סוויטת דירה עם סלון לפי התמונות','Апартаменты с гостиной по фото','Apartment-style suite with a living room from the photos')]},
 '3|RUFF - Hosai -':{
  rp:[B('1.2 ק״מ מהמרכז','1,2 км от центра','1.2 km from downtown')],
  gc:[B('לוודא שיש מקום ל-7 ולבדוק מרחק מתחנת Kanazawa','Проверить, что вмещает 7, и расстояние до станции Kanazawa','Check it sleeps 7 and the distance to Kanazawa Station')]},
 '3|SOKI Kanazawa':{
  rp:[B('1.2 ק״מ מהמרכז','1,2 км от центра','1.2 km from downtown')],
  gc:[B('חדרים קומפקטיים לפי התמונה — לבדוק שמתאים למשפחה של 7','Компактные номера по фото — проверить, подойдёт ли семье из 7','Compact rooms in the photo — check it suits a family of 7')]},
 '3|UAN kanazawa':{
  rp:[B('הכי קרוב למרכז (0.9 ק״מ)','Ближе всех к центру (0,9 км)','Closest to downtown (0.9 km)')],
  gc:[B('לבדוק את המיקום המדויק ביחס לתחנה','Проверить точное расположение относительно станции','Check the exact location relative to the station')]},

 /* ----- Takayama, days 12–13 (rental minivan) [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '4|Relax Hotel Takayama Station':{
  rp:[B('100 מ׳ מהמרכז ומהתחנה','100 м от центра и у станции','100 m from downtown and by the station')],
  gc:[B('לבדוק חניה למיניוואן ושיש מקום ל-7','Проверить парковку для минивэна и что вмещает 7','Check parking for the minivan and that it sleeps 7')]},
 '4|FAV LUX Hida Takayama':{
  rp:[B('200 מ׳ מהמרכז','200 м от центра','200 m from downtown')],
  gp:[B('עיצוב מודרני','Современный дизайн','Modern design')],
  gc:[B('לבדוק חניה למיניוואן ושיש מקום ל-7','Проверить парковку для минивэна и что вмещает 7','Check parking for the minivan and that it sleeps 7')]},
 '4|Chisun Grand Takayama':{
  rp:[B('100 מ׳ מהמרכז','100 м от центра','100 m from downtown')],
  gc:[B('לבדוק חניה למיניוואן','Проверить парковку для минивэна','Check parking for the minivan')]},
 '4|Wat Hotel & Spa Hida Takayama':{
  rp:[B('0.5 ק״מ מהמרכז','0,5 км от центра','0.5 km from downtown')],
  gp:[B('ספא','Спа','Spa')],
  gc:[B('אין ערך מוסף ברור לשני לילות בעיר','Нет явной пользы за две ночи в городе','No clear added value for two nights in town')]},

 /* ----- Fuji / Kawaguchiko, days 14–16 (rental minivan) [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '5|Habitacion Cottage Suzu':{
  rp:[B('400 מ׳ מהמרכז','400 м от центра','400 m from downtown')],
  gp:[B('חניה למיניוואן, ואפשר לשכן 7 (דירה ווילה)','Парковка для минивэна, можно разместить 7 (квартира и вилла)','Parking for the minivan, and it can sleep 7 (an apartment and a villa)')]},
 '5|宝栄villas house A棟B棟':{
  rp:[B('1.2 ק״מ מהמרכז','1,2 км от центра','1.2 km from downtown')],
  gp:[B('שני בניינים (A ו-B) — מתאים לקבוצה של 7 שמתחלקת לשני בתים','Два здания (A и B) — подходит группе из 7, разделившейся на два дома','Two buildings (A and B) — suits 7 splitting across two houses')]},
 '5|Retreat Camp Mahoroba':{
  rp:[B('נוף ל-Fuji בשקיעה, קל להגיע עם המיניוואן','Вид на Фудзи на закате, легко добраться на минивэне','Fuji views at sunset, easy with the minivan')],
  rc:[B('4.9 ק״מ מהמרכז, מבודד','4,9 км от центра, уединённое место','4.9 km from downtown, remote')],
  gp:[B('סגנון קמפינג/גלמפינג','Стиль кемпинга/глэмпинга','Camping/glamping style')]},
 '5|インザ富士 (In the Fuji)':{
  rp:[B('קרוב יותר לפארק Arakurayama Sengen / Chureito (אופציונלי ביום 16)','Ближе к парку Аракурадзяма Сэнгэн / Чуреито (вариант на день 16)','Closer to Arakurayama Sengen Park / Chureito (optional day 16)')],
  rc:[B('עיר אחרת (Fujiyoshida) — רחוק יותר מהאגם ומהרכבל','Другой город (Fujiyoshida) — дальше от озера и канатной дороги','A different town (Fujiyoshida) — farther from the lake and ropeway')],
  gp:[B('נוף ל-Fuji לפי התמונות','Вид на Фудзи по фото','Fuji views in the photos')]},

 /* ----- Tokyo, days 17–20 (final hotel; Skyliner from Ueno on day 21) [day numbers = Plan B / base arrays; Plan A numbering differs] ----- */
 '6|新御徒町駅徒歩3分 ZAITO Tokyo Okachimachi Hotel':{
  rp:[B('Ueno ברגל ל-Skyliner לנריטה (~41 דק׳)','Уэно пешком до Skyliner в Нариту (~41 мин)','Ueno on foot for the Skyliner to Narita (~41 min)'),B('Akihabara ו-Ueno קרובים ליום 18','Акихабара и Уэно рядом для дня 18','Akihabara and Ueno close for day 18'),B('תחנת Tokyo ליום 19','Станция Tokyo для дня 19','Tokyo Station for day 19')],
  gc:[B('לוודא שיש מקום ל-7','Проверить, что вмещает 7','Check it sleeps 7')]},
 '6|Hotel Resol Stay Akihabara':{
  rp:[B('על מסלול יום 18 (Ueno ו-Akihabara)','На маршруте дня 18 (Уэно и Акихабара)','On the day-18 route (Ueno and Akihabara)'),B('קרוב לארמון ול-Ginza (יום 19); Skyliner דרך Ueno','Рядом с дворцом и Гинзой (день 19); Skyliner через Уэно','Close to the Palace and Ginza (day 19); Skyliner via Ueno')]},
 '6|Section L Tsukiji':{
  rp:[B('Ginza ברגל (יום 19)','Гинза пешком (день 19)','Ginza on foot (day 19)'),B('קו Hibiya ישיר ל-Akihabara ול-Ueno (יום 18)','Прямая линия Hibiya до Акихабары и Уэно (день 18)','Direct Hibiya line to Akihabara and Ueno (day 18)')],
  rc:[B('לנריטה דרך Ueno או Tokyo (החלפה)','В Нариту через Уэно или Tokyo (с пересадкой)','To Narita via Ueno or Tokyo (a change)')]},
 '6|Hotel Tomos Asakusa':{
  rp:[B('Ueno ו-Akihabara בנסיעה קצרה','Уэно и Акихабара — недалеко','Ueno and Akihabara a short ride away')],
  rc:[B('Asakusa לא במסלול ימים 17–19','Асакуса не входит в маршрут дней 17–19','Asakusa is not on the day 17–19 route')]},
 '6|Section L Akihabara':{
  rp:[B('על מסלול יום 18','На маршруте дня 18','On the day-18 route'),B('קרוב לתחנת Tokyo ולארמון (יום 19)','Рядом со станцией Tokyo и дворцом (день 19)','Close to Tokyo Station and the Palace (day 19)')]},
 '6|Section L Shimbashi West':{
  rp:[B('מרכזי ל-Ginza ול-Tokyo (יום 19)','В центре для Гинзы и Tokyo (день 19)','Central for Ginza and Tokyo (day 19)')],
  rc:[B('רחוק יותר מ-Ueno והנסיעה לנריטה פחות ישירה','Дальше от Уэно, дорога в Нариту менее прямая','Farther from Ueno and the Narita trip is less direct')]},
 '6|Section L Hamamatsucho':{
  rp:[B('Yamanote ל-Shibuya ול-Ueno','Yamanote до Сибуи и Уэно','Yamanote to Shibuya and Ueno')],
  rc:[B('הנסיעה לנריטה דורשת החלפה — פחות נוח מ-Ueno','В Нариту нужна пересадка — менее удобно, чем из Уэно','Narita needs a change — less convenient than Ueno')]},
 '6|Section L Ginza East':{
  rp:[B('טוב ליום 19 (הארמון ו-Ginza)','Хорошо для дня 19 (дворец и Гинза)','Good for day 19 (Palace and Ginza)'),B('יום 18 בקווי Hibiya/Ginza','День 18 по линиям Hibiya/Ginza','Day 18 by the Hibiya/Ginza lines')]},
 '6|銀座線徒歩9分 松が谷アパート':{
  rp:[B('9 דקות לקו Ginza (Tawaramachi), Ueno קרוב','9 минут до линии Ginza (Tawaramachi), Уэно рядом','9 min to the Ginza line (Tawaramachi), Ueno close')]},
 '6|Stay SAKURA Tokyo Asakusa ART':{
  rp:[B('Asakusa קרוב ל-Ueno בקו Ginza','Асакуса недалеко от Уэно по линии Ginza','Asakusa is close to Ueno on the Ginza line')]},
 '6|Vacances Skytree Plaza':{
  rc:[B('8.1 ק״מ מהמרכז; Skytree לא במסלול החלק הזה — מתאים פחות','8,1 км от центра; Skytree не в этой части маршрута — подходит хуже','8.1 km out; Skytree is not on this part of the route, so it fits less well')]},

 /* ----- Nagoya plan ----- */
 '3|Oyadoya Kurokawa':{
  rp:[B('1.9 ק״מ מהמרכז','1,9 км от центра','1.9 km from downtown')],
  gp:[B('הוזמן ל-3 לילות','Забронирован на 3 ночи','Booked for 3 nights')]}
};

/* ----- derived facts + bullets ----- */
const stayKey=(i,name)=>(HOTELS[i]&&HOTELS[i].k!=null?HOTELS[i].k:i)+'|'+name;
function stayFacts(x){
  const en=x.en||'',pm=en.match(/₪([\d,]+)/),rm=en.match(/(\d\.\d)\s*\(([\d,]+)\)/);
  return{price:pm?+pm[1].replace(/,/g,''):null,rating:rm?+rm[1]:null,reviews:rm?+rm[2].replace(/,/g,''):null,
    free:/free cancellation/i.test(en)?'full':/free-cancellation option/i.test(en)?'opt':null};
}
const STAY_AUTO={
 top:{he:'דירוג גבוה במיוחד',ru:'Очень высокий рейтинг',en:'Top rating'},
 many:{he:'הרבה ביקורות',ru:'Много отзывов',en:'Many reviews'},
 cheap:{he:'הזול ביותר בעיר',ru:'Самый дешёвый в городе',en:'Cheapest in this city'},
 fc:{he:'ביטול חינם',ru:'Бесплатная отмена',en:'Free cancellation'},
 fco:{he:'קיימת אפשרות לביטול חינם',ru:'Есть вариант с бесплатной отменой',en:'Free-cancellation option available'},
 low:{he:'מהדירוגים הנמוכים ברשימה',ru:'Один из самых низких рейтингов в списке',en:'Among the lowest ratings on the list'},
 few:{he:'מעט ביקורות בלבד',ru:'Всего несколько отзывов',en:'Only a few reviews'},
 dear:{he:'היקר ביותר בעיר',ru:'Самый дорогий в городе',en:'Priciest in this city'}
};
function stayBullets(i,h,all){
  const key=stayKey(i,h.name),pc=PC[key]||{},f=stayFacts(h.x);
  const prices=all.map(o=>o.f.price).filter(p=>p!=null),min=Math.min(...prices),max=Math.max(...prices);
  const a=k=>STAY_AUTO[k],mk=(k,suf)=>{const o=a(k);return{he:o.he+(suf||''),ru:o.ru+(suf||''),en:o.en+(suf||'')}};
  const gp=[],gc=[];
  if(f.rating!=null&&f.rating>=9.5)gp.push(mk('top',' ('+f.rating+')'));
  if(f.reviews>=1500)gp.push(mk('many',' ('+f.reviews.toLocaleString('en')+')'));
  if(prices.length>1&&f.price===min)gp.push(a('cheap'));
  if(f.free==='full')gp.push(a('fc'));else if(f.free==='opt')gp.push(a('fco'));
  if(f.rating!=null&&f.rating<=8.8)gc.push(mk('low',' ('+f.rating+')'));
  if(f.reviews!=null&&f.reviews<100)gc.push(mk('few',' ('+f.reviews+')'));
  if(prices.length>1&&f.price===max)gc.push(a('dear'));
  return{rp:pc.rp||[],rc:pc.rc||[],gp:[...(pc.gp||[]),...gp],gc:[...(pc.gc||[]),...gc],f};
}
