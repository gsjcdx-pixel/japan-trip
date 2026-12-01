/* ---------- DATA (he / ru / en) ---------- */
const LOC={he:'he-IL',ru:'ru-RU',en:'en-GB'};
const TRIP_START_UTC=Date.UTC(2027,8,30,12,50); // Thu 30 Sep 2027 15:50 Israel time (UTC+3)

const PEOPLE={
  evgeny:{n:{he:'יבגני סרברינסקי',ru:'Евгений Серебрянский',en:'Evgeny Serebryansky'},s:{he:'יבגני',ru:'Евгений',en:'Evgeny'},age:'68',bk:'REDACTED'},
  inessa:{n:{he:'אינסה סרברינסקי',ru:'Инесса Серебрянская',en:'Inessa Serebryansky'},s:{he:'אינסה',ru:'Инесса',en:'Inessa'},age:'68',bk:'REDACTED'},
  alon:{n:{he:'אלון חן טל',ru:'Алон Хен Таль',en:'Alon Chen Tal'},s:{he:'אלון',ru:'Алон',en:'Alon'},age:'13',bk:'REDACTED'},
  shahar:{n:{he:'שחר טל',ru:'Шахар Таль',en:'Shahar Tal'},s:{he:'שחר',ru:'Шахар',en:'Shahar'},age:'46',bk:'REDACTED'},
  alina:{n:{he:'אלינה טל',ru:'Алина Таль',en:'Alina Tal'},s:{he:'אלינה',ru:'Алина',en:'Alina'},age:'44',bk:'REDACTED'},
  liam:{n:{he:'ליאם אושרי טל',ru:'Лиам Ошри Таль',en:'Liam Oshri Tal'},s:{he:'ליאם',ru:'Лиам',en:'Liam'},age:'17',bk:'REDACTED'},
  liron:{n:{he:'לירון לני טל',ru:'Лирон Ленни Таль',en:'Liron Lenny Tal'},s:{he:'לירון',ru:'Лирон',en:'Liron'},age:'5',bk:'REDACTED'}
};
const ORDER=['evgeny','inessa','alon','shahar','alina','liam','liron'];
const BOOKINGS=[{code:'REDACTED',who:['evgeny','inessa','alon']},{code:'REDACTED',who:['shahar','alina','liam','liron']}];

const AP={
  TLV:{he:'תל אביב',ru:'Тель-Авив',en:'Tel Aviv'},
  ADD:{he:'אדיס אבבה',ru:'Аддис-Абеба',en:'Addis Ababa'},
  ICN:{he:'סיאול אינצ׳ון',ru:'Сеул Инчхон',en:'Seoul Incheon'},
  NRT:{he:'טוקיו נריטה',ru:'Токио Нарита',en:'Tokyo Narita'}
};
const S=(a,b,c,d,e,f,g)=>({evgeny:a,inessa:b,alon:c,shahar:d,alina:e,liam:f,liron:g});
const LEGS=[
 {id:1,dir:'out',f:'ET 449',from:'TLV',to:'ADD',d1:[2027,8,30],t1:'15:50',d2:[2027,8,30],t2:'21:05',dur:'5h 15m',term:['—','—'],seats:S('21C','21J','26B','26A','27C','27B','27A'),lay:'1h 30m'},
 {id:2,dir:'out',f:'ET 672',from:'ADD',to:'ICN',d1:[2027,8,30],t1:'22:35',d2:[2027,9,1],t2:'16:00',dur:'11h 25m',term:['T2','T1'],seats:S('49J','49H','49F','49B','49C','49D','49A'),lay:'1h 15m'},
 {id:3,dir:'out',f:'ET 672',from:'ICN',to:'NRT',d1:[2027,9,1],t1:'17:15',d2:[2027,9,1],t2:'19:40',dur:'2h 25m',term:['T1','T1'],seats:S('49J','49H','49F','49B','49C','49D','49A')},
 {id:4,dir:'back',f:'ET 673',from:'NRT',to:'ICN',d1:[2027,9,21],t1:'20:40',d2:[2027,9,21],t2:'23:05',dur:'2h 25m',term:['T1','T1'],seats:S('48J','48H','48F','48B','48C','48D','48A'),lay:'1h 15m'},
 {id:5,dir:'back',f:'ET 673',from:'ICN',to:'ADD',d1:[2027,9,22],t1:'00:20',d2:[2027,9,22],t2:'06:55',dur:'12h 35m',term:['T1','T2'],seats:S('48J','48H','48F','48B','48C','48D','48A'),lay:'3h 30m'},
 {id:6,dir:'back',f:'ET 418',from:'ADD',to:'TLV',d1:[2027,9,22],t1:'10:25',d2:[2027,9,22],t2:'14:35',dur:'4h 10m',term:['—','T3'],seats:S('30J','30K','31L','21B','31J','31K','21A')}
];

const CITY={
  tokyo:{n:{he:'טוקיו',ru:'Токио',en:'Tokyo'}},
  kyoto:{n:{he:'קיוטו',ru:'Киото',en:'Kyoto'}},
  osaka:{n:{he:'אוסקה',ru:'Осака',en:'Osaka'}},
  kanazawa:{n:{he:'קאנאזאווה',ru:'Каназава',en:'Kanazawa'}},
  takayama:{n:{he:'טקאיאמה',ru:'Такаяма',en:'Takayama'}},
  fuji:{n:{he:'קאוואגוצ׳יקו',ru:'Кавагутико',en:'Kawaguchiko'}}
};
const ROUTE=[['tokyo',3],['kyoto',4],['osaka',2],['kanazawa',2],['takayama',2],['fuji',3],['tokyo',4]];

