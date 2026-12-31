/* Trip extras: next tasks, day-before card, stay terms, driver and medical cards, lost plan, phone-to-phone sharing.
   Loaded before app.js, so nothing here may call into app.js at load time. */
const E=(he,ru,en)=>({he,ru,en});
const XT={
 next5:E('המשימות הבאות','Ближайшие задачи','Next tasks'),
 allTasks:E('כל המשימות','Все задачи','All tasks'),
 tmr:E('מחר','Завтра','Tomorrow'),
 flight:E('טיסה','Рейс','Flight'),
 travel:E('נסיעה','Переезд','Travel'),
 out:E('צ׳ק-אאוט','Выезд','Check out'),
 inn:E('צ׳ק-אין','Заселение','Check in'),
 bags:E('לארוז הערב, ולבדוק שלא נשאר כלום בחדר בבוקר.','Собрать вещи вечером, утром проверить комнату.','Pack tonight and sweep the rooms in the morning.'),
 ready:E('להכין הערב: דרכונים, כרטיסים / קודי QR, טלפונים טעונים, מזומן.','Приготовить вечером: паспорта, билеты / QR-коды, заряженные телефоны, наличные.','Set out tonight: passports, tickets / QR codes, charged phones, cash.'),
 terms_h:E('ביטולים ותשלומים','Отмена и оплата','Cancellation and payment'),
 terms_n:E('רשום כאן רק מה שידוע מאישורי ההזמנה. את החסר אפשר למלא כאן (נשמר בטלפון הזה ועובר בקישור השיתוף).','Здесь только то, что известно из подтверждений. Остальное можно вписать (хранится на этом телефоне и передаётся по ссылке).','Only what is known from the booking confirmations is listed. Fill in the rest here (kept on this phone, and included in the share link).'),
 tline:E('מה צפוי ומתי','Что и когда','What is due when'),
 price:E('מחיר','Цена','Price'),
 norec:E('לא רשום. לבדוק באישור ההזמנה.','Не записано. Проверьте подтверждение брони.','Not recorded. Check the booking.'),
 fclast:E('היום האחרון לביטול חינם','последний день бесплатной отмены','last day of free cancellation'),
 fcu:E('ביטול חינם עד','Бесплатная отмена до','Free cancellation until'),
 note:E('הערה (תשלום, פיקדון)','Заметка (оплата, депозит)','Note (payment, deposit)'),
 drv_h:E('להראות לנהג','Показать водителю','Show the driver'),
 drv_n:E('לוחצים על "הצגה" ומראים את המסך. אפשר לתקן את הפרטים; התיקון נשמר בטלפון הזה.','Нажмите «Показать» и покажите экран. Данные можно исправить; правка хранится на этом телефоне.','Tap Show and hold up the screen. You can correct the details; corrections are kept on this phone.'),
 show:E('הצגה','Показать','Show'),
 edit:E('עריכה','Изменить','Edit'),
 name:E('שם ביפנית','Название по-японски','Japanese name'),
 addr:E('כתובת','Адрес','Address'),
 phone:E('טלפון','Телефон','Phone'),
 villa:E('הכתובת והטלפון מאישור Booking.com. הכניסה ומקום החניה המדויקים וקבלת המפתח עדיין לא אושרו מול המארח.','Адрес и телефон из подтверждения Booking.com. Точный вход, место парковки и получение ключа ещё не подтверждены хозяином.','Address and phone are from the Booking.com confirmation. The exact entrance, parking spot and key pickup are still to be confirmed with the host.'),
 med_h:E('כרטיס רפואי','Медицинская карточка','Medical cards'),
 med_n:E('נשמר רק בטלפון הזה: לא מתפרסם ולא נכלל בקישור השיתוף. כדאי לכתוב באנגלית.','Хранится только на этом телефоне: не публикуется и не передаётся по ссылке. Лучше писать по-английски.','Stored only on this phone: never published and not included in the share link. Write in English.'),
 doc:E('הצגה לרופא','Показать врачу','Show a doctor'),
 m_al:E('אלרגיות','Аллергии','Allergies'),
 m_co:E('מחלות רקע','Хронические болезни','Conditions'),
 m_md:E('תרופות (שם גנרי ומינון)','Лекарства (МНН и доза)','Medicines (generic name and dose)'),
 m_bl:E('סוג דם','Группа крови','Blood type'),
 m_ec:E('איש קשר לחירום','Контакт на крайний случай','Emergency contact'),
 m_in:E('ביטוח (חברה, פוליסה, טלפון)','Страховка (компания, полис, телефон)','Insurance (company, policy, phone)'),
 med_law:E('תרופות ביפן: אפשר להביא לשימוש אישי תרופות מרשם לעד חודש בלי אישור מראש; ליותר מזה נדרש אישור ייבוא (Yunyu Kakunin-sho). חומרים ממריצים כמו אמפטמין (Adderall) אסורים, ונרקוטיקה דורשת היתר מראש. לבדוק כל תרופה מול שגרירות יפן או משרד הבריאות היפני לפני האריזה.','Лекарства в Японии: рецептурные препараты для себя можно ввезти не более чем на месяц без разрешения; больше — нужно подтверждение ввоза (Yunyu Kakunin-sho). Стимуляторы вроде амфетамина (Adderall) запрещены, наркотические средства требуют разрешения заранее. Проверьте каждое лекарство в посольстве Японии или в Минздраве Японии.','Medicines in Japan: up to one month of prescription medicine for personal use needs no paperwork; more needs an import confirmation (Yunyu Kakunin-sho). Stimulants such as amphetamine (Adderall) are banned, and narcotics need a permit in advance. Check every medicine with the Japanese embassy or health ministry before packing.'),
 lost_h:E('אם מתפצלים או הולכים לאיבוד','Если кто-то потерялся','If someone gets separated'),
 lost_1:E('קובעים נקודת מפגש בכניסה לכל אתר ותחנה. מי שהתנתק נשאר במקום או חוזר אליה.','На входе в каждое место и на станции назначаем точку встречи. Отставший стоит на месте или возвращается к ней.','Agree a meeting spot at every sight and station. Whoever is separated stays put or goes back to it.'),
 lost_2:E('מי שלא עלה לרכבת: יורדים בתחנה הבאה ומחכים על הרציף. מי שנשאר לא זז.','Не успел на поезд: уехавшие выходят на следующей станции и ждут на платформе. Оставшийся ждёт на месте.','Missed train: those on board get off at the next station and wait on the platform. The one left behind stays.'),
 lost_3:E('לילדים (Liron, Liam, Alon) יש בכיס כרטיס או צילום מסך עם המלון וטלפון של הורה.','У детей (Liron, Liam, Alon) в кармане карточка или скриншот с отелем и телефоном родителя.','Each child (Liron, Liam, Alon) carries a card or screenshot with the hotel and a parent’s phone.'),
 walk:E('הליכה: ימי Fushimi Inari + Kiyomizu (יום 9), Nara (יום 10), USJ (יום 5) ו-Harry Potter (יום 18) ארוכים. לסבא, סבתא ו-Liron לקבוע מראש היכן אפשר לפרוש, לשבת ולחכות.','Нагрузка: дни Fushimi Inari + Kiyomizu (9), Nara (10), USJ (5) и Harry Potter (18) длинные. Для бабушки, дедушки и Лирона заранее решите, где можно повернуть назад, сесть и подождать.','Walking load: the Fushimi Inari + Kiyomizu (day 9), Nara (day 10), USJ (day 5) and Harry Potter (day 18) days are long. Decide in advance where the grandparents and Liron can turn back, sit and wait.'),
 police:E('משטרה','Полиция','Police'),
 amb:E('אמבולנס / כבאות','Скорая / пожарные','Ambulance / fire'),
 jnto:E('קו לתיירים (JNTO, 24/7)','Линия для туристов (JNTO, 24/7)','Visitor hotline (JNTO, 24/7)'),
 emb:E('שגרירות ישראל','Посольство Израиля','Israeli embassy'),
 parent:E('טלפון של הורה (נשמר בטלפון הזה)','Телефон родителя (хранится на этом телефоне)','Parent’s phone (kept on this phone)'),
 child:E('כרטיס "הלכתי לאיבוד"','Карточка «я потерялся»','"I am lost" card'),
 sync_h:E('שיתוף בין טלפונים','Обмен между телефонами','Share between phones'),
 sync_n:E('אין שרת, לכן זה לא מתעדכן לבד: שולחים קישור, והטלפון השני ממזג. עובר: סימוני משימות ואריזה, הוצאות ותנאי ביטול. מחיקות וביטולי סימון באריזה לא עוברים. כל מי שיש לו את הקישור רואה את התוכן.','Сервера нет, поэтому само не обновляется: отправьте ссылку, и второй телефон объединит данные. Передаются отметки задач и багажа, расходы и условия отмены. Удаления и снятые отметки багажа не передаются. Всякий, у кого есть ссылка, видит содержимое.','There is no server, so nothing updates by itself: send a link and the other phone merges it. It carries task and packing ticks, spending and cancellation terms. Deletions and unticked packing items do not travel. Anyone with the link can read it.'),
 sync_copy:E('העתקת קישור','Скопировать ссылку','Copy link'),
 sync_send:E('שליחה','Отправить','Send'),
 sync_paste:E('או להדביק כאן קישור שקיבלתם','Или вставьте полученную ссылку','Or paste a link you received'),
 sync_merge:E('מיזוג','Объединить','Merge'),
 sync_ask:E('למזג את הנתונים מהקישור לטלפון הזה? הוצאות בקישור: ','Объединить данные из ссылки с этим телефоном? Расходов в ссылке: ','Merge the data in this link into this phone? Expenses in the link: '),
 sync_ok:E('מוזג.','Объединено.','Merged.'),
 sync_bad:E('הקישור לא תקין.','Ссылка повреждена.','That link is not valid.'),
 payer:E('מי שילם','Кто платил','Who paid'),
 sideA:E('יבגני ואינסה','Евгений и Инесса','Evgeny & Inessa'),
 sideB:E('שחר, אלינה והילדים','Шахар, Алина и дети','Shahar, Alina & the kids'),
 owes:E('{a} חייבים ל{b}','{a} должны: {b}','{a} owe {b}'),
 even:E('מאוזן','Всё поровну','All square'),
 split:E('חלוקה לפי נפשות (2 מול 5), רק להוצאות עם משלם.','Делим по людям (2 и 5), только расходы с плательщиком.','Split per head (2 against 5), counting only expenses with a payer.')
};
const xt=k=>L(XT[k]);
const jget=(k,d)=>{try{const v=JSON.parse(LS.g(k,'null'));return v&&typeof v==='object'?v:d}catch(e){return d}};