const D=(day,city,he,ru,en,xh,xr,xe,upd)=>({day,city,t:{he:he[0],ru:ru[0],en:en[0]},x:{he:he[1],ru:ru[1],en:en[1]},upd});
const DAYS=[
 D(1,'tokyo',['נוחתים בטוקיו',"נוחתים בנריטה ב-19:40. נוסעים לטוקיו ברכבת Narita Express (N'EX) או באוטובוס Airport Limousine (כ-60–90 דקות), נכנסים ל-MIMARU Tokyo Shinjuku West וישנים מוקדם."],['Прилёт в Токио',"Прилёт в Нарита в 19:40. До Токио — на Narita Express (N'EX) или автобусе Airport Limousine (около 60–90 мин), заселение в MIMARU Tokyo Shinjuku West и ранний отбой."],['Landing in Tokyo',"Land at Narita at 19:40. Take the Narita Express (N'EX) or the Airport Limousine Bus (~60–90 min) into Tokyo, check in to MIMARU Tokyo Shinjuku West and go to bed early."]),
 D(2,'tokyo',['סנסו-ג׳י וסקייטרי','הליכה מוקדמת ושטוחה במקדש Senso-ji וברחוב Nakamise-dori, ואז Tokyo Solamachi ו-Tokyo Skytree לנוף פנורמי וארוחת צהריים מקורה.'],['Сенсо-дзи и Скайтри','Ранняя спокойная прогулка по храму Senso-ji и улице Nakamise-dori (ровная мостовая), затем Tokyo Solamachi и Tokyo Skytree — панорамные виды и обед в помещении.'],['Senso-ji & Skytree','An early, flat walk at Senso-ji Temple and Nakamise-dori, then Tokyo Solamachi and Tokyo Skytree for panoramic views and an indoor lunch.']),
 D(3,'tokyo',['teamLab ואודאיבה','כניסה מוקדמת בשעה קבועה ל-teamLab Planets TOKYO DMM, משם במונורייל Yurikamome לאודאיבה (פסל ה-Unicorn Gundam, טיילת לחוף הים). עד כ-16:00 שולחים 4 מזוודות גדולות לקיוטו בשירות takkyubin.'],['teamLab и Одайба','Ранний вход по билету на определённое время в teamLab Planets TOKYO DMM, затем монорельс Yurikamome до Одайбы (статуя Unicorn Gundam, прогулка по набережной). Около 16:00 отправить 4 основных чемодана в Киото службой такюбин.'],['teamLab & Odaiba','Early timed entry to teamLab Planets TOKYO DMM, then the Yurikamome monorail to Odaiba (Unicorn Gundam statue, seaside walk). Ship 4 main suitcases to Kyoto by takkyubin by ~16:00.']),
 D(4,'kyoto',['שינקנסן לקיוטו','שינקנסן Tokaido מטוקיו לקיוטו (כ-2 שעות ו-15 דקות; כדאי להזמין מושבים D ו-E בצד ימין לנוף להר פוג׳י). צ׳ק-אין ב-MIMARU Kyoto Shinmachi Sanjo, ואז טיול בשוק Nishiki ובנהר Kamogawa.'],['Синкансэн в Киото','Токайдо-синкансэн Токио → Киото (около 2 ч 15 мин; бронируйте места D и E справа — вид на Фудзи). Заселение в MIMARU Kyoto Shinmachi Sanjo, прогулка по рынку Nishiki и вдоль реки Камо.'],['Shinkansen to Kyoto','Tokaido Shinkansen Tokyo → Kyoto (~2h 15m; reserve seats D & E on the right side for Mt. Fuji views). Check in at MIMARU Kyoto Shinmachi Sanjo, then stroll Nishiki Market and the Kamogawa River.']),
 D(5,'kyoto',['ארשיימה','הליכה מוקדמת ושטוחה ביער הבמבוק של Arashiyama, בגן Tenryu-ji ובגשר Togetsukyo, ואחר הצהריים הפסקת מנוחה.'],['Арасияма','Ранняя ровная прогулка по бамбуковой роще Arashiyama, саду Tenryu-ji и мосту Togetsukyo, затем отдых во второй половине дня.'],['Arashiyama','Early flat walk through the Arashiyama Bamboo Forest, Tenryu-ji Garden and Togetsukyo Bridge, then an afternoon rest break.']),
 D(6,'kyoto',['פושימי אינארי וקיומיזו-דרה','ביקור מוקדם ב-Fushimi Inari Taisha — הולכים רק במנהרות ה-torii התחתונות וחוזרים לפני העלייה התלולה. במונית עולים ל-Kiyomizu-dera ואז יורדים ברגל דרך Sannenzaka/Ninenzaka ו-Gion.'],['Фусими Инари и Киёмидзу-дэра','Ранний визит в Fushimi Inari Taisha — только нижние тоннели тории, разворот до крутого подъёма. На такси вверх к Kiyomizu-dera, затем пешком вниз по Sannenzaka/Ninenzaka и через Gion.'],['Fushimi Inari & Kiyomizu-dera','Early visit to Fushimi Inari Taisha — walk only the lower torii tunnels and turn back before the steep climb. Taxi uphill to Kiyomizu-dera, then stroll downhill through Sannenzaka/Ninenzaka and Gion.']),
 D(7,'kyoto',['נארה','טיול חצי יום ברכבת לפארק Nara (כ-45 דקות): מאכילים את האיילים שמרכינים ראש ורואים את הבודהה הגדול ב-Todai-ji. עד כ-16:00 שולחים 4 מזוודות גדולות לקאנאזאווה (אספקה ב-10 באוקטובר).'],['Нара','Полдня в парке Nara (поездом около 45 мин): кормим кланяющихся оленей и смотрим на Большого Будду в Todai-ji. Около 16:00 отправить 4 основных чемодана в Каназаву (доставка 10 октября).'],['Nara','Half-day trip by train to Nara Park (~45 min): feed the bowing deer and see the Great Buddha at Todai-ji. By ~16:00 ship 4 main suitcases to Kanazawa (delivery Oct 10).']),
 D(8,'osaka',['אוסקה ודוטונבורי','רכבת קצרה לאוסקה (כ-30 דקות), ואז שוק Kuromon Ichiba או פארק טירת אוסקה. בערב אוכל רחוב ב-Dotonbori.'],['Осака и Дотонбори','Короткая поездка в Осаку (около 30 мин), затем рынок Kuromon Ichiba или парк замка Осаки. Вечером — уличная еда в Dotonbori.'],['Osaka & Dotonbori','Short train to Osaka (~30 min), then Kuromon Ichiba Market or Osaka Castle Park. Street food in Dotonbori in the evening.']),
 D(9,'osaka',['יוניברסל או האקווריום','יום בשני קצבים: Universal Studios Japan (בני נוער ומבוגרים) ו/או אקווריום Kaiyukan באוסקה — הרמפה הספירלית סביב מיכל כריש הלוויתן מתאימה מאוד למבוגרים ולילד בן 5.'],['Universal или аквариум','День в двух темпах: Universal Studios Japan (подростки и взрослые) и/или аквариум Kaiyukan — спиральный пандус вокруг бассейна с китовой акулой отлично подходит старшим и пятилетнему.'],['Universal or the aquarium','A split-pace day: Universal Studios Japan (teens and adults) and/or Osaka Aquarium Kaiyukan — the spiral ramp around the whale shark tank is great for the seniors and the 5-year-old.']),
 D(10,'kanazawa',['רכבת לקאנאזאווה','Thunderbird + שינקנסן Hokuriku מאוסקה לקאנאזאווה (כ-2 שעות ו-15 דקות), ואז שוק Omicho והסמטאות השטוחות של רובע הסמוראים Nagamachi.'],['Поезд в Каназаву','Thunderbird + Hokuriku-синкансэн Осака → Каназава (около 2 ч 15 мин), затем рынок Omicho и ровные улочки квартала самураев Nagamachi.'],['Train to Kanazawa','Thunderbird + Hokuriku Shinkansen Osaka → Kanazawa (~2h 15m), then Omicho Market and the flat lanes of the Nagamachi Samurai District.']),
 D(11,'kanazawa',['קנרוקו-אן והיגאשי צ׳איה','טיול בגן Kenroku-en ובפארק טירת Kanazawa, ואז רובע Higashi Chaya לגלידה עם עלי זהב.'],['Кэнроку-эн и Хигаси-тяя','Прогулка по саду Kenroku-en и парку замка Kanazawa, затем квартал Higashi Chaya — мороженое с золотым листом.'],['Kenroku-en & Higashi Chaya','Stroll Kenroku-en Garden and Kanazawa Castle Park, then Higashi Chaya District for gold-leaf ice cream.']),
 D(12,'takayama',['יום הרכב: שירקאווה-גו וטקאיאמה','אוספים את המיניוואן בן 8 המושבים בתחנת Kanazawa, נוסעים כשעה ל-Shirakawa-go (הסעה לנקודת התצפית Shiroyama), ועוד כשעה ל-Takayama וצ׳ק-אין ב-Residence Hotel Takayama Station.'],['День с минивэном: Сиракава-го и Такаяма','Забираем 8-местный минивэн на станции Kanazawa, едем около часа в Shirakawa-go (шаттл к смотровой Shiroyama), затем ещё около часа до Takayama и заселение в Residence Hotel Takayama Station.'],['Minivan day: Shirakawa-go & Takayama','Pick up the 8-seat minivan at Kanazawa Station, drive ~1h to Shirakawa-go (shuttle to Shiroyama Viewpoint), then ~1h on to Takayama and check in to Residence Hotel Takayama Station.']),
 D(13,'takayama',['טקאיאמה העתיקה','שוק הבוקר Miyagawa, הרחובות העתיקים מעץ של Sanmachi Suji, ואז Takayama Jinya או כפר העם Hida no Sato.'],['Старая Такаяма','Утренний рынок Miyagawa, деревянные улочки Sanmachi Suji, затем Takayama Jinya или музей-деревня Hida no Sato.'],['Old Takayama','Miyagawa Morning Market, the wooden streets of Sanmachi Suji, then Takayama Jinya or the Hida no Sato Folk Village.']),
 D(14,'fuji',['נסיעה לאגם קאוואגוצ׳י','נסיעה נופית מ-Takayama לאגם Kawaguchi / Fujikawaguchiko (כ-3.5–4 שעות דרך Matsumoto וכביש Chuo), ושקיעה על שפת האגם.'],['Дорога к озеру Кавагутико','Живописная дорога Takayama → озеро Kawaguchi / Fujikawaguchiko (около 3,5–4 ч через Matsumoto и скоростную трассу Chuo), закат на берегу озера.'],['Drive to Lake Kawaguchi','Scenic drive Takayama → Lake Kawaguchi / Fujikawaguchiko (~3.5–4h via Matsumoto and the Chuo Expressway), then sunset by the lake.']),
 D(15,'fuji',['נופי פוג׳י ושייט באגם','בבוקר רכבל Mt. Fuji Panoramic ושייט באגם, ואז פארק Oishi או Iyashi no Sato Nenba.'],['Виды на Фудзи и круиз по озеру','Утром — канатная дорога Mt. Fuji Panoramic и круиз по озеру, затем парк Oishi или Iyashi no Sato Nenba.'],['Fuji views & lake cruise','Morning Mt. Fuji Panoramic Ropeway and a lake cruise, then Oishi Park or Iyashi no Sato Nenba.']),
 D(16,'fuji',['אושינו האקאי','הליכה שטוחה ליד בריכות המעיינות של Oshino Hakkai (אופציונלי: פארק Arakurayama Sengen / פגודת Chureito לבני נוער ומבוגרים). עד כ-16:00 שולחים 3–4 מזוודות גדולות למלון האחרון בטוקיו.'],['Осино-хаккай','Ровная прогулка у прудов Oshino Hakkai (по желанию — парк Arakurayama Sengen / пагода Chureito для подростков и взрослых). Около 16:00 отправить 3–4 основных чемодана в последний отель в Токио.'],['Oshino Hakkai','A flat walk at the Oshino Hakkai spring ponds (optional Arakurayama Sengen Park / Chureito Pagoda for teens and adults). Ship 3–4 main suitcases to the final Tokyo hotel by ~16:00.']),
 D(17,'tokyo',['חוזרים לטוקיו','מחזירים את המיניוואן ליד Kawaguchiko, Mishima או Odawara (או בנקודה בטוקיו), עוברים לטוקיו, ואז Shibuya Crossing, Shibuya Sky בשקיעה או Meiji Jingu.'],['Возвращение в Токио','Сдаём минивэн рядом с Kawaguchiko, Mishima или Odawara (или в Токио), добираемся до Токио, затем Shibuya Crossing, Shibuya Sky на закате или Meiji Jingu.'],['Back to Tokyo','Return the minivan near Kawaguchiko, Mishima or Odawara (or at a Tokyo hub), transfer to Tokyo, then Shibuya Crossing, Shibuya Sky at sunset, or Meiji Jingu.']),
 D(18,'tokyo',['אואנו ואקיהברה','פארק Ueno / גן החיות של Ueno, ואז משחקיות וחנויות אנימה ב-Akihabara.'],['Уэно и Акихабара','Парк Ueno / зоопарк Ueno, затем игровые автоматы и аниме-магазины в Akihabara.'],['Ueno & Akihabara','Ueno Park / Ueno Zoo, then Akihabara arcades and anime shops.']),
 D(19,'tokyo',['גני הארמון וגינזה','גני הארמון הקיסרי המזרחיים, ואז אולמות האוכל (depachika) בגינזה או שינג׳וקו. אופציונלי: לשלוח מזוודות לשדה התעופה נריטה כבר בבוקר (לפחות יומיים לפני הטיסה).'],['Сады дворца и Гинза','Восточные сады Императорского дворца, затем фуд-холлы depachika в Гинзе или Синдзюку. По желанию: отправить чемоданы в аэропорт Нарита сегодня утром (не позднее чем за 2 дня до рейса).'],['Palace gardens & Ginza','Imperial Palace East Gardens, then the Ginza depachika food halls or Shinjuku. Optional: ship suitcases to Narita Airport this morning (at least 2 days before the flight).']),
 D(20,'tokyo',['קניות אחרונות ואריזה','קניות אחרונות בקלילות ואריזה, בקרבת המלון.'],['Последние покупки и сборы','Неспешные последние покупки и сборы недалеко от отеля.'],['Last shopping & packing','Light final shopping and packing, staying close to the hotel.']),
 D(21,'tokyo',['יום הטיסה (המראה ב-20:40)','עושים צ׳ק-אאוט ומשאירים את המזוודות במלון. הטיסה ב-20:40, ולכן נשאר יום רגוע בטוקיו. יוצאים לנריטה בסביבות 16:30–17:00 כדי להגיע כ-3 שעות לפני ההמראה.'],['День вылета (рейс в 20:40)','Выселяемся и оставляем багаж в отеле. Рейс в 20:40, поэтому в Токио остаётся спокойный день. Выезжаем в Нарита около 16:30–17:00, чтобы приехать примерно за 3 часа до вылета.'],['Departure day (flight 20:40)','Check out and leave the bags at the hotel. The flight is at 20:40, so there is a relaxed day left in Tokyo. Head to Narita around 16:30–17:00 to arrive about 3 hours before departure.'],0,0,0,true)
];