/* ----- next tasks and the day-before card ----- */
const dueFmt=iso=>dt(iso.split('-').map((x,i)=>i===1?x-1:+x),{day:'numeric',month:'short',year:'numeric'});
function nextFive(){
  const ck=checks(),l=CHECKS.filter(c=>!ck[c.id]).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0).slice(0,5);
  return `<div class="card"><h3>${xt('next5')}</h3>${l.length?`<ul class="clean next5">${l.map(c=>`<li><span class="pill${c.due<todayIso()?' bad':''}">${dueFmt(c.due)}</span> ${L(c.x)}</li>`).join('')}</ul><p><button type="button" class="chip" data-go="plan">${xt('allTasks')} →</button></p>`:`<p>${t('allDone')}</p>`}</div>`;
}
const MOVES={
 1:E('נחיתה בנריטה 19:40, ואן למלון.','Посадка в Нарите 19:40, минивэн в отель.','Land at Narita 19:40, van to the hotel.'),
 4:E('שינקנסן טוקיו ← Shin-Osaka, בסביבות 10:30.','Синкансэн Токио → Shin-Osaka, около 10:30.','Shinkansen Tokyo → Shin-Osaka, about 10:30.'),
 17:E('לצאת מ-Mishima לטוקיו בסביבות 11:15.','Выезд из Mishima в Токио около 11:15.','Leave Mishima for Tokyo about 11:15.'),
 21:E('Skyliner מ-Ueno ב-16:45, טיסה ב-20:40.','Skyliner из Уэно в 16:45, рейс в 20:40.','Skyliner from Ueno 16:45, flight 20:40.')
};
function dayBeforeCard(){
  const td=todayIso();if(tripOver()||td<'2027-09-29'||td>'2027-10-20')return'';
  const tm=isoAdd(td,1),n=tripN(tm),[y,m,d]=tm.split('-').map(Number),day=n&&DAYS[n-1];
  const legs=LEGS.filter(l=>l.d1[0]===y&&l.d1[1]===m-1&&l.d1[2]===d),li=[];
  legs.forEach(l=>li.push(`✈ ${xt('flight')} <bdi>${l.f}</bdi> · <bdi>${l.from} → ${l.to}</bdi> · <b>${l.t1}</b>`));
  if(n&&MOVES[n])li.push(`🚄 ${xt('travel')}: ${L(MOVES[n])}`);
  const out=n?HOTELS.find(h=>h.b[1]===9&&h.b[2]===n):null,inn=n?HOTELS.find(h=>h.a[1]===9&&h.a[2]===n):null;
  if(out)li.push(`🧳 ${xt('out')}: ${bdi(nightName(out))}. ${xt('bags')}`);
  if(inn)li.push(`🏨 ${xt('inn')}: ${bdi(nightName(inn))} ${drvBtn(nightName(inn))}`);
  const due=dueOn(tm).filter(x=>!x.done&&!x.open);
  due.forEach(({c})=>li.push(`🔔 ${L(c.x)}`));
  li.push(`🎫 ${xt('ready')}`);
  return `<div class="card daybefore"><h3>${xt('tmr')} · ${dt([y,m-1,d],{weekday:'long',day:'numeric',month:'long'})}</h3>${day?`<p><b>${L(day.t)}</b></p><p>${dayTx(day)}</p>`:''}<ul class="clean">${li.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
}

/* ----- cancellation and payment terms ----- */
/* keyed like PAID: the two Tokyo stays share a hotel name */
const TERMS={
 '0|Hotel Resol Stay Akihabara':{until:'2027-09-29',s:E('טוקיו 1 (Resol)','Токио 1 (Resol)','Tokyo 1 (Resol)'),n:E('ביטול חינם עד 29 בספטמבר 2027 (23:59 ביפן); לאחר מכן ¥116,860 (לילה ראשון לכל חדר), כך גם באי-הגעה. תשלום: Booking.com מחייבת את הכרטיס אוטומטית (¥358,249).','Бесплатная отмена до 29 сентября 2027 (23:59 по Японии); после этого ¥116 860 (первая ночь за каждый номер), то же при неявке. Оплата: Booking.com списывает с карты автоматически (¥358 249).','Free cancellation until 29 Sep 2027 (23:59 JST); after that ¥116,860 (first night per room), same for a no-show. Payment: Booking.com charges the card automatically (¥358,249).')},
 '1|Kyoto Four Sisters Residence':{until:'2027-09-29',s:E('קיוטו (Four Sisters)','Киото (Four Sisters)','Kyoto (Four Sisters)'),n:E('ביטול חינם עד 29 בספטמבר 2027 (23:59 ביפן); לאחר מכן ¥312,970, כך גם באי-הגעה. תשלום: כבר שולם דרך Booking.com; מס הלינה משולם בנכס (לאדם ללילה). חניה ¥1,500 ליום.','Бесплатная отмена до 29 сентября 2027 (23:59 по Японии); после этого ¥312 970, то же при неявке. Оплата: уже оплачено через Booking.com; налог на проживание — на месте (с человека за ночь). Парковка ¥1 500 в день.','Free cancellation until 29 Sep 2027 (23:59 JST); after that ¥312,970, same for a no-show. Payment: already paid with Booking.com; accommodation tax paid at the property (per person, per night). Parking ¥1,500 a day.')},
 '2|Fraser Residence Nankai Osaka':{until:'2027-09-30',s:E('אוסקה (Fraser)','Осака (Fraser)','Osaka (Fraser)'),n:E('ביטול חינם עד 30 בספטמבר 2027 (23:59 ביפן); לאחר מכן ¥273,600 (המחיר המלא), כך גם באי-הגעה. תשלום: בנכס, ללא תשלום מראש. ספה נפתחת (¥27,000) סוכמה בנפרד מול המלון.','Бесплатная отмена до 30 сентября 2027 (23:59 по Японии); после этого ¥273 600 (полная стоимость), то же при неявке. Оплата: в отеле, без предоплаты. Диван-кровать (¥27 000) согласован с отелем отдельно.','Free cancellation until 30 Sep 2027 (23:59 JST); after that ¥273,600 (full price), same for a no-show. Payment: at the property, no prepayment. Sofa bed (¥27,000) arranged separately with the hotel.')},
 '3|Oyadoya Kurokawa':{until:'2027-10-07',s:E('נגויה (Oyadoya Kurokawa)','Нагоя (Oyadoya Kurokawa)','Nagoya (Oyadoya Kurokawa)'),n:E('ביטול חינם עד 7 באוקטובר 2027 (23:59 ביפן); לאחר מכן ¥174,780, כך גם באי-הגעה. תשלום: Booking.com מחייבת את הכרטיס אוטומטית (¥182,780).','Бесплатная отмена до 7 октября 2027 (23:59 по Японии); после этого ¥174 780, то же при неявке. Оплата: Booking.com списывает с карты автоматически (¥182 780).','Free cancellation until 7 Oct 2027 (23:59 JST); after that ¥174,780, same for a no-show. Payment: Booking.com charges the card automatically (¥182,780).')},
 '5|宝栄villas house A棟B棟':{until:'2027-10-08',s:E('וילה Kawaguchiko','Вилла в Kawaguchiko','Kawaguchiko villa'),n:E('ביטול חינם עד 8 באוקטובר 2027 (23:59 ביפן); לאחר מכן ¥234,756, כך גם באי-הגעה. תשלום: Booking.com מחייבת את הכרטיס אוטומטית (¥242,756); חלק מהעמלות נגבות בנכס.','Бесплатная отмена до 8 октября 2027 (23:59 по Японии); после этого ¥234 756, то же при неявке. Оплата: Booking.com списывает с карты автоматически (¥242 756); часть сборов берут на месте.','Free cancellation until 8 Oct 2027 (23:59 JST); after that ¥234,756, same for a no-show. Payment: Booking.com charges the card automatically (¥242,756); some fees are collected by the property.')},
 '6|Hotel Resol Stay Akihabara':{until:'2027-10-15',s:E('טוקיו 2 (Resol)','Токио 2 (Resol)','Tokyo 2 (Resol)'),n:E('ביטול חינם עד 15 באוקטובר 2027 (23:59 ביפן); לאחר מכן ¥102,547 (לילה ראשון לכל חדר), כך גם באי-הגעה. תשלום: Booking.com מחייבת את הכרטיס אוטומטית (¥434,929).','Бесплатная отмена до 15 октября 2027 (23:59 по Японии); после этого ¥102 547 (первая ночь за каждый номер), то же при неявке. Оплата: Booking.com списывает с карты автоматически (¥434 929).','Free cancellation until 15 Oct 2027 (23:59 JST); after that ¥102,547 (first night per room), same for a no-show. Payment: Booking.com charges the card automatically (¥434,929).')}
};
/* free-cancel deadlines come from TERMS; these are the other dates */
const EVENTS=[
 ['2027-10-04',E('Fraser Osaka: תשלום בנכס','Fraser Osaka: оплата в отеле','Fraser Osaka: pay at the property')],
 ['2027-10-07',E('קיוטו: מס לינה בהגעה','Киото: налог на проживание при заезде','Kyoto: accommodation tax on arrival')],
 ['2027-10-08',E('Oyadoya Kurokawa: צ׳ק-אין מקוון','Oyadoya Kurokawa: онлайн-регистрация','Oyadoya Kurokawa: online pre-check-in deadline')]
];
const termsSt=()=>jget('jp27.terms',{});
const bookedStays=()=>HOTELS.map((h,i)=>({h,i,c:hotelBooked(h)})).filter(x=>x.c);
function timelineHtml(){
  const st=termsSt(),ev=EVENTS.map(([d,x])=>[d,L(x)]);
  bookedStays().forEach(({i,c})=>{const k=stayKey(i,c.name),u=(st[k]||{}).u,tm=TERMS[k];if(tm)ev.push([tm.until,`${L(tm.s)}: ${xt('fclast')}`]);if(u&&!(tm&&tm.until===u))ev.push([u,`${qa(c.name)}: ${xt('fcu')}`])});
  const td=todayIso();
  return ev.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([d,x])=>`<li class="${d<td?'dn':''}"><span class="pill">${dueFmt(d)}</span> ${x}</li>`).join('');
}
function termsCard(){
  const st=termsSt();
  return `<details class="card fold terms"><summary><b>🧾 ${xt('terms_h')}</b></summary><p class="small muted">${xt('terms_n')}</p><h4>${xt('tline')}</h4><ul class="clean" id="tline">${timelineHtml()}</ul>${bookedStays().map(({h,i,c})=>{const k=stayKey(i,c.name),p=PAID[k],v=st[k]||{},tm=TERMS[k];
    return `<div class="term"><h4>${dot(h.c)}${bdi(qa(c.name))}</h4><p class="small">${dt(h.a,{day:'numeric',month:'short'})} → ${dt(h.b,{day:'numeric',month:'short'})}${p?` · ${xt('price')}: <bdi>${yen(p)}</bdi>`:''}</p><p class="small">${tm?L(tm.n):v.u||v.n?'':xt('norec')}</p><div class="xform"><label>${xt('fcu')}<input type="date" data-term="u" data-k="${qa(k)}" value="${qa(v.u||(tm&&tm.until)||'')}"></label><label>${xt('note')}<input type="text" maxlength="200" data-term="n" data-k="${qa(k)}" value="${qa(v.n||'')}"></label></div></div>`}).join('')}</details>`;
}

/* ----- driver cards ----- */
const DRV={
 'Hotel Resol Stay Akihabara':{j:'ホテルリソルステイ秋葉原',a:'〒101-0041 東京都千代田区神田須田町2-17-10',p:'+81-3-3252-9269'},
 'Fraser Residence Nankai Osaka':{j:'フレイザーレジデンス南海大阪',a:'〒556-0011 大阪府大阪市浪速区難波中1丁目17-11',p:'+81-6-6635-7111'},
 'Kyoto Four Sisters Residence':{j:'京都フォーシスターズレジデンス',a:'〒604-0082 京都市中京区西洞院通竹屋町下る毘沙門町387',p:'+81-90-8212-4417'},
 'Oyadoya Kurokawa':{j:'OYADOYA KUROKAWA',a:'〒462-0843 愛知県名古屋市北区田幡2-8-9 1F',p:'+81-80-3437-9810'},
 '宝栄villas house A棟B棟':{j:'宝栄villas house A棟',a:'山梨県南都留郡富士河口湖町船津桜休場6908-1',p:'+81-80-4638-5566',w:'villa'}
};
const drvOf=name=>Object.assign({j:name,a:'',p:''},DRV[name],jget('jp27.drv',{})[name]);
const drvBtn=name=>DRV[name]?`<button type="button" class="chip" data-drvshow="${qa(name)}">🚕 ${xt('drv_h')}</button>`:'';
function driverCard(){
  const names=[...new Set(bookedStays().map(x=>x.c.name))];
  return `<div class="card"><h3>🚕 ${xt('drv_h')}</h3><p class="small muted">${xt('drv_n')}</p>${names.map(n=>{const v=drvOf(n),d=DRV[n];
    return `<div class="term"><p><b>${bdi(qa(n))}</b> <button type="button" class="chip" data-drvshow="${qa(n)}">${xt('show')}</button></p>${d&&d.w?`<p class="small muted">⚠ ${xt(d.w)}</p>`:''}<details><summary class="small">${xt('edit')}</summary><div class="xform">${[['j','name'],['a','addr'],['p','phone']].map(([f,l])=>`<label>${xt(l)}<input type="text" dir="auto" data-drvf="${f}" data-k="${qa(n)}" value="${qa(v[f])}"></label>`).join('')}</div></details></div>`}).join('')}</div>`;
}

/* ----- full-screen cards to hold up ----- */
function showCard(html,from){
  const o=document.createElement('div');o.className='lightbox showcard';o.tabIndex=-1;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="sc-in" dir="ltr">${html}<p class="sc-x">✕</p></div>`;
  o.addEventListener('click',e=>{if(!e.target.closest('a'))lbClose()});
  document.body.appendChild(o);lbFrom=from;o.focus({preventScroll:true});
}
const jaBig=x=>`<p lang="ja" class="sc-big">${x}</p>`;