const O=(n,he,ru,en)=>[n,{he,ru,en}];
const HOTELS=[
 {c:'tokyo',a:[2027,9,1],b:[2027,9,4],n:3,name:'MIMARU Tokyo Shinjuku West',ll:[35.6930,139.6870],x:{he:'סוויטות דירה עם פינת מטבח ופינת אוכל',ru:'Апартаменты с мини-кухней и обеденной зоной',en:'Apartment suites with kitchenettes and dining areas'},
  ox:{he:'חלופות:',ru:'Альтернативы:',en:'Alternatives:'},opts:[
   O('Cocoyo Hotel Otsuka','כמה דקות מתחנת Otsuka בקו Yamanote; סוויטות משפחתיות בקומה העליונה עד 8 אורחים עם מטבחון ומרפסת משותפת, או חדרי טווין מחוברים עם שירותים נפרדים','Несколько минут от станции Otsuka на кольцевой линии Yamanote; семейные люксы на верхнем этаже до 8 гостей с мини-кухней и общей террасой, либо смежные твины с отдельными санузлами','A few minutes from Otsuka Station on the Yamanote loop; top-floor family suites sleep up to 8 with a kitchenette and shared terrace, or book connecting twins with separate bathrooms'),
   O('MIMARU SUITES Tokyo Nihombashi','ליד תחנות Ningyocho ו-Suitengumae, קישור פשוט לתחנת Tokyo ולנתיבי שדה התעופה; סוויטות מרובות חדרי שינה עם פינות מגורים משותפות','Рядом со станциями Ningyocho и Suitengumae, удобно до станции Tokyo и аэропортов; многоспальные сьюты с общей гостиной','Near Ningyocho and Suitengumae stations, easy links to Tokyo Station and airport routes; multi-bedroom suites with shared living areas'),
   O('MIMARU Asakusa Station','קרוב ל-Asakusa, Senso-ji ול-Skytree — נוח לימים הראשונים עם הוותיקים והילד בן 5','Рядом с Асакусой, Сэнсо-дзи и Скайтри — удобно в первые дни со старшими и пятилетним','Close to Asakusa, Senso-ji and Skytree — handy for the first days with the seniors and the 5-year-old'),
   O('MIMARU Asakusa Suites','סניף Suites באזור Asakusa','Филиал Suites в районе Асакусы','Suites branch in the Asakusa area'),
   O('Keio Plaza Hotel Tokyo','מלון גדול עם שירות מלא ב-Nishi-Shinjuku; חדרים מחוברים (Standard Twin ו-Plaza Luxe Twin) — קל לשלב חדרים סמוכים ל-7 אנשים','Большой отель с полным сервисом в Нисис-Синдзюку; смежные номера (Standard Twin и Plaza Luxe Twin) — легко взять соседние номера на 7 человек','Large full-service hotel in Nishi-Shinjuku; connecting rooms (Standard Twin and Plaza Luxe Twin) make it easy to pair adjacent rooms for 7'),
   O('Cerulean Tower Tokyu Hotel','כ-7 דקות הליכה מ-Shibuya Crossing, חדרים מחוברים ונוף פנורמי לעיר — שירות ברמה גבוהה','Около 7 минут пешком от перекрёстка Сибуя, смежные номера и панорамные виды на город — сервис высокого уровня','About 7 min walk from Shibuya Crossing, connecting rooms and panoramic city views — higher-end service')
  ]},
 {c:'kyoto',a:[2027,9,4],b:[2027,9,8],n:4,name:'MIMARU Kyoto Shinmachi Sanjo',ll:[35.0094,135.7597],x:{he:'סוויטות משפחתיות מרובות מיטות במרכז',ru:'Центральные семейные номера с несколькими кроватями',en:'Central multi-bed family suites'},
  ox:{he:'חלופות:',ru:'Альтернативы:',en:'Alternatives:'},opts:[
   O('MIMARU SUITES Kyoto Central','סוויטות עם כמה חדרי שינה (כ-85 מ״ר), 3 דקות הליכה מתחנת Karasuma Oike — הרבה מרחב מגורים והפרדה בין חדרים','Многоспальные сьюты (~85 м²), 3 минуты пешком от станции Karasuma Oike — много места и раздельные спальни','Multi-bedroom suites (~85 m²), 3-min walk from Karasuma Oike Station — generous living space and bedroom separation'),
   O('MIMARU Kyoto Station','2 דקות הליכה מתחנת Kyoto — מינימום סחיבת מזוודות ביום ההגעה/עזיבה וגישה קלה ברכבת ל-Nara ול-Osaka','2 минуты пешком от станции Kyoto — минимум таскания багажа в дни приезда/отъезда, легко доехать до Нары и Осаки','2-min walk from JR Kyoto Station — minimal luggage hauling on arrival/departure days and easy rail to Nara and Osaka'),
   O('MIMARU Kyoto Kawaramachi Gojo','3 דקות הליכה מתחנת Kiyomizu-gojo ליד נהר Kamo, קרוב ל-Kiyomizu-dera ול-Gion, עם פינת משחקים לילדים בקומה הראשונה','3 минуты пешком от станции Kiyomizu-gojo у реки Камо, рядом с Киёмидзу-дэра и Гионом, детская игровая зона на первом этаже','3-min walk from Kiyomizu-gojo Station by the Kamo River, near Kiyomizu-dera and Gion, with a first-floor kids’ play area'),
   O('HOTEL MASTAY Jingumichi','4 דקות הליכה מתחנת Higashiyama; דירות עד 8 מבוגרים ועוד ילדים מתחת לגיל 6, עם מטבח ומכונת כביסה','4 минуты пешком от станции Higashiyama; апартаменты до 8 взрослых плюс дети до 6 лет, с кухней и стиральной машиной','4-min walk from Higashiyama Station; apartments for up to 8 adults plus children under 6, with kitchen and washing machine'),
   O('KOKO HOTEL Residence Kyoto Nijo Castle','דירות גדולות (עד 8 אורחים) עם מטבח, ליד Karasuma Oike / טירת Nijo','Большие апартаменты (до 8 гостей) с кухней, рядом с Karasuma Oike / замком Нидзё','Large apartment layouts (up to 8 guests) with kitchen facilities near Karasuma Oike / Nijo Castle'),
   O('Righa Royal Hotel Kyoto','מלון מסורתי עם שירות מלא, חדרי טריפל וטווין מחוברים ובריכה מקורה כל השנה (מגיל 3, מתורגלי שירותים) — מקום נעים להירגע','Традиционный отель с полным сервисом, трёхместные и смежные twin-номера, круглогодичный крытый бассейн (с 3 лет, приученные к туалету) — хорошее место отдохнуть','Traditional full-service hotel with triple and connecting twin rooms, plus a year-round indoor pool (guests aged 3+, toilet trained) — a good wind-down spot')
  ]},
 {c:'osaka',a:[2027,9,8],b:[2027,9,10],n:2,name:'MIMARU Osaka Namba Station',ll:[34.6655,135.5030],x:{he:'סוויטות משפחתיות עם שני חדרי שינה ושני שירותים, ל-6–8 אורחים, עם מכונת כביסה/מייבש בחדר — ליד Namba, Kuromon ו-Dotonbori.',ru:'Семейные апартаменты с двумя спальнями и двумя санузлами на 6–8 гостей, со стиральной машиной с сушкой — рядом с Namba, Kuromon и Dotonbori.',en:'Two-bedroom family suites sleeping 6–8 with two restrooms and an in-room washer/dryer — right by Namba, Kuromon and Dotonbori.'},
  ox:{he:'חלופות:',ru:'Альтернативы:',en:'Alternatives:'},opts:[
   O('MIMARU Osaka Namba Station Annex','סניף Annex של אותה רשת','Филиал Annex той же сети','Annex branch of the same chain'),
   O('MIMARU Osaka Shinsaibashi Central','סניף Shinsaibashi Central','Филиал Shinsaibashi Central','Shinsaibashi Central branch'),
   O('Swissotel Nankai Osaka','מעל תחנת Nankai Namba, חדרים מחוברים, בריכה מקורה, ילדים עד 12 אוכלים ארוחת בוקר חינם','Прямо над станцией Nankai Namba, смежные номера, крытый бассейн, дети до 12 лет завтракают бесплатно','Right above Nankai Namba Station, interconnecting rooms, indoor pool, kids 12 and under eat breakfast free'),
   O('Hotel New Otani Osaka','שקט, ליד פארק טירת אוסקה, חדרים גדולים ומחוברים (45–80+ מ״ר)','Тихо, рядом с парком замка Осаки, большие смежные номера (45–80+ м²)','Quiet, beside Osaka Castle Park, large connecting rooms (45–80+ m²)'),
   O('Liber Hotel Osaka','ליד Universal Studios Japan — אם USJ בעדיפות ראשונה','Рядом с Universal Studios Japan — если USJ в приоритете','Right outside Universal Studios Japan — if USJ is the priority'),
   O('Hotel Universal Port','ליד USJ, עם גישה קלה במעבורת/רכבת לאקווריום Kaiyukan','Рядом с USJ, удобно паромом/поездом до аквариума Kaiyukan','Next to USJ, easy ferry/rail access to the Kaiyukan Aquarium')
  ]},
 {c:'kanazawa',a:[2027,9,10],b:[2027,9,12],n:2,name:'The Sanraku Hotel Kanazawa',ll:[36.5775,136.6490],x:{he:'מיקום מרכזי, קרוב ברגל לשוק Omicho, לפארק טירת Kanazawa ול-Kenroku-en',ru:'Центральное расположение, пешком до рынка Omicho, парка замка Kanazawa и Kenroku-en',en:'Central, walkable to Omicho Market, Kanazawa Castle Park and Kenroku-en'}},
 {c:'takayama',a:[2027,9,12],b:[2027,9,14],n:2,name:'Residence Hotel Takayama Station',ll:[36.1393,137.2523],x:{he:'יחידות סוויטה עם מטבחון ליד התחנה, במרחק הליכה מהעיר העתיקה',ru:'Апартаменты с кухней рядом со станцией, пешком до старого города',en:'All-suite units with kitchens by the station, walkable to Old Town'}},
 {c:'fuji',a:[2027,9,14],b:[2027,9,17],n:3,name:'Fuji View Hotel',ll:[35.5015,138.7530],x:{he:'אתר נופש עם גנים מרווחים ונוף לאזור הר פוג׳י — שבילי הליכה רגועים לוותיקים ולילד בן 5',ru:'Курортный отель с просторной территорией и видами на район Фудзи — спокойные прогулки для старших и пятилетнего',en:'Resort with spacious grounds and Mt. Fuji area views — relaxed walking paths for the seniors and the 5-year-old'}},
 {c:'tokyo',a:[2027,9,17],b:[2027,9,21],n:4,name:null,ll:[35.7116,139.7770],opts:[
   O('MIMARU Tokyo Ueno East','סוויטות מחוברות עד 8 אורחים; Keisei Skyliner לנריטה כ-41 דקות','Смежные номера до 8 гостей; Keisei Skyliner до Нариты ~41 мин','Connecting suites up to 8 guests; ~41-min Keisei Skyliner to Narita'),
   O('&Here TOKYO UENO','אזור Ueno','Район Уэно','Ueno area'),
   O('Karaksa Hotel TOKYO STATION','חדרי משפחה מחוברים בתחנת Tokyo','Смежные семейные номера у станции Tokyo','Connecting family rooms at Tokyo Station'),
   O('MIMARU Tokyo Hatchobori','ליד תחנת Tokyo/Ginza; אפשר לשלב עם אוטובוס Yaesu מוקדם או ואן פרטי','Рядом со станциями Tokyo/Ginza; можно сочетать с ранним автобусом Yaesu или частным вэном','Near Tokyo/Ginza stations; pair with the early Yaesu airport bus or a private van'),
   O('MIMARU Tokyo Ginza East','ליד Ginza','Рядом с Гинзой','Near Ginza'),
   O('Narita Tobu Hotel Airport','ליד שדה התעופה: הסעה חינם (5 דקות), חדרים של 50 מ״ר ל-4 — פחות נחוץ כי הטיסה ב-20:40','Рядом с аэропортом: бесплатный шаттл (5 мин), номера 50 м² на 4 — менее актуально, т. к. рейс в 20:40','By the airport: free 5-min shuttle, 50 m² quads — less needed since the flight is at 20:40'),
   O('MIMARU SUITES Tokyo Nihombashi','ליד Ningyocho ו-Suitengumae, קישור קל לתחנת Tokyo ולשדה התעופה; סוויטות מרובות חדרי שינה','Рядом с Ningyocho и Suitengumae, удобно до станции Tokyo и аэропорта; многоспальные сьюты','Near Ningyocho and Suitengumae, easy links to Tokyo Station and the airport; multi-bedroom suites'),
   O('MIMARU Asakusa Station','קרוב ל-Asakusa, Senso-ji ול-Skytree','Рядом с Асакусой, Сэнсо-дзи и Скайтри','Close to Asakusa, Senso-ji and Skytree'),
   O('Hotel Nikko Narita','הסעה של 10 דקות, חדרי משפחה ביפנית — פחות נחוץ כי הטיסה ב-20:40','Шаттл 10 мин, японские семейные номера — менее актуально, т. к. рейс в 20:40','10-min shuttle, Japanese family rooms — less needed since the flight is at 20:40')
 ],x:{he:'המלון האחרון עדיין לא נבחר — אפשרויות:',ru:'Последний отель пока не выбран — варианты:',en:'Final hotel not chosen yet — options:'}}
];

/* budget-friendly alternatives (grouped by stop) */
const STAY_BUDGET=[
 {c:'tokyo',o:[
  O('Monday Apart Premium (Ueno / Akihabara / Nihombashi)','דירות עם מטבח ומכונת כביסה ל-6–7 אורחים, במחירי לילה נמוכים משמעותית מ-MIMARU','Апартаменты с кухней и стиральной машиной на 6–7 гостей, заметно дешевле MIMARU','Apartment-style rooms with kitchens and washers for 6–7 guests, noticeably cheaper than MIMARU'),
  O('Sotetsu Fresa Inn (Ueno-Okachimachi / Higashi-Shinjuku)','רשת תקציבית מודרנית ליד תחנות metro; מזמינים 3 חדרים סמוכים, ילדים צעירים ישנים חינם במיטה משותפת','Современная бюджетная сеть у метро; берём 3 соседних номера, маленькие дети бесплатно на общей кровати','Modern budget chain by subway stations; book 3 adjacent rooms, young kids sharing a bed stay free'),
  O('Super Hotel Premier Tokyo-eki Yaesu Chuo-guchi','מול תחנת Tokyo, עם אמבט חם טבעי ומשקאות קבלת פנים; זוג חדרים מחוברים + טווין אחד','Напротив станции Tokyo, с природным горячим источником и приветственными напитками; пара смежных номеров + один twin','Across from Tokyo Station with a natural hot-spring bath and welcome drinks; a connecting pair + 1 twin'),
  O('Hotel Tavinos Asakusa / Hamamatsucho','מלון תקציבי בנושא מנגה, חדרי טריפל משפחתיים מרווחים ולחם וקפה חינם בבוקר','Бюджетный отель в стиле манги, просторные семейные трёхместные номера, бесплатные хлеб и кофе утром','Manga-themed budget hotel with roomy family triples and free morning bread and coffee')
 ]},
 {c:'kyoto',o:[
  O('Stay Sakura Kyoto (Higashiyama / Nijo / Kyoto Station)','בלוקי דירות משופצים עם מטבחון ומכונת כביסה, בערך חצי ממחיר רשתות הדירות הגדולות. רוב הסניפים עם קבלה וירטואלית — שולחים מזוודות מ-7-Eleven','Обновлённые апарт-блоки с кухней и стиралкой, примерно вдвое дешевле крупных сетей. В большинстве филиалов виртуальная стойка — багаж отправляем из 7-Eleven','Renovated apartment blocks with kitchenettes and washers at roughly half the big chains’ price. Most have a virtual front desk — ship luggage from a nearby 7-Eleven'),
  O('Sotetsu Fresa Inn Kyoto-Hachijoguchi','4 דקות הליכה ממוצא Hachijo של תחנת Kyoto, מול Don Quijote; משתלם עם 3 חדרים רגילים','4 минуты пешком от выхода Hachijo станции Kyoto, напротив Don Quijote; выгодно при 3 стандартных номерах','4-min walk from Kyoto Station’s Hachijo exit, across from Don Quijote; good value with 3 standard rooms'),
  O('Hotel Imagine Kyoto','6 דקות הליכה מתחנת Kyoto, חדרי משפחה/קוואדרופל מעוצבים במחיר סביר','6 минут пешком от станции Kyoto, стильные семейные/четырёхместные номера по разумной цене','6 min on foot from Kyoto Station, stylish family/quad rooms at reasonable prices'),
  O('Hotel Musse Kyoto Shijo Kawaramachi','חדרים מודרניים בסגנון יפני במרכז העיר, כביסה בשכר וארוחת בוקר בופה משתלמת','Современные номера в японском стиле в центре, монетная прачечная и выгодный шведский завтрак','Modern Japanese-style rooms downtown with coin laundry and a good-value breakfast buffet')
 ]},
 {c:'osaka',o:[
  O('Karaksa Hotel Osaka Namba','חדרי משפחה מחוברים עד 7 אורחים (חדר ל-4 מיטות + חדר ל-3 עם מיטות קומתיים), שני שירותים, 5 דקות מ-Dotonbori — מציאה לקבוצה של 7','Смежные семейные номера до 7 гостей (4 кровати + комната с 3 койками), два санузла, 5 минут до Dotonbori — находка для группы из 7','Connecting family rooms sleeping up to 7 (a 4-bed room + a 3-bed bunk room), two bathrooms, 5 min from Dotonbori — a great find for 7'),
  O('APA Hotel & Resort Osaka Namba Ekimae Tower','מחירים נמוכים ל-3 חדרים קומפקטיים (או זוגות טווין מחוברים), דקה מ-JR Namba, עם אמבטיות ציבוריות גדולות','Низкие цены на 3 компактных номера (или смежные твины), минута от JR Namba, большие общественные бани','Low rates for 3 compact rooms (or connecting twins), 1 min from JR Namba, with large public baths on site'),
  O('Hotel Keihan Namba Grande','חדרי משפחה עם מיטות קומתיים ליד Namba Parks וגישה קלה לתחנה','Семейные номера с двухъярусными кроватями у Namba Parks, рядом со станцией','Family rooms with bunk beds near Namba Parks and easy station access')
 ]},
 {c:'kanazawa',o:[
  O('Tokyu Stay Kanazawa','חדרים מרווחים עם מכונת כביסה-מייבש ומיקרוגל, ליד שוק Omicho וטירת Kanazawa','Просторные номера со стирально-сушильной машиной и микроволновкой, рядом с рынком Omicho и замком Kanazawa','Roomy rooms with in-room washer/dryer and microwave, near Omicho Market and Kanazawa Castle'),
  O('HOTEL MYSTAYS PREMIER Kanazawa','5 דקות מתחנת Kanazawa; חדרים רגילים גדולים במיוחד (32+ מ״ר) שמתאימים ל-3–4 אורחים','5 минут от станции Kanazawa; необычно большие стандартные номера (32+ м²) на 3–4 гостей','5 min from Kanazawa Station; unusually large standard rooms (32+ m²) fitting 3–4 guests'),
  O('Dormy Inn Kanazawa Natural Hot Spring','ליד תחנת Kanazawa; מי מעיינות חינם, ארטיק אחרי הרחצה ורמן לילי חינם (Yonaki Soba)','Рядом со станцией Kanazawa; бесплатный онсэн, мороженое после купания и ночной рамен (Yonaki Soba)','Beside Kanazawa Station; free hot spring, ice pops after bathing and free late-night ramen (Yonaki Soba)')
 ]},
 {c:'takayama',o:[
  O('Super Hotel Hida Takayama','חדרים נקיים וזולים 3 דקות מתחנת Takayama, עם אמבט חם טבעי וארוחת בוקר חינם','Чистые недорогие номера в 3 минутах от станции Takayama, с природной баней и бесплатным завтраком','Clean, affordable rooms 3 min from Takayama Station with a hot-spring bath and free breakfast'),
  O('Country Hotel Takayama','מול תחנת Takayama עם FamilyMart בקומת הכניסה; פשוט, אמין ותקציבי ל-3 חדרים','Напротив станции Takayama, на первом этаже FamilyMart; просто, надёжно и бюджетно на 3 номера','Opposite Takayama Station with a FamilyMart downstairs; simple, reliable and budget-priced for 3 rooms'),
  O('fav HIDA TAKAYAMA','דירות מודרניות עם חדרי משפחה וקומתיים עד 6 אורחים ומטבחון, זול בהרבה מריוקאן','Современные апарт-номера с двухъярусными кроватями до 6 гостей и мини-кухней, гораздо дешевле рёкана','Modern apartment-style bunk-bed family rooms for up to 6 with kitchenettes, far cheaper than a ryokan')
 ]},
 {c:'fuji',o:[
  O('Toyoko Inn Fuji Kawaguchiko Ohashi','חדרי עסקים נקיים (3 חדרים), ארוחת בוקר חינם, חניה חינם לרכב השכור ונוף לפוג׳י מהקומות העליונות','Чистые бизнес-номера (3 номера), бесплатный завтрак, бесплатная парковка для арендованного минивэна и вид на Фудзи с верхних этажей','Clean business rooms (book 3), free breakfast, free parking for the rental minivan and Fuji views from upper floors'),
  O('HOTEL MYSTAYS Fuji Onsen Resort','ערך טוב: נוף לפוג׳י מהקומה העליונה, אמבט חם גדול, חניה חינם וחדרי משפחה מרווחים','Хорошее соотношение цены и качества: вид на Фудзи с верхнего этажа, большая баня, бесплатная парковка, просторные семейные номера','Good value: top-floor Fuji views, a large hot-spring bath, free parking and roomy family rooms'),
  O('Tabist Cottage & Glamping / Kawaguchiko vacation rentals','כיוון שיש רכב שכור: בית נופש עם 2–3 חדרי שינה וחניה, לרוב זול מ-3 חדרי מלון, עם סלון ומטבח לכולם','Раз есть арендованная машина: дом на 2–3 спальни с парковкой часто дешевле 3 гостиничных номеров, с гостиной и кухней','With the rental minivan: a 2–3 bedroom house with parking often costs less than 3 hotel rooms, plus a living room and kitchen')
 ]},
 {c:'tokyo',h:{he:'נריטה (לילה אחרון, אופציונלי)',ru:'Нарита (последняя ночь, по желанию)',en:'Narita (last night, optional)'},o:[
  O('Toyoko Inn Narita Airport Honkan / Shinkan','זול מאוד (לרוב כ-50–70$ לחדר), הסעה חינם לשדה וארוחת בוקר חינם. הטיסה ב-20:40, ולכן זה נחוץ רק אם רוצים לילה ליד השדה','Очень дёшево (обычно ~50–70 $ за номер), бесплатный шаттл в аэропорт и завтрак. Рейс в 20:40, так что нужно, только если хотите ночь у аэропорта','Very cheap (often ~$50–70 a room), free airport shuttle and breakfast. The flight is at 20:40, so only worth it if you want a night by the airport')
 ]}
];
const STAY_TIPS=[
 {t:{he:'שינה משותפת (Soine)',ru:'Совместный сон (Soine)',en:'Child bed-sharing (Soine)'},x:{he:'ברוב רשתות העסקים (Toyoko Inn, Dormy Inn, Sotetsu Fresa, Super Hotel) ילד בן 5 ומטה ישן חינם במיטה של מבוגר — משלמים על 6 אורחים במקום 7.',ru:'В большинстве бизнес-сетей (Toyoko Inn, Dormy Inn, Sotetsu Fresa, Super Hotel) ребёнок до 5 лет спит бесплатно на кровати взрослого — платите за 6 гостей вместо 7.',en:'Most business chains (Toyoko Inn, Dormy Inn, Sotetsu Fresa, Super Hotel) let a child aged 5 and under share an adult’s bed free — you pay for 6 guests, not 7.'}},
 {t:{he:'3 חדרי טווין או סוויטה אחת?',ru:'3 твина или один сьют?',en:'3 twins or 1 big suite?'},x:{he:'כדאי להשוות. שלושה חדרי טווין ברשת כמו Mystays או Sotetsu Fresa מסתכמים לרוב ב-32,000–45,000 ¥ ללילה ל-7 אנשים, וגם מקבלים 3 חדרי רחצה נפרדים.',ru:'Стоит сравнить. Три твина в сети вроде Mystays или Sotetsu Fresa обычно выходят в 32 000–45 000 ¥ за ночь на 7 человек, плюс три отдельных санузла.',en:'Worth comparing. Three twins at a chain like Mystays or Sotetsu Fresa often total ¥32,000–45,000 a night for all 7, plus 3 separate bathrooms.'}},
 {t:{he:'ארוחת בוקר וכביסה חינם',ru:'Бесплатные завтрак и стирка',en:'Free breakfast & laundry'},x:{he:'Toyoko Inn ו-Super Hotel כוללים ארוחת בוקר לכולם, וזה חוסך למשפחה של 7 כ-5,000–7,000 ¥ בבוקר. ברוב הרשתות יש גם כביסה בשכר.',ru:'Toyoko Inn и Super Hotel включают завтрак для всех — семье из 7 это экономит около 5 000–7 000 ¥ за утро. В большинстве сетей есть и монетная прачечная.',en:'Toyoko Inn and Super Hotel include breakfast for everyone, saving a family of 7 roughly ¥5,000–7,000 a morning. Most chains also have coin laundry.'}}
];