/* ----- medical cards: this phone only ----- */
const MEDF=[['al','アレルギー'],['co','持病'],['md','服用中の薬'],['bl','血液型'],['ec','緊急連絡先'],['in','保険']];
const medSt=()=>jget('jp27.med',{});
function medCard(){
  const st=medSt();
  return `<div class="card"><h3>⚕ ${xt('med_h')}</h3><p class="small muted">${xt('med_n')}</p><div class="callout">${xt('med_law')}</div>${ORDER.map(k=>{const v=st[k]||{};
    return `<details class="term"><summary><b>${bdi(person(k))}</b>${Object.values(v).some(Boolean)?' ✓':''}</summary><div class="xform">${MEDF.map(([f])=>`<label>${xt('m_'+f)}<input type="text" dir="auto" maxlength="200" data-med="${f}" data-k="${k}" value="${qa(v[f]||'')}"></label>`).join('')}</div><p><button type="button" class="chip" data-medshow="${k}">${xt('doc')}</button></p></details>`}).join('')}</div>`;
}

/* ----- lost or separated ----- */
const tel=n=>`<a class="lk" href="tel:${n.replace(/[^+\d]/g,'')}"><bdi dir="ltr">${qa(n)}</bdi></a>`;
function lostCard(){
  return `<div class="card"><h3>🧭 ${xt('lost_h')}</h3><ul><li>${xt('lost_1')}</li><li>${xt('lost_2')}</li><li>${xt('lost_3')}</li></ul>
  <ul class="clean"><li>${xt('police')}: ${tel('110')}</li><li>${xt('amb')}: ${tel('119')}</li><li>${xt('jnto')}: ${tel('+81-50-3816-2787')}</li><li>${xt('emb')}: ${tel('+81-3-3264-0911')} · <bdi lang="ja">〒102-0084 東京都千代田区二番町3</bdi></li></ul>
  <div class="xform"><label>${xt('parent')}<input type="tel" dir="ltr" maxlength="40" id="sosph" value="${qa(jget('jp27.sos',{}).p||'')}"></label></div>
  <p><button type="button" class="chip" id="lostshow">${xt('child')}</button></p><div class="callout">${xt('walk')}</div></div>`;
}
const safeTab=()=>driverCard()+lostCard()+medCard();