const TRANSPORT=[
 {a:{he:'נריטה ← טוקיו',ru:'Нарита → Токио',en:'Narita → Tokyo'},n:{he:'לילות 1–3',ru:'Ночи 1–3',en:'Nights 1–3'},m:{he:'רכבת / אוטובוס שדה',ru:'Поезд / аэропортовый автобус',en:'Train / airport bus'},x:{he:"Narita Express (N'EX) או Airport Limousine Bus (כ-60–90 דקות).",ru:"Narita Express (N'EX) или Airport Limousine Bus (около 60–90 мин).",en:"Narita Express (N'EX) or Airport Limousine Bus (~60–90 min)."}},
 {a:{he:'טוקיו ← קיוטו ← אוסקה ← קאנאזאווה',ru:'Токио → Киото → Осака → Каназава',en:'Tokyo → Kyoto → Osaka → Kanazawa'},n:{he:'לילות 4–11',ru:'Ночи 4–11',en:'Nights 4–11'},m:{he:'רכבות (שינקנסן + אקספרס)',ru:'Поезда (синкансэн + экспресс)',en:'Trains (Shinkansen + express)'},x:{he:'שינקנסן Tokaido (טוקיו–קיוטו), רכבת פרברית (קיוטו–אוסקה), Thunderbird + שינקנסן Hokuriku (אוסקה–קאנאזאווה).',ru:'Токайдо-синкансэн (Токио–Киото), пригородная электричка (Киото–Осака), Thunderbird + Hokuriku-синкансэн (Осака–Каназава).',en:'Tokaido Shinkansen (Tokyo–Kyoto), commuter rail (Kyoto–Osaka), Thunderbird + Hokuriku Shinkansen (Osaka–Kanazawa).'}},
 {a:{he:'קאנאזאווה ← טקאיאמה ← הר פוג׳י',ru:'Каназава → Такаяма → Фудзи',en:'Kanazawa → Takayama → Mt. Fuji'},n:{he:'לילות 12–16',ru:'Ночи 12–16',en:'Nights 12–16'},m:{he:'מיניוואן שכור ל-8 (12–17 באוקטובר)',ru:'Арендованный 8-местный минивэн (12–17 октября)',en:'8-seat rental minivan (Oct 12–17)'},x:{he:'מכסה את Shirakawa-go, Takayama ו-Kawaguchiko מדלת לדלת.',ru:'Покрывает Shirakawa-go, Takayama и Kawaguchiko от двери до двери.',en:'Covers Shirakawa-go, Takayama and Kawaguchiko door to door.'}},
 {a:{he:'החזרת הרכב ← טוקיו ← נריטה',ru:'Сдача авто → Токио → Нарита',en:'Return car → Tokyo → Narita'},n:{he:'לילות 17–20',ru:'Ночи 17–20',en:'Nights 17–20'},m:{he:'רכבת / אוטובוס בין-עירוני / העברה לשדה',ru:'Поезд / междугородний автобус / трансфер',en:'Train / highway bus / airport transfer'},x:{he:'מחזירים את המיניוואן ליד Kawaguchiko/Mishima/Odawara (או בטוקיו) ב-17 באוקטובר, ומסיימים בלי רכב.',ru:'Сдаём минивэн рядом с Kawaguchiko/Mishima/Odawara (или в Токио) 17 октября и дальше обходимся без машины.',en:'Drop the minivan near Kawaguchiko/Mishima/Odawara (or at a Tokyo hub) on Oct 17, then finish car-free.'}}
];

const LUGGAGE=[
 {w:{he:'3 באוק׳ · ~16:00',ru:'3 окт · ~16:00',en:'3 Oct · ~16:00'},x:{he:'טוקיו ← קיוטו: 4 מזוודות; את 2 התיקים הרכים לוקחים בשינקנסן.',ru:'Токио → Киото: 4 чемодана; 2 сумки берём с собой в синкансэн.',en:'Tokyo → Kyoto: 4 suitcases; carry the 2 duffels on the Shinkansen.'}},
 {w:{he:'7 באוק׳ · ~16:00',ru:'7 окт · ~16:00',en:'7 Oct · ~16:00'},x:{he:'קיוטו ← קאנאזאווה לאספקה ב-10 באוקטובר (באוסקה חיים מ-2 התיקים הרכים).',ru:'Киото → Каназава с доставкой 10 октября (в Осаке живём на 2 сумках).',en:'Kyoto → Kanazawa for Oct 10 delivery (live out of the 2 duffels in Osaka).'}},
 {w:{he:'12–16 באוק׳',ru:'12–16 окт',en:'12–16 Oct'},x:{he:'כל 4 המזוודות נוסעות במיניוואן.',ru:'Все 4 чемодана едут в минивэне.',en:'All 4 suitcases ride in the minivan.'}},
 {w:{he:'16 באוק׳ · ~16:00',ru:'16 окт · ~16:00',en:'16 Oct · ~16:00'},x:{he:'Kawaguchiko ← המלון האחרון בטוקיו (3–4 מזוודות).',ru:'Kawaguchiko → последний отель в Токио (3–4 чемодана).',en:'Kawaguchiko → final Tokyo hotel (3–4 suitcases).'}},
 {w:{he:'19 באוק׳ · בבוקר (אופציונלי)',ru:'19 окт · утро (по желанию)',en:'19 Oct · AM (optional)'},x:{he:'טוקיו ← שדה התעופה נריטה (חייבים לשלוח לפחות יומיים לפני הטיסה; הטיסות שלכם יוצאות מטרמינל 1).',ru:'Токио → аэропорт Нарита (отправлять не позднее чем за 2 дня до рейса; ваши рейсы — из терминала 1).',en:'Tokyo → Narita Airport (must ship at least 2 days before the flight; your flights use Terminal 1).'}}
];