/* ----- who paid ----- */
const PAYERS=['evgeny','inessa','shahar','alina'],SIDE_A=['evgeny','inessa'];
const payerSelect=()=>`<select id="spp" aria-label="${xt('payer')}"><option value="">${xt('payer')}?</option>${PAYERS.map(k=>`<option value="${k}">${person(k)}</option>`).join('')}</select>`;
const exact=y=>CURS[cur$].s+Math.round(conv(y)).toLocaleString('en-US');
function balanceHtml(l){
  let net=0,any=false; // positive: side B owes side A
  l.forEach(x=>{if(!PAYERS.includes(x.w))return;any=true;net+=SIDE_A.includes(x.w)?x.y*5/7:-x.y*2/7});
  if(!any)return'';
  const a=xt(net>0?'sideB':'sideA'),b=xt(net>0?'sideA':'sideB');
  return `<div class="callout"><b>${Math.abs(net)<1?xt('even'):`${xt('owes').replace('{a}',a).replace('{b}',b)}: <bdi>${exact(Math.abs(net))}</bdi>`}</b><br><span class="small muted">${xt('split')}</span></div>`;
}

/* ----- phone-to-phone sharing through a link ----- */
const b64e=s=>{let b='';new TextEncoder().encode(s).forEach(c=>b+=String.fromCharCode(c));return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const syncLink=()=>(window.SITE_URL||location.origin+location.pathname)+'#sync='+b64e(JSON.stringify({v:1,c:checksLocal(),p:packSt(),s:spendL(),t:termsSt()}));
function syncParse(text){
  const m=/#sync=([A-Za-z0-9_-]+)/.exec(text||'');if(!m)return null;
  try{
    const o=JSON.parse(b64d(m[1]));if(!o||o.v!==1)return null;
    const out={c:{},p:{},s:[],t:{}};
    for(const k in o.c||{})if(/^c\d+$/.test(k))out.c[k]=o.c[k]?1:0;
    const items=new Set(PACK.flatMap(g=>g.i.map(x=>x[0])));
    for(const k in o.p||{})if(items.has(k)&&o.p[k])out.p[k]=1;
    (Array.isArray(o.s)?o.s:[]).forEach(x=>{if(x&&Number.isFinite(x.i)&&Number.isFinite(x.y)&&x.y>0&&SPC.some(c=>c[0]===x.c))
      out.s.push({i:x.i,y:Math.round(x.y),c:x.c,n:String(x.n||'').slice(0,60),d:/^\d\d-\d\d$/.test(x.d)?x.d:'',w:PAYERS.includes(x.w)?x.w:''})});
    for(const k in o.t||{}){const v=o.t[k];if(/^\d+\|/.test(k)&&k.length<120&&v)out.t[k]={u:/^\d{4}-\d\d-\d\d$/.test(v.u)?v.u:'',n:String(v.n||'').slice(0,200)}}
    return out;
  }catch(e){return null}
}
function syncMerge(text){
  const o=syncParse(text);if(!o){alert(xt('sync_bad'));return}
  if(!confirm(xt('sync_ask')+o.s.length))return;
  const spend=new Map(spendL().map(x=>[x.i,x]));o.s.forEach(x=>spend.set(x.i,x));
  LS.s('jp27.checks',JSON.stringify(Object.assign(checksLocal(),o.c)));
  LS.s('jp27.pack',JSON.stringify(Object.assign(packSt(),o.p)));
  LS.s('jp27.spend',JSON.stringify([...spend.values()].sort((a,b)=>a.i-b.i)));
  LS.s('jp27.terms',JSON.stringify(Object.assign(termsSt(),o.t)));
  renderAll();$('#v-'+cur).classList.add('on');alert(xt('sync_ok'));
}
function syncCard(){
  return `<div class="card"><h3>🔁 ${xt('sync_h')}</h3><p class="small muted">${xt('sync_n')}</p><p><button type="button" class="chip" id="synccopy">${xt('sync_copy')}</button>${navigator.share?` <button type="button" class="chip" id="syncsend">${xt('sync_send')}</button>`:''}</p><form id="syncform" class="sprow"><input type="text" id="syncin" dir="ltr" placeholder="${xt('sync_paste')}" aria-label="${xt('sync_paste')}"><button type="submit" class="chip">${xt('sync_merge')}</button></form></div>`;
}
/* registered before app.js so the link is read before the router replaces the address */
const syncFromHash=h=>{if(h.startsWith('#sync='))setTimeout(()=>syncMerge(h),50)};
syncFromHash(location.hash);
addEventListener('hashchange',()=>syncFromHash(location.hash));

document.addEventListener('click',e=>{
  const d=e.target.closest('[data-drvshow]');
  if(d){const v=drvOf(d.dataset.drvshow);showCard(jaBig('このホテルまでお願いします。')+`<p class="sc-sub">Please take us to this hotel.</p>`+jaBig(qa(v.j))+`<p lang="ja" class="sc-mid">${qa(v.a)}</p>${v.p?`<p class="sc-mid">${tel(v.p)}</p>`:''}`,d);return}
  const m=e.target.closest('[data-medshow]');
  if(m){const k=m.dataset.medshow,v=medSt()[k]||{};showCard(jaBig('医療情報 / Medical information')+`<p class="sc-mid">${qa(PEOPLE[k].n.en)} · ${PEOPLE[k].age}歳</p><dl>${MEDF.map(([f,ja])=>`<dt lang="ja">${ja}</dt><dd>${qa(v[f]||'—')}</dd>`).join('')}</dl>`,m);return}
  const l=e.target.closest('#lostshow');
  if(l){const h=hotelFor(tripDay()||1),n=nightName(h),v=drvOf(n),p=jget('jp27.sos',{}).p||'';
    showCard(jaBig('迷子になりました。')+jaBig('この番号に電話してください。')+`<p class="sc-sub">I am lost. Please call this number.</p><p class="sc-big">${p?tel(p):'—'}</p><p lang="ja" class="sc-mid">${qa(v.j)}<br>${qa(v.a)}<br>${v.p?tel(v.p):''}</p>`,l);return}
  if(e.target.closest('#synccopy')){const b=e.target.closest('#synccopy'),u=syncLink(),o=b.textContent,fail=()=>{$('#syncin').value=u;$('#syncin').select()};
    if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{b.textContent=t('td_copied');setTimeout(()=>{b.textContent=o},1500)},fail);else fail();return}
  if(e.target.closest('#syncsend')){navigator.share({url:syncLink()}).catch(()=>{})}
});
document.addEventListener('submit',e=>{if(e.target.id!=='syncform')return;e.preventDefault();syncMerge($('#syncin').value.trim())});
document.addEventListener('input',e=>{
  const x=e.target,set=(key,a,f)=>{const s=jget(key,{});(s[a]=s[a]||{})[f]=x.value;LS.s(key,JSON.stringify(s))};
  if(x.dataset.med)set('jp27.med',x.dataset.k,x.dataset.med);
  else if(x.dataset.drvf)set('jp27.drv',x.dataset.k,x.dataset.drvf);
  else if(x.dataset.term){set('jp27.terms',x.dataset.k,x.dataset.term);$('#tline').innerHTML=timelineHtml()}
  else if(x.id==='sosph')LS.s('jp27.sos',JSON.stringify({p:x.value}));
});