const FD=(n,q,he,ru,en)=>({n,q,x:{he,ru,en}});
const FOOD=[
 ['tokyo',[
  FD('Isetan Shinjuku','Isetan Shinjuku food hall Tokyo','מרתף האוכל (depachika)','Фуд-холл в подвале (depachika)','Basement food hall (depachika)'),
  FD('Daimaru Tokyo','Daimaru Tokyo Gransta Tokyo Station','Daimaru/Gransta בתחנת Tokyo','Daimaru/Gransta на станции Tokyo','Daimaru / Gransta at Tokyo Station'),
  FD('Tokyo Solamachi','Tokyo Solamachi','קומות 6–7 — מסעדות ליד Skytree','6–7 этажи — рестораны у Skytree','6F–7F restaurants by Skytree'),
  FD('Aqua City Odaiba','Aqua City Odaiba','מתחמי אוכל באודאיבה','Фуд-корты Одайбы','Odaiba food courts')]],
 ['kyoto',[
  FD('JR Kyoto Isetan','JR Kyoto Isetan food hall','מרתף האוכל בתחנת Kyoto','Фуд-холл на станции Kyoto','Food hall at Kyoto Station'),
  FD('Kyoto Porta','Kyoto Porta','מסעדות מתחת לתחנה','Рестораны под вокзалом','Restaurants under the station'),
  FD('Kyoto Ramen Koji','Kyoto Ramen Koji','רחוב ראמן בקומה 10 של התחנה','Улица рамэна на 10 этаже вокзала','Ramen street on the station’s 10F'),
  FD('Nishiki Market','Nishiki Market Kyoto','שוק האוכל המרכזי של קיוטו','Главный продуктовый рынок Киото','Kyoto’s main food market')]],
 ['osaka',[
  FD('Hankyu Umeda','Hankyu Umeda main store food hall','מרתף האוכל (depachika)','Фуд-холл (depachika)','Food hall (depachika)'),
  FD('Kuromon Ichiba Market','Kuromon Ichiba Market','שוק האוכל של אוסקה','Продуктовый рынок Осаки','Osaka’s food market'),
  FD('Chibo Dotonbori','Chibo Okonomiyaki Dotonbori','אוקונומיאקי ב-Dotonbori','Окономияки в Dotonbori','Okonomiyaki in Dotonbori'),
  FD('Mizuno Dotonbori','Mizuno Okonomiyaki Dotonbori','אוקונומיאקי ב-Dotonbori','Окономияки в Dotonbori','Okonomiyaki in Dotonbori'),
  FD('Dotonbori takoyaki','Takoyaki Dotonbori Osaka','טקויאקי ברחוב','Такояки на улице','Street takoyaki'),
  FD('Universal CityWalk Osaka','Universal CityWalk Osaka','מסעדות ליד USJ','Рестораны у USJ','Restaurants by USJ')]],
 ['kanazawa',[
  FD('Omicho Market','Omicho Market Kanazawa','שוק פירות ים ואוכל','Рынок морепродуктов и еды','Seafood and food market'),
  FD('Mori Mori Sushi','Mori Mori Sushi Kanazawa Forus','סושי — Kanazawa Forus, קומה 6','Суши — Kanazawa Forus, 6 этаж','Sushi — Kanazawa Forus, 6F'),
  FD('Higashi Chaya District','Higashi Chaya District Kanazawa','גלידה עם עלי זהב','Мороженое с золотым листом','Gold-leaf ice cream')]],
 ['takayama',[
  FD('Ajikura Tengoku','Ajikura Tengoku Takayama','יאקינקו בבשר Hida','Якинику из говядины Hida','Hida beef yakiniku'),
  FD('Maruaki','Maruaki Takayama Hida beef','יאקינקו בבשר Hida','Якинику из говядины Hida','Hida beef yakiniku'),
  FD('Miyagawa Morning Market','Miyagawa Morning Market Takayama','שוק בוקר ליד הנהר','Утренний рынок у реки','Riverside morning market')]],
 ['fuji',[
  FD('Houtou Fudou','Houtou Fudou Kawaguchiko','אולמות גדולים עם סירי נודלס מיסו-דלעת','Большие залы, лапша ходо с мисо и тыквой','Large halls serving miso-pumpkin noodle pots'),
  FD('Ogino Supermarket','Ogino supermarket Kawaguchiko','סופרמרקט לארוחות בדירה','Супермаркет для ужинов в номере','Supermarket for in-room dinners')]]
];
const CHAINS=[
 FD('Sushiro','Sushiro Japan','סושי על סרט נע, שולחנות עם טאבלט באנגלית','Суши на ленте, планшет на английском','Conveyor-belt sushi, English tablets'),
 FD('Kura Sushi','Kura Sushi Japan','סושי על סרט נע','Суши на ленте','Conveyor-belt sushi'),
 FD('Hama Sushi','Hama Sushi Japan','סושי על סרט נע','Суши на ленте','Conveyor-belt sushi'),
 FD('Royal Host','Royal Host Japan','מסעדת משפחות','Семейный ресторан','Family restaurant'),
 FD('Ootoya','Ootoya Japan','מסעדת משפחות — ארוחות יפניות','Семейный ресторан — японские сеты','Family restaurant — Japanese set meals')
];

const BUDGET=[
 {k:{he:'לינה (20 לילות)',ru:'Проживание (20 ночей)',en:'Accommodation (20 nights)'},lo:1100000,hi:1550000},
 {k:{he:'אוכל וחטיפים (21 ימים)',ru:'Питание и перекусы (21 день)',en:'Meals & snacks (21 days)'},lo:750000,hi:1000000},
 {k:{he:'שינקנסן, רכבות ותחבורה מקומית',ru:'Синкансэн, поезда и местный транспорт',en:'Shinkansen, trains & local transit'},lo:330000,hi:420000},
 {k:{he:'אטרקציות ו-USJ',ru:'Аттракционы и USJ',en:'Attractions & USJ'},lo:260000,hi:360000},
 {k:{he:'מיניוואן, אגרות ודלק (6 ימים)',ru:'Минивэн, дороги и топливо (6 дней)',en:'Minivan, tolls & fuel (6 days)'},lo:130000,hi:185000},
 {k:{he:'קניות ומרווח ביטחון',ru:'Покупки и запас',en:'Shopping & buffer'},lo:110000,hi:135000},
 {k:{he:'משלוח מזוודות ו-eSIM',ru:'Пересылка багажа и eSIM',en:'Takkyubin shipping & eSIMs'},lo:70000,hi:100000}
];

const CHECKS=[
 {id:'c1',due:'2027-01-31',w:{he:'ינואר 2027 · 9 חודשים לפני',ru:'Январь 2027 · за 9 месяцев',en:'Jan 2027 · 9 months out'},x:{he:'להזמין את כל 20 הלילות — סוויטות דירה / חדרים מחוברים ל-7 אנשים (כולל המלון האחרון בטוקיו, שעדיין לא נבחר).',ru:'Забронировать все 20 ночей — апартаменты / смежные номера на 7 человек (включая последний отель в Токио, который ещё не выбран).',en:'Book all 20 nights of 7-person apartment suites / connecting rooms (including the final Tokyo hotel, which is still to be chosen).'}},
 {id:'c2',due:'2027-03-31',w:{he:'פברואר–מרץ 2027',ru:'Февраль–март 2027',en:'Feb–Mar 2027'},x:{he:'לבדוק מוקדם מחירי מיניוואן ל-8 באתרי השוואה; לפתוח חשבון SmartEX.',ru:'Заранее проверить 8-местные минивэны на агрегаторах; завести аккаунт SmartEX.',en:'Check early 8-seater minivan aggregators; set up a SmartEX account.'}},
 {id:'c3',due:'2027-07-12',w:{he:'~12 ביולי 2027 · 3 חודשים לפני',ru:'~12 июля 2027 · за 3 месяца',en:'~12 Jul 2027 · 3 months out'},x:{he:'להזמין ישירות ב-Toyota Rent a Car מיניוואן ל-8 + מושב ילד + כרטיס ETC.',ru:'Забронировать напрямую в Toyota Rent a Car 8-местный минивэн + детское кресло + карту ETC.',en:'Book the Toyota Rent a Car 8-seater minivan + child seat + ETC card directly.'}},
 {id:'c4',due:'2027-08-09',w:{he:'3–9 באוגוסט 2027',ru:'3–9 августа 2027',en:'3–9 Aug 2027'},x:{he:'להזמין כרטיסים ל-teamLab Planets ול-Universal Studios Japan + Express Pass.',ru:'Купить билеты в teamLab Planets и Universal Studios Japan + Express Pass.',en:'Book teamLab Planets and Universal Studios Japan passes + Express Passes.'}},
 {id:'c5',due:'2027-09-04',w:{he:'4 בספטמבר · 10:00 ביפן (04:00 בישראל)',ru:'4 сентября · 10:00 по Японии (04:00 в Израиле)',en:'4 Sep · 10:00 JST (04:00 Israel)'},x:{he:'מושבי שינקנסן טוקיו ← קיוטו ל-4 באוקטובר (בשתי הזמנות רצופות).',ru:'Места на синкансэн Токио → Киото на 4 октября (двумя подряд бронированиями).',en:'Shinkansen seats Tokyo → Kyoto for 4 Oct (two back-to-back bookings).'}},
 {id:'c6',due:'2027-09-10',w:{he:'10 בספטמבר · 10:00 ביפן',ru:'10 сентября · 10:00 по Японии',en:'10 Sep · 10:00 JST'},x:{he:'מושבי Thunderbird + Hokuriku אוסקה ← קאנאזאווה ל-10 באוקטובר.',ru:'Места Thunderbird + Hokuriku Осака → Каназава на 10 октября.',en:'Thunderbird + Hokuriku seats Osaka → Kanazawa for 10 Oct.'}},
 {id:'c7',due:'2027-09-19',w:{he:'19 בספטמבר · 28 יום לפני',ru:'19 сентября · за 28 дней',en:'19 Sep · 28 days out'},x:{he:'כרטיסי Shibuya Sky לשקיעה ב-17 באוקטובר.',ru:'Билеты в Shibuya Sky на закат 17 октября.',en:'Shibuya Sky sunset tickets for 17 Oct.'}},
 {id:'c8',due:'2027-09-20',w:{he:'ספטמבר 2027',ru:'Сентябрь 2027',en:'Sept 2027'},x:{he:'כל נהג מוציא בישראל (MEMSI) פנקס רישיון בינלאומי IDP לפי אמנת ז׳נבה 1949, עד 12 חודשים לפני הנסיעה.',ru:'Каждому водителю получить в Израиле (MEMSI) бумажное международное водительское удостоверение IDP по Женевской конвенции 1949 г. не ранее чем за 12 месяцев до поездки.',en:'Every driver gets the physical 1949 Geneva IDP booklet in Israel (MEMSI), within 12 months before travel.'}},
 {id:'c9',due:'2027-09-23',w:{he:'שבוע–שבועיים לפני',ru:'За 1–2 недели',en:'1–2 weeks out'},x:{he:'להפעיל eSIM, לטעון Suica/PASMO ל-Apple Wallet, ולמלא Visit Japan Web (קוד QR) ל-7 הנוסעים.',ru:'Активировать eSIM, добавить Suica/PASMO в Apple Wallet и оформить Visit Japan Web (QR-коды) на всех 7 путешественников.',en:'Activate eSIMs, load Apple Wallet Suica/PASMO cards, and complete Visit Japan Web QR codes for all 7 travelers.'}},
 {id:'c10',due:'2027-09-27',w:{he:'3 ימים לפני',ru:'За 3 дня',en:'3 days out'},add:1,x:{he:'לוודא שוב את שעות הטיסות (בכרטיסים כתוב "Please verify flight times prior to departure").',ru:'Ещё раз проверить время рейсов (в билетах: «Please verify flight times prior to departure»).',en:'Re-verify flight times (the tickets say "Please verify flight times prior to departure").'}}
];

/* ----- places per day (lat,lng) for the itinerary maps; hotels come from HOTELS, food from FOOD ----- */
const PL={
 nrt:['Narita Airport',35.7720,140.3929],
 sensoji:['Senso-ji',35.7134,139.7955],skytree:['Tokyo Skytree / Solamachi',35.7101,139.8107],
 teamlab:['teamLab Planets',35.6491,139.7899],gundam:['Unicorn Gundam (DiverCity)',35.6250,139.7753],odaiba:['Odaiba Seaside Park',35.6311,139.7774],
 kyotostn:['Kyoto Station',34.9858,135.7588],nishiki:['Nishiki Market',35.0050,135.7656],kamogawa:['Kamogawa / Shijo Bridge',35.0038,135.7715],
 bamboo:['Arashiyama Bamboo Grove',35.0167,135.6711],tenryuji:['Tenryu-ji',35.0162,135.6729],togetsukyo:['Togetsukyo Bridge',35.0094,135.6775],
 fushimi:['Fushimi Inari Taisha',34.9671,135.7727],kiyomizu:['Kiyomizu-dera',34.9943,135.7844],sannenzaka:['Sannenzaka & Ninenzaka',34.9985,135.7807],gion:['Gion',35.0037,135.7756],
 nara:['Nara Park',34.6851,135.8430],todaiji:['Todai-ji',34.6882,135.8398],
 oscastle:['Osaka Castle Park',34.6872,135.5254],kuromon:['Kuromon Ichiba Market',34.6623,135.5069],doton:['Dotonbori',34.6689,135.5011],
 usj:['Universal Studios Japan',34.6654,135.4323],kaiyukan:['Kaiyukan Aquarium',34.6545,135.4290],
 kanazawastn:['Kanazawa Station',36.5781,136.6478],omicho:['Omicho Market',36.5710,136.6577],nagamachi:['Nagamachi Samurai District',36.5636,136.6508],
 kenroku:['Kenroku-en',36.5624,136.6624],kcastle:['Kanazawa Castle Park',36.5658,136.6594],chaya:['Higashi Chaya District',36.5726,136.6667],
 shirakawa:['Shirakawa-go (Shiroyama viewpoint)',36.2590,136.9055],ogimachi:['Ogimachi village',36.2620,136.9069],
 miyagawa:['Miyagawa Morning Market',36.1445,137.2578],sanmachi:['Sanmachi Suji',36.1409,137.2597],jinya:['Takayama Jinya',36.1398,137.2591],hida:['Hida no Sato',36.1315,137.2357],
 matsumoto:['Matsumoto Castle',36.2386,137.9689],oishi:['Oishi Park (Lake Kawaguchi)',35.5233,138.7465],
 ropeway:['Mt. Fuji Panoramic Ropeway',35.5041,138.7721],iyashi:['Iyashi no Sato Nenba',35.5032,138.6613],
 oshino:['Oshino Hakkai',35.4602,138.8327],chureito:['Arakurayama Sengen Park (Chureito)',35.5005,138.8008],
 shibuya:['Shibuya Crossing',35.6595,139.7005],sky:['Shibuya Sky',35.6583,139.7023],meiji:['Meiji Jingu',35.6748,139.6996],
 ueno:['Ueno Park & Zoo',35.7153,139.7710],akiba:['Akihabara',35.6992,139.7726],
 eastgarden:['Imperial Palace East Gardens',35.6867,139.7574],ginza:['Ginza',35.6695,139.7640],isetan:['Isetan Shinjuku (depachika)',35.6916,139.7043]
};
const DAYPL={1:['nrt'],2:['sensoji','skytree'],3:['teamlab','gundam','odaiba'],4:['kyotostn','nishiki','kamogawa'],5:['bamboo','tenryuji','togetsukyo'],
 6:['fushimi','kiyomizu','sannenzaka','gion'],7:['nara','todaiji'],8:['kuromon','doton','oscastle'],9:['usj','kaiyukan'],
 10:['kanazawastn','omicho','nagamachi'],11:['kenroku','kcastle','chaya'],12:['kanazawastn','shirakawa','ogimachi'],13:['miyagawa','sanmachi','jinya','hida'],
 14:['matsumoto','oishi'],15:['ropeway','iyashi','oishi'],16:['oshino','chureito'],17:['shibuya','sky','meiji'],18:['ueno','akiba'],19:['eastgarden','ginza','isetan'],20:[],21:[]};
const FLL={ // food coordinates, keyed by FOOD item name
 'Isetan Shinjuku':[35.6916,139.7043],'Daimaru Tokyo':[35.6808,139.7685],'Tokyo Solamachi':[35.7101,139.8107],'Aqua City Odaiba':[35.6277,139.7745],
 'JR Kyoto Isetan':[34.9856,135.7587],'Kyoto Porta':[34.9868,135.7586],'Kyoto Ramen Koji':[34.9855,135.7590],'Nishiki Market':[35.0050,135.7646],
 'Hankyu Umeda':[34.7052,135.4988],'Kuromon Ichiba Market':[34.6623,135.5069],'Chibo Dotonbori':[34.6687,135.5018],'Mizuno Dotonbori':[34.6683,135.5013],'Dotonbori takoyaki':[34.6689,135.5006],'Universal CityWalk Osaka':[34.6658,135.4340],
 'Omicho Market':[36.5710,136.6577],'Mori Mori Sushi':[36.5716,136.6547],'Higashi Chaya District':[36.5726,136.6667],
 'Ajikura Tengoku':[36.1415,137.2520],'Maruaki':[36.1420,137.2590],'Miyagawa Morning Market':[36.1445,137.2578],
 'Houtou Fudou':[35.5029,138.7655],'Ogino Supermarket':[35.4985,138.7635]
};

const CTX={ // context labels (stations, districts, landmarks) for the itinerary maps: name,lat,lng
 tokyo:[['Tokyo Station',35.6812,139.7671],['Shinjuku',35.6896,139.7006],['Shibuya',35.6580,139.7016],['Ueno',35.7141,139.7774],['Asakusa',35.7148,139.7967],['Akihabara',35.6984,139.7731],['Ginza',35.6717,139.7640],['Ikebukuro',35.7295,139.7109],['Roppongi',35.6628,139.7314],['Shinagawa',35.6285,139.7387],['Odaiba',35.6270,139.7750],['Oshiage',35.7109,139.8135],['Harajuku',35.6702,139.7027],['Tsukiji',35.6655,139.7707]],
 kyoto:[['Kyoto Station',34.9858,135.7588],['Kawaramachi',35.0039,135.7685],['Gion-Shijo',35.0036,135.7728],['Imperial Palace',35.0254,135.7621],['Nijo Castle',35.0142,135.7482],['Arashiyama',35.0094,135.6786],['Higashiyama',34.9990,135.7800],['Kitano',35.0300,135.7350],['Fushimi',34.9360,135.7600]],
 osaka:[['Osaka Station',34.7025,135.4959],['Namba',34.6659,135.5013],['Shinsaibashi',34.6720,135.5010],['Tennoji',34.6465,135.5140],['Universal City',34.6654,135.4337],['Umeda',34.7050,135.4980],['Osaka Castle',34.6873,135.5262],['Tempozan',34.6545,135.4290],['Nipponbashi',34.6600,135.5057]],
 kanazawa:[['Kanazawa Station',36.5781,136.6478],['Korinbo',36.5617,136.6556],['Kenroku-en',36.5624,136.6624],['Nagamachi',36.5636,136.6508],['Omicho',36.5710,136.6577],['Higashi Chaya',36.5726,136.6667]],
 takayama:[['Takayama Station',36.1397,137.2520],['Miyagawa River',36.1440,137.2590],['Old Town',36.1409,137.2597],['Hida no Sato',36.1315,137.2357]],
 fuji:[['Kawaguchiko Station',35.4986,138.7683],['Lake Kawaguchi',35.5200,138.7650],['Lake Saiko',35.5000,138.6850],['Fujiyoshida',35.4878,138.8035],['Oshino',35.4602,138.8327],['Mt. Fuji',35.3606,138.7274]]
};
