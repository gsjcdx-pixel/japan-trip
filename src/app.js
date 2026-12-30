/* ---------- APP ---------- */
const IMG=window.IMG||{};
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const LS={g(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=LS.g('jp27.lang','he'); if(!LOC[lang])lang='he';
const TABS=['home','flights','days','stay','map','tips','plan'];

const T={
 brand:{he:'יפן 2027',ru:'Япония 2027',en:'Japan 2027'},
 tabs:{home:{he:'בית',ru:'Главная',en:'Home'},flights:{he:'טיסות',ru:'Рейсы',en:'Flights'},days:{he:'מסלול',ru:'Маршрут',en:'Itinerary'},stay:{he:'לינה',ru:'Отели',en:'Stay'},map:{he:'מפה',ru:'Карта',en:'Map'},tips:{he:'לוגיסטיקה',ru:'Логистика',en:'Logistics'},plan:{he:'תכנון',ru:'План',en:'Plan'}},
 hero1:{he:'המשפחה יוצאת ליפן',ru:'Семья едет в Японию',en:'The family heads to Japan'},
 hero2:{he:'30 בספטמבר – 22 באוקטובר 2027 · 7 מטיילים · {n} ערים',ru:'30 сентября – 22 октября 2027 · 7 путешественников · {n} городов',en:'30 Sep – 22 Oct 2027 · 7 travelers · {n} cities'},
 cdl:{he:'עד ההמראה מתל אביב',ru:'До вылета из Тель-Авива',en:'Until take-off from Tel Aviv'},
 u:{d:{he:'ימים',ru:'дней',en:'days'},h:{he:'שעות',ru:'часов',en:'hours'},m:{he:'דקות',ru:'минут',en:'min'},s:{he:'שניות',ru:'секунд',en:'sec'}},
 travelling:{he:'הטיול בעיצומו — היום יום טיסה!',ru:'Поездка идёт — сегодня день перелёта!',en:'The trip is on — today is a flight day!'},
 inTrip:{he:'הטיול בעיצומו! היום ביפן הוא יום',ru:'Поездка идёт! Сегодня в Японии день',en:'The trip is on! Today in Japan is day'},
 afterTrip:{he:'הטיול הסתיים — מקווים שהיה מדהים!',ru:'Поездка завершена — надеемся, было потрясающе!',en:'The trip is over — hope it was amazing!'},
 tl:{days:{he:'ימים',ru:'дня',en:'days'},cities:{he:'ערים',ru:'городов',en:'cities'},ppl:{he:'מטיילים',ru:'путешественников',en:'travelers'},fl:{he:'קטעי טיסה',ru:'перелётов',en:'flight legs'}},
 next:{he:'הצעד הבא',ru:'Следующий шаг',en:'Next up'},
 todayT:{he:'היום בתוכנית',ru:'Сегодня по плану',en:'Today’s plan'},
 due:{he:'עד',ru:'до',en:'by'},
 allDone:{he:'כל המשימות סומנו — מצוין!',ru:'Все задачи отмечены — отлично!',en:'Every task is ticked — great!'},
 open:{he:'דברים שעדיין פתוחים',ru:'Что ещё не решено',en:'Still open'},
 openBookA:{he:'הוזמנו הטיסות וכל הלינות — עדיין פתוחים: רכב, כרטיסים, רכבות וביטוח',ru:'Рейсы и все ночлеги забронированы — осталось: машина, билеты, поезда и страховка',en:'Flights and all stays are booked — still open: car, tickets, trains and insurance'},
 album:{he:'אלבום משפחתי',ru:'Семейный альбом',en:'Family album'},
 crew:{he:'המשפחה',ru:'Семья',en:'The family'},
 age:{he:'גיל',ru:'возраст',en:'age'},
 route:{he:'המסלול',ru:'Маршрут',en:'The route'},
 nights:{he:'לילות',ru:'ночи',en:'nights'},
 night1:{he:'לילה',ru:'ночь',en:'night'},
 // flights
 f_h:{he:'טיסות ופרטי הזמנה',ru:'Рейсы и бронирования',en:'Flights & bookings'},
 f_bk:{he:'קוד הזמנה',ru:'Код бронирования',en:'Booking code'},
 f_out:{he:'הלוך · 30 בספטמבר',ru:'Туда · 30 сентября',en:'Outbound · 30 Sep'},
 f_back:{he:'חזור · 21–22 באוקטובר',ru:'Обратно · 21–22 октября',en:'Return · 21–22 Oct'},
 f_lay:{he:'המתנה',ru:'Пересадка',en:'Layover'},
 f_term:{he:'טרמינל',ru:'Терминал',en:'Terminal'},
 f_seat:{he:'מושבים',ru:'Места',en:'Seats'},
 f_tz:{he:'יפן מקדימה את ישראל ב-6 שעות לאורך כל הטיול (השעון בישראל חוזר לשעון חורף רק ב-31 באוקטובר).',ru:'Япония опережает Израиль на 6 часов на протяжении всей поездки (Израиль переходит на зимнее время только 31 октября).',en:'Japan is 6 hours ahead of Israel throughout the trip (Israel only switches to winter time on 31 Oct).'},
 f_next:{he:'נוחתים למחרת',ru:'Прилёт на следующий день',en:'Lands next day'},
 // days
 d_h:{he:'מסלול יום-יום',ru:'Маршрут по дням',en:'Day-by-day itinerary'},
 d_all:{he:'הכל',ru:'Все',en:'All'},
 d_day:{he:'יום',ru:'день',en:'Day'},
 d_upd:{he:'עודכן לפי הטיסה',ru:'обновлено по рейсу',en:'updated to match flight'},
 d_map:{he:'מפת היום: אתרים, מלון ואוכל בסביבה',ru:'Карта дня: места, отель и еда рядом',en:'Day map: sights, hotel & food nearby'},
 d_cmap:{he:'מפת העיר: אתרים, מלון ואוכל',ru:'Карта города: места, отель и еда',en:'City map: sights, hotel & food'},
 d_leg:{he:'ימים (לחצו להדגשה)',ru:'Дни (нажмите, чтобы выделить)',en:'Days (tap to isolate)'},
 lg_walk:{he:'הליכה',ru:'пешком',en:'walk'},lg_rail:{he:'רכבת/מטרו',ru:'поезд/метро',en:'train / metro'},lg_bus:{he:'אוטובוס',ru:'автобус',en:'bus'},lg_shin:{he:'שינקנסן',ru:'синкансэн',en:'Shinkansen'},lg_taxi:{he:'מונית',ru:'такси',en:'taxi'},lg_car:{he:'מיניוואן',ru:'минивэн',en:'minivan'},lg_tbd:{he:'תלוי במלון',ru:'зависит от отеля',en:'depends on hotel'},lg_tr:{he:'תחבורה',ru:'транспорт',en:'transit'},
 d_apx:{he:'סמל מלון ריק = אזור משוער עד שמסמנים מלון כ״הוזמן״ בלשונית לינה.',ru:'Пустой значок отеля = примерный район, пока во вкладке «Отели» ничего не отмечено как забронированное.',en:'Hollow hotel pin = approximate area until you mark a hotel booked in the Stay tab.'},
 d_food:{he:'אוכל בסביבה',ru:'Еда рядом',en:'Food nearby'},
 nav:{he:'ניווט',ru:'Навигация',en:'Navigate'},nav_day:{he:'כל היום ברגל',ru:'Весь день пешком',en:'Whole day on foot'},nav_walking:{he:'הליכה',ru:'пешком',en:'walk'},nav_transit:{he:'תחבורה ציבורית',ru:'общественный транспорт',en:'transit'},nav_driving:{he:'נסיעה ברכב',ru:'на машине',en:'drive'},
 d_today:{he:'היום',ru:'сегодня',en:'today'},
 d_ics:{he:'📅 ייצוא לוח הנסיעה ליומן',ru:'📅 Маршрут в календарь',en:'📅 Export itinerary to calendar'},d_ics1:{he:'📅 ליומן',ru:'📅 В календарь',en:'📅 Add to calendar'},
 pk_h:{he:'רשימת אריזה',ru:'Список вещей',en:'Packing list'},
 ph_h:{he:'משפטים ביפנית',ru:'Фразы на японском',en:'Japanese phrases'},
 sp_h:{he:'מעקב הוצאות בטיול',ru:'Учёт расходов в поездке',en:'Trip spending'},sp_n:{he:'הסכומים ביין (¥) ונשמרים רק בדפדפן הזה.',ru:'Суммы в иенах (¥), хранятся только в этом браузере.',en:'Amounts in yen (¥), saved only in this browser.'},sp_tot:{he:'סה״כ הוצאות',ru:'Всего потрачено',en:'Total spent'},sp_amt:{he:'סכום ביין',ru:'Сумма в иенах',en:'Amount in yen'},sp_cat:{he:'קטגוריה',ru:'Категория',en:'Category'},sp_add:{he:'הוספת הוצאה',ru:'Добавить расход',en:'Add expense'},sp_del:{he:'מחיקת הוצאה',ru:'Удалить расход',en:'Delete expense'},sp_note:{he:'הערה (אופציונלי)',ru:'Заметка (необязательно)',en:'Note (optional)'},
 wx_typ:{he:'(ממוצע אוקטובר)',ru:'(обычно в октябре)',en:'(October typical)'},
 sb_cal:{he:'לוח שנה',ru:'Календарь',en:'Calendar'},sb_days:{he:'ימים',ru:'Дни',en:'Days'},sb_tr:{he:'תחבורה',ru:'Транспорт',en:'Transport'},sb_food:{he:'אוכל',ru:'Еда',en:'Food'},sb_prac:{he:'שימושי',ru:'Полезное',en:'Practical'},sb_bud:{he:'תקציב',ru:'Бюджет',en:'Budget'},sb_chk:{he:'משימות',ru:'Задачи',en:'Checklist'},sb_pk:{he:'אריזה והוצאות',ru:'Вещи и траты',en:'Packing & spending'},
 tl_all:{he:'כל הלינות והמחירים',ru:'Все ночёвки и цены',en:'All stays & prices'},tl_open:{he:'פתח ביומן המסלול',ru:'Открыть в маршруте',en:'Open in itinerary'},tl_tap:{he:'לחצו על צבע כדי לראות פרטים',ru:'Нажмите на цвет, чтобы увидеть детали',en:'Tap a colour for details'},
 d_tight:{he:'יום עמוס',ru:'насыщенный день',en:'packed day'},d_print:{he:'🖨 הדפסה / PDF',ru:'🖨 Печать / PDF',en:'🖨 Print / PDF'},d_jump:{he:'קפיצה ליום',ru:'Перейти к дню',en:'Jump to day'},
 // stay
 s_h:{he:'איפה ישנים',ru:'Где спим',en:'Where we sleep'},
 st_edit:{he:'עריכה',ru:'Изменить',en:'Edit'},
 st_done:{he:'סיום עריכה',ru:'Готово',en:'Done'},
 st_hint:{he:'סמנו "הוזמן" לכל מלון שסגרתם (אפשר כמה באותה עיר ולהחליט אחר כך). "זה הנבחר" משאיר רק אותו ומעביר את השאר לארכיון; מהארכיון תמיד אפשר לשחזר.',ru:'Отметьте «Забронировано» для каждого отеля, который вы закрыли (в городе можно несколько и решить позже). «Оставить этот» убирает остальные в архив; из архива всё можно вернуть.',en:'Mark each hotel you booked as “Booked” (several per city is fine — decide later). “Keep this one” archives all the others; anything in the archive can be restored.'},
 st_map:{he:'מפה: המלונות והמסלול',ru:'Карта: отели и маршрут',en:'Map: hotels & course'},
 st_mapk:{he:'אותיות = מלונות · מספרים וצבעים = יום במסלול. לחצו על מלון כדי להדגיש אותו ולצייר ממנו את מסלול כל יום (הליכה או תחבורה לפי המרחק), ועל המפה כדי להציג את כולם. המיקומים משוערים (עד כ-600 מ׳).',ru:'Буквы = отели · цифры и цвета = день маршрута. Нажмите на отель, чтобы выделить его и провести от него маршрут каждого дня (пешком или транспортом по расстоянию), на карту — чтобы показать все. Положение приблизительное (до ~600 м).',en:'Letters = hotels · numbers and colours = itinerary day. Tap a hotel to highlight it and draw each day’s loop from it (walk or transit by distance), tap the map to show all. Positions are approximate (up to ~600 m).'},
 st_all:{he:'הצג את כל המלונות',ru:'Показать все отели',en:'Show all hotels'},
 st_nomap:{he:'לא על המפה (מיקום לא מאושר):',ru:'Не на карте (положение не подтверждено):',en:'Not on the map (location not confirmed):'},
 st_bk:{he:'Booking.com',ru:'Booking.com',en:'Booking.com'},
 st_course:{he:'המסלול שלכם כאן',ru:'Ваш маршрут здесь',en:'Your course here'},
 st_day:{he:'יום',ru:'День',en:'Day'},
 st_cm:{he:'הגעה מהמלון (הערכה לפי קו אווירי)',ru:'Дорога от отеля (оценка по прямой)',en:'Getting around from here (straight-line estimate)'},st_nst:{he:'התחנה הקרובה',ru:'Ближайшая станция',en:'Nearest station'},st_1st:{he:'ליעד הראשון',ru:'до первой точки',en:'to first stop'},
 st_fit:{he:'התאמה למסלול',ru:'Как вписывается в маршрут',en:'Fit for your course'},
 st_booked:{he:'הוזמן',ru:'Забронировано',en:'Booked'},
 st_book:{he:'סמן כמוזמן',ru:'Забронирован',en:'Mark booked'},
 st_unbook:{he:'בטל "הוזמן"',ru:'Снять отметку',en:'Unmark booked'},
 st_only:{he:'זה הנבחר — השאר לארכיון',ru:'Оставить этот — остальные в архив',en:'Keep this one — archive the rest'},
 st_notbk:{he:'טרם הוזמן',ru:'Не забронировано',en:'Not booked yet'},
 st_arch:{he:'לארכיון',ru:'В архив',en:'Archive'},
 st_restore:{he:'שחזור מהארכיון',ru:'Вернуть из архива',en:'Restore'},
 st_del:{he:'מחיקה',ru:'Удалить',en:'Delete'},
 st_delc:{he:'למחוק את המלון הזה מהרשימה?',ru:'Удалить этот отель из списка?',en:'Delete this hotel from the list?'},
 st_deleted:{he:'נמחקו',ru:'Удалённые',en:'Deleted'},
 st_undel:{he:'שחזור',ru:'Вернуть',en:'Undelete'},
 st_archived:{he:'ארכיון',ru:'Архив',en:'Archive'},
 st_expall:{he:'פתח הכל',ru:'Развернуть все',en:'Expand all'},
 st_colall:{he:'כווץ הכל',ru:'Свернуть все',en:'Collapse all'},
 st_multi:{he:'הוזמנו כמה מלונות בעיר הזו — כשתחליטו, בחרו "זה הנבחר — השאר לארכיון".',ru:'В этом городе забронировано несколько отелей — когда решите, нажмите «Оставить этот — остальные в архив».',en:'You booked more than one hotel here — when you decide, press “Keep this one — archive the rest”.'},
 st_none:{he:'כל האפשרויות בארכיון.',ru:'Все варианты в архиве.',en:'Every option is archived.'},
 s_tbd:{he:'עדיין לא נבחר',ru:'не выбран',en:'not chosen yet'},
 s_in:{he:'כניסה',ru:'заезд',en:'in'},
 s_out:{he:'יציאה',ru:'выезд',en:'out'},
 s_note:{he:'כרגע לא הוזמן אף מלון. ההמלצה היא להזמין את כל הלילות בינואר 2027 (ראו "תכנון").',ru:'Сейчас ни один отель не забронирован. Рекомендуем забронировать все ночи в январе 2027 (см. «План»).',en:'No hotel is booked yet. The advice is to book every night in January 2027 (see “Plan”).'},
 s_tip:{he:'טיפ להזמנה ל-7: בדקו היטב את תפוסת החדר המקסימלית — בחדרים רבים ביפן מותר 2–4 מבוגרים וגובים תוספת על אורחים או מיטות נוספים. שני חדרים/סוויטות סמוכים (או דירה ל-6–8) נוחים ופחות מגבילים מדחיסת 7 לחדרים רגילים.',ru:'Совет по бронированию на 7 человек: внимательно проверяйте максимальную вместимость номера — во многих японских номерах не более 2–4 взрослых, за доп. гостей и кровати берут плату. Два соседних номера/сьюта (или апартаменты на 6–8) удобнее и проще, чем 7 человек в стандартных номерах.',en:'Booking tip for 7: check the maximum occupancy per room carefully — many Japanese rooms cap adults at 2–4 and charge extra for additional guests or beds. Two adjacent rooms/suites (or a 6–8 person apartment suite) is usually cleaner and less restrictive than squeezing 7 into standard rooms.'},
 // tips
 t_tr:{he:'תחבורה',ru:'Транспорт',en:'Transport'},
 t_days:{he:'ימים',ru:'Дни',en:'Days'},
 t_how:{he:'איך',ru:'Как',en:'How'},
 t_ld:{he:'כביסה בדרך',ru:'Стирка по пути',en:'Laundry along the route'},
 t_ldn:{he:'אורזים קל (כ-5 ימי בגדים לאדם) ומכבסים בדרך. החיסרון: סוחבים מזוודות ברכבות (קשה לוותיקים).',ru:'Берём меньше вещей (на ~5 дней на человека) и стираем по пути. Минус: чемоданы приходится возить в поездах (тяжело старшим).',en:'Pack light (about 5 days of clothes each) and wash along the way. Downside: you haul suitcases on trains (hard for the seniors).'},
 t_fd:{he:'אוכל לפי עיר',ru:'Еда по городам',en:'Food by city'},
 // plan
 p_h:{he:'תקציב משוער',ru:'Примерный бюджет',en:'Estimated budget'},
 p_sub:{he:'טווח לכל המשפחה (7 אנשים), בין', ru:'Диапазон на всю семью (7 человек), от',en:'Range for the whole family (7 people), from'},
 p_lo:{he:'הערכה נמוכה',ru:'Нижняя оценка',en:'Low estimate'},
 p_hi:{he:'עד הערכה גבוהה',ru:'До верхней оценки',en:'Up to high estimate'},
 p_tot:{he:'סה״כ',ru:'Итого',en:'Total'},
 p_tbl:{he:'הצג כטבלה',ru:'Показать таблицей',en:'Show as table'},
 p_chart:{he:'הצג כגרף',ru:'Показать графиком',en:'Show as chart'},
 p_item:{he:'סעיף',ru:'Статья',en:'Item'},
 c_h:{he:'רשימת משימות',ru:'Чек-лист',en:'Checklist'},
 cg1:{he:'הזמנות מוקדמות (6–11 חודשים לפני)',ru:'Ранние бронирования (за 6–11 месяцев)',en:'Early bookings (6–11 months out)'},
 cg2:{he:'כרטיסים לאטרקציות (קיץ 2027)',ru:'Билеты на аттракционы (лето 2027)',en:'Attraction tickets (summer 2027)'},
 cg3:{he:'מושבים בשינקנסן (ספטמבר 2027)',ru:'Места в синкансэн (сентябрь 2027)',en:'Shinkansen seat reservations (Sep 2027)'},
 cg4:{he:'מסמכי נסיעה ורישיונות נהיגה',ru:'Документы и водительские права',en:'Travel documents and driving permits'},
 cg5:{he:'קישוריות, כסף והכנות אחרונות',ru:'Связь, деньги и последние приготовления',en:'Connectivity, money and pre-departure'},
 c_add:{he:'הצעה שלי',ru:'моя идея',en:'added suggestion'},
 c_of:{he:'מתוך',ru:'из',en:'of'},
 c_done:{he:'הושלמו',ru:'выполнено',en:'done'},
 cg6:{he:'הזמנות שאושרו — לפני ההגעה',ru:'Подтверждённые брони — перед приездом',en:'Confirmed bookings — before arrival'},
 al_h:{he:'דורש תשומת לב',ru:'Требует внимания',en:'Needs attention'},al_od:{he:'באיחור {n} ימים',ru:'просрочено на {n} дн.',en:'{n} days overdue'},al_td:{he:'היום!',ru:'сегодня!',en:'due today'},al_in:{he:'בעוד {n} ימים',ru:'через {n} дн.',en:'in {n} days'},al_sub:{he:'הרשמה לתזכורות',ru:'Подписаться на напоминания',en:'Subscribe to reminders'},al_iph:{he:'באייפון: להירשם ביומן',ru:'На iPhone: подписаться в календаре',en:'On iPhone: subscribe in Calendar'},al_copy:{he:'העתקת הכתובת',ru:'Скопировать адрес',en:'Copy address'},al_gcal:{he:'Google Calendar (במחשב): ״Add other calendars״ ← ״From URL״, ולהדביק את הכתובת.',ru:'Google Календарь (на компьютере): «Add other calendars» → «From URL» и вставить адрес.',en:'Google Calendar (on a computer): “Add other calendars” → “From URL”, then paste the address.'},al_subn:{he:'היומן מתעדכן לבד; סימונים ✓ בדפדפן הזה לא משנים אותו.',ru:'Календарь обновляется сам; отметки ✓ в этом браузере его не меняют.',en:'The calendar updates itself; ticks in this browser do not change it.'},al_ics:{he:'ייצוא תזכורות ליומן (.ics)',ru:'Экспорт напоминаний в календарь (.ics)',en:'Export reminders to calendar (.ics)'},al_note:{he:'ההתראות מופיעות רק באתר. ה-.ics מוסיף תזכורות אמיתיות ליומן בטלפון.',ru:'Оповещения видны только на сайте. Файл .ics добавит настоящие напоминания в календарь телефона.',en:'Alerts show only inside the site. The .ics file adds real reminders to your phone calendar.'},bk_ref:{he:'מספר הזמנה',ru:'Номер брони',en:'Booking no.'},bk_ci:{he:'ביום הצ׳ק-אין',ru:'В день заезда',en:'Check-in day'},
 cal_h:{he:'לוח שנה',ru:'Календарь',en:'Calendar'}, cal_hint:{he:'לחצו על יום כדי לראות את התוכנית שלו. 🏨 = צ׳ק-אין, 🔔 = משימות לתאריך.',ru:'Нажмите на день, чтобы увидеть план. 🏨 = заезд, 🔔 = дела на эту дату.',en:'Tap a day to see its plan. 🏨 = check-in, 🔔 = items due that date.'}, cal_sleep:{he:'לינה הלילה',ru:'Ночёвка',en:'Sleeping at'}, cal_ci:{he:'צ׳ק-אין היום',ru:'Сегодня заезд',en:'Check-in today'}, cal_co:{he:'צ׳ק-אאוט היום',ru:'Сегодня выезд',en:'Check-out today'}, cal_due:{he:'לתאריך הזה',ru:'На эту дату',en:'Due this date'}, cal_open:{he:'נפתח היום',ru:'Открывается сегодня',en:'Opens today'}, cal_none:{he:'אין משימות או תוכנית ליום הזה.',ru:'На этот день ничего нет.',en:'Nothing planned or due on this day.'}, cal_full:{he:'לכל פרטי היום ↓',ru:'Весь день ↓',en:'Full day details ↓'}, td_tom:{he:'מחר',ru:'Завтра',en:'Tomorrow'}, td_maps:{he:'פתח במפות',ru:'Открыть в картах',en:'Open in Maps'}, td_copy:{he:'העתק שם המלון',ru:'Скопировать название',en:'Copy hotel name'}, td_copied:{he:'הועתק ✓',ru:'Скопировано ✓',en:'Copied ✓'}, td_hotel:{he:'לינה הלילה',ru:'Ночуем сегодня',en:'Tonight'},
 off_bar:{he:'אין חיבור לאינטרנט — מוצגת הגרסה השמורה במכשיר. הכול עובד חוץ מקישורים חיצוניים.',ru:'Нет интернета — показана сохранённая копия. Всё работает, кроме внешних ссылок.',en:'No connection — showing the copy saved on this device. Everything works except external links.'}, off_ok:{he:'✓ שמור לשימוש ללא חיבור',ru:'✓ Доступно без интернета',en:'✓ Saved for offline use'}, off_no:{he:'לא שמור עדיין לשימוש ללא חיבור — פתחו פעם אחת עם אינטרנט',ru:'Пока не сохранено для офлайна — откройте один раз с интернетом',en:'Not saved for offline yet — open it once with internet'}, off_ref:{he:'רענון הגרסה השמורה',ru:'Обновить сохранённую копию',en:'Refresh saved copy'},
 tl_h:{he:'איפה ישנים — {n} לילות',ru:'Где ночуем — {n} ноч.',en:'Where we sleep — {n} nights'}, tl_hint:{he:'לחצו על לינה כדי לראות את יום ההגעה בלוח השנה. 🚄 = יום מעבר בין ערים.',ru:'Нажмите на ночлег, чтобы открыть день заезда в календаре. 🚄 = переезд между городами.',en:'Tap a stay to open its check-in day in the calendar. 🚄 = travel day between cities.'}, tl_paid:{he:'שולם/הוזמן',ru:'Оплачено/забронировано',en:'Paid/booked'},
 c_over:{he:'באיחור',ru:'просрочено',en:'overdue'},
 foot:{he:'מבוסס על התוכנית המקורית ועל אישורי ההזמנה של Ethiopian Airlines. קודי ההזמנה והמושבים כלולים; מספרי הכרטיס ופרטי חבר מועדון הושמטו בכוונה. כל הנתונים נשמרים בקובץ בלבד. לחיצה על הלוגו מפעילה שוב את מסך הפתיחה.',ru:'Основано на исходном плане и подтверждениях Ethiopian Airlines. Коды бронирования и места включены; номера билетов и данные программы лояльности намеренно опущены. Все данные хранятся только в файле. Нажатие на логотип снова запускает приветствие.',en:'Based on the original plan and the Ethiopian Airlines confirmations. Booking codes and seats are included; e-ticket numbers and frequent-flyer details are deliberately left out. Everything stays inside this file. Tap the logo to replay the welcome.'},
 theme:{he:'ערכת נושא',ru:'Тема',en:'Theme'},
 web:{he:'אתר',ru:'Сайт',en:'Website'},
 maps:{he:'מפות Google',ru:'Google Карты',en:'Google Maps'},
 s_alt:{he:'אפשרויות נוספות',ru:'Другие варианты',en:'Other options'},
 t_fdn:{he:'אסטרטגיה: מרתפי האוכל של הכלבו (depachika) לארוחות ערב בדירה, סושי על סרט נע (שולחנות עם טאבלט באנגלית), מסעדות משפחתיות וחדרים פרטיים (koshitsu).',ru:'Стратегия: фуд-холлы в подвалах универмагов (depachika) для ужинов в номере, суши на ленте (планшеты с английским), семейные рестораны и отдельные комнаты (koshitsu).',en:'Strategy: basement department-store food halls (depachika) for easy apartment dinners, conveyor-belt sushi with English tablets, family restaurants and private rooms (koshitsu).'},
 t_chain:{he:'רשתות משפחתיות נוחות',ru:'Удобные семейные сети',en:'Easy family chains'},
 m_h:{he:'מפת הטיול',ru:'Карта поездки',en:'Trip map'},
 m_hint:{he:'גררו להזזה, צבתו או השתמשו בכפתורים לזום, ולחצו על סמן לפרטים.',ru:'Перетаскивайте карту, масштабируйте кнопками и нажимайте на метки.',en:'Drag to pan, use the buttons to zoom, tap a pin for details.'},
 m_air:{he:'שדה התעופה נריטה',ru:'Аэропорт Нарита',en:'Narita Airport'},
 m_mtm:{he:'מטסומוטו (עצירה בדרך, 14 באוק׳)',ru:'Мацумото (остановка по пути, 14 окт)',en:'Matsumoto (stop on the way, Oct 14)'},
 mtm_l:{he:'עצירה במטסומוטו ב-14 באוק׳',ru:'Остановка в Мацумото 14 окт',en:'Matsumoto stop on Oct 14'},
 mtm_on:{he:'עם מטסומוטו',ru:'С Мацумото',en:'With Matsumoto'},
 mtm_off:{he:'בלי (שינקנסן למישימה)',ru:'Без (синкансэн до Мисимы)',en:'Without (Shinkansen to Mishima)'},
 m_msm:{he:'תחנת מישימה (איסוף והחזרת המיניוואן)',ru:'Станция Мисима (получение и сдача минивэна)',en:'Mishima Station (minivan pickup & return)'},
 m_fin:{he:'המלון האחרון בטוקיו (טרם נבחר)',ru:'Последний отель в Токио (не выбран)',en:'Final Tokyo hotel (TBD)'},
 m_names:{he:'הצג שמות',ru:'Показать названия',en:'Show names'},
 m_legs:{he:'זמני נסיעה בין הנקודות',ru:'Время в пути между точками',en:'Travel time between stops'},
 m_list:{he:'כל הנקודות',ru:'Все точки',en:'All places'},
 m_rec:{he:'מיקום משוער',ru:'Примерное положение',en:'Approximate position'},
 fly_out:{he:'הלוך',ru:'Туда',en:'Outbound'},
 fly_back:{he:'חזור',ru:'Обратно',en:'Return'},
 st_nocand:{he:'עדיין אין מועמדים לעיר הזו — הוסיפו מלונות לרשימת המשאלות ב-Booking.',ru:'Для этого города пока нет кандидатов — добавьте отели в список желаний Booking.',en:'No candidates for this city yet — add hotels to your Booking wishlist.'},
 cur:{he:'מטבע',ru:'Валюта',en:'Currency'},
 rate:{he:'שערי המרה (ניתנים לעריכה)',ru:'Курсы (можно изменить)',en:'Exchange rates (editable)'},
 pp:{he:'לאדם (אמצע הטווח)',ru:'На человека (середина)',en:'Per person (mid-range)'},
 p_rate2:{he:'השערים משוערים בלבד — ערכו אותם לפי השער העדכני לפני ההזמנות.',ru:'Курсы ориентировочные — перед бронированием обновите их.',en:'Rates are rough — update them to the current rate before booking.'}
};
const t=k=>{const o=k.split('.').reduce((a,p)=>a&&a[p],T);return o?(o[lang]??o.en):k};
const L=o=>o[lang]??o.en;
const ruP=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c;
const nw=n=>lang==='ru'?ruP(n,'ночь','ночи','ночей'):n===1?t('night1'):t('nights');
const tlab=(k,n,r)=>lang==='ru'?ruP(n,...r):t('tl.'+k);
const bdi=s=>`<bdi>${s}</bdi>`;
const qa=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const nf=n=>n.toLocaleString(LOC[lang]);
const yen=n=>'¥'+n.toLocaleString('en-US');
const usd=n=>'$'+n.toLocaleString('en-US');
const dt=(arr,o)=>new Intl.DateTimeFormat(LOC[lang],{timeZone:'UTC',...o}).format(new Date(Date.UTC(arr[0],arr[1],arr[2])));
const dShort=a=>dt(a,{weekday:'short',day:'numeric',month:'short'});
const dayDate=n=>[2027,9,n];
const cityName=c=>L(CITY[c].n);
const dot=c=>`<i class="dot c-${c}"></i>`;
const person=k=>L(PEOPLE[k].s);

const PLANE_D='M2 14l8-3V5a2 2 0 0 1 4 0v6l8 3v2l-8-1.5V19l2.5 1.5V22L12 21l-4.5 1v-1.5L10 19v-4.5L2 16z';
const ICON={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 flights:`<path d="${PLANE_D}"/>`,
 days:'<path d="M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 5v11h12V8zm2 2h3v3H8z"/>',
 map:'<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
 stay:'<path d="M3 20V8h2v6h14v-3a3 3 0 0 0-3-3h-5v6H5V8H3V4h2v2h11a5 5 0 0 1 5 5v9h-2v-3H5v3z"/>',
 tips:'<path d="M4 6h16v10H4zm2 2v6h12V8zM2 18h20v2H2z"/>',
 plan:'<path d="M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.5-1.5z"/>'
};
const ico=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[k]}</svg>`;

/* ----- time helpers ----- */
const jpNow=()=>new Date(Date.now()+9*3600e3);
function tripDay(){const d=jpNow();return d.getUTCFullYear()===2027&&d.getUTCMonth()===9&&d.getUTCDate()>=1&&d.getUTCDate()<=21?d.getUTCDate():0}
const tripOver=()=>jpNow()>new Date(Date.UTC(2027,9,22,12));
/* "today": the Japan date from departure until the trip is over, the device's date otherwise */
const todayIso=()=>tripDay()||(Date.now()>=TRIP_START_UTC&&!tripOver())?jpNow().toISOString().slice(0,10):lIso(new Date());
function cdParts(){const ms=Math.max(0,TRIP_START_UTC-Date.now());const s=Math.floor(ms/1000);return{d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60}}
const cdText=()=>{const p=cdParts();return `${p.d} ${t('u.d')} · ${p.h} ${t('u.h')} · ${p.m} ${t('u.m')}`};
/* Checklist: checks-state.json (committed, embedded as CHECKS_BASE; 1 = done) and done:true on a CHECKS item (done for everyone and locked, reopen it in the code; also drops it from the reminders-*.ics feeds) are the baseline, each browser's own ticks override it (1/0 in localStorage 'jp27.checks').
   Items in CHECKS_AUTO follow the project data instead: c1 is done when every stay has a booked hotel, and un-ticks itself if one is unmarked. */
const CHECKS_AUTO={c1:()=>HOTELS.every(h=>hotelBooked(h))};
const checksLocal=()=>{try{return JSON.parse(LS.g('jp27.checks','{}'))||{}}catch(e){return {}}};
const checks=()=>{const l=checksLocal(),c=Object.assign({},window.CHECKS_BASE||{});for(const k in l){if(l[k])c[k]=1;else delete c[k]}CHECKS.forEach(x=>{if(x.done)c[x.id]=1});for(const k in CHECKS_AUTO){if(CHECKS_AUTO[k]())c[k]=1;else delete c[k]}return c};
function saveCheck(id,v){const l=checksLocal();l[id]=v?1:0;LS.s('jp27.checks',JSON.stringify(l))}

/* ----- views ----- */
function routeStrip(){
  const b=(c,n,x)=>`<button type="button" style="${x}" data-city="${c}" aria-label="${cityName(c)} ${n}">`;
  return `<div class="route">${ROUTE.map(([c,n])=>b(c,n,`flex:${n};--c:var(--c-${c})`)+`<i></i></button>`).join('')}</div><div class="rleg">${ROUTE.map(([c,n])=>b(c,n,`--c:var(--c-${c})`)+`<u></u>${cityName(c)} · ${n}</button>`).join('')}</div>`;
}
const MTM_UI=false;/* Matsumoto variant is hidden; data kept, set MTM_UI=true to bring the switch back */let mtm=MTM_UI?LS.g('jp27.mtm','1')!=='0':false;applyPlan(mtm);
const planBar=()=>`${MTM_UI?`<div class="curbar"><span class="small muted">${t('mtm_l')}</span><div class="seg" role="group" aria-label="${t('mtm_l')}">${[['1','mtm_on'],['0','mtm_off']].map(([v,k])=>`<button type="button" data-mtm="${v}" aria-pressed="${(v==='1')===mtm}">${t(k)}</button>`).join('')}</div></div>`:''}`;
const lIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const isoAdd=(iso,n)=>{const [y,m,d]=iso.split('-').map(Number);return lIso(new Date(y,m-1,d+n))};
const isoDiff=(a,b)=>{const f=x=>{const [y,m,d]=x.split('-').map(Number);return Date.UTC(y,m-1,d)};return Math.round((f(a)-f(b))/864e5)};
/* an unticked check alerts from c.from (default: 14 days before due) until it is done */
const alertsNow=()=>{if(tripOver())return[];const ck=checks(),td=todayIso();return CHECKS.filter(c=>!ck[c.id]&&(c.from||isoAdd(c.due,-14))<=td).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0).map(c=>({c,d:isoDiff(c.due,td)}))};
const alStat=d=>d<0?t('al_od').replace('{n}',-d):d===0?t('al_td'):t('al_in').replace('{n}',d);
function alertsCard(){const a=alertsNow();if(!a.length)return'';return `<div class="card alerts"><h3>🔔 ${t('al_h')} <span class="pill bad">${a.length}</span></h3><ul class="clean">${a.map(({c,d})=>`<li class="${d<0?'od':d<=3?'soon':''}"><span class="pill ${d<=0?'bad':'warn'}">${alStat(d)}</span> ${L(c.x)}</li>`).join('')}</ul><p class="small muted"><button type="button" class="chip" data-go="plan">${t('tabs.plan')} →</button></p></div>`}
function subBox(){const u=window.SITE_URL+'reminders-'+(['he','ru'].includes(lang)?lang:'en')+'.ics';return `<div class="card small" id="subbox" hidden><p><a class="chip" href="${u.replace(/^https?:/,'webcal:')}">${t('al_iph')}</a> <button type="button" class="chip" data-copy="${u}">${t('al_copy')}</button></p><p style="overflow-wrap:anywhere"><bdi dir="ltr">${u}</bdi></p><p>${t('al_gcal')}</p><p class="muted">${t('al_subn')}</p></div>`}
function icsDl(){const now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',ck=checks(),R='\r\n';
  const BS=String.fromCharCode(92),esc=x=>x.split(BS).join(BS+BS).split(';').join(BS+';').split(',').join(BS+',').split(String.fromCharCode(10)).join(BS+'n');
  const ev=CHECKS.filter(c=>!ck[c.id]).map(c=>{const d=c.due.replace(/-/g,''),e=isoAdd(c.due,1).replace(/-/g,''),x=L(c.x).replace(/<[^>]*>/g,''),tx=esc(x),sm=esc(('🔔 '+x).slice(0,70)),al=n=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+sm,'TRIGGER:-P'+n+'D','END:VALARM'];
    return ['BEGIN:VEVENT','UID:'+c.id+'@japan-trip-2027','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+e,'SUMMARY:'+sm,'DESCRIPTION:'+tx,...al(Math.max(0,isoDiff(c.due,c.from||isoAdd(c.due,-14)))),...al(1),'END:VEVENT'].join(R)});
  const b=new Blob(['BEGIN:VCALENDAR'+R+'VERSION:2.0'+R+'PRODID:-//japan-trip//EN'+R+ev.join(R)+R+'END:VCALENDAR'+R],{type:'text/calendar'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='japan-trip-reminders.ics';document.body.appendChild(a);a.click();a.remove()}
function icsTrip(only){const now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',R=String.fromCharCode(13,10),BS=String.fromCharCode(92),NL=String.fromCharCode(10);
  const esc=x=>x.split(BS).join(BS+BS).split(';').join(BS+';').split(',').join(BS+',').split(NL).join(BS+'n'),strip=x=>String(x).replace(/<[^>]*>/g,'').split('&nbsp;').join(' ');
  const ev=DAYS.filter(d=>!only||d.day===only).map(d=>{const iso=calIso(9,d.day),h=hotelFor(d.day),pl=(DAYPL[d.day]||[]).map(id=>PL[id]).filter(Boolean).map(x=>x[0]),
    ds=[strip(dayTx(d)),pl.length?'• '+pl.join(NL+'• '):'',h?'🏨 '+nightName(h):''].filter(Boolean).join(NL+NL);
    return ['BEGIN:VEVENT','UID:day'+d.day+'@japan-trip-2027','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+iso.replace(/-/g,''),'DTEND;VALUE=DATE:'+isoAdd(iso,1).replace(/-/g,''),'SUMMARY:'+esc(t('d_day')+' '+d.day+' · '+L(d.t)),'DESCRIPTION:'+esc(ds),'END:VEVENT'].join(R)});
  const b=new Blob(['BEGIN:VCALENDAR'+R+'VERSION:2.0'+R+'PRODID:-//japan-trip//EN'+R+ev.join(R)+R+'END:VCALENDAR'+R],{type:'text/calendar'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=only?'japan-day-'+only+'.ics':'japan-trip-itinerary.ics';document.body.appendChild(a);a.click();a.remove()}
const bkOf=(i,n)=>{const h=HOTELS[i],bk=h&&hotelBooked(h);return bk&&BOOKINFO[stayKey(i,bk.name)]||null};
const bkBox=(info,ciOnly)=>!info?'':`<div class="callout bkinfo"><ul class="clean">${info.n.filter(x=>!ciOnly||x.ci).map(x=>`<li>${L(x)}</li>`).join('')}</ul></div>`;
/* Calendar: Jul-Oct 2027 grid; trip days are coloured by city, other dates show what is due. Tap a day for its panel. */
const CAL_M=[6,7,8,9];let calM=9,calSel=null;
const calIso=(m,d)=>`2027-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
const tripN=iso=>iso>='2027-10-01'&&iso<=calIso(9,DAYS.length)?+iso.slice(8):0;
const nightName=h=>{if(!h)return'';const bk=hotelBooked(h);return(bk&&bk.name)||h.name||(h.c==='tokyo'?t('m_fin'):cityName(h.c))};
const dueOn=iso=>{const ck=checks();return CHECKS.filter(c=>c.due===iso||(c.from&&c.from===iso)).map(c=>({c,done:!!ck[c.id],open:c.due!==iso}))};
function calHtml(){
  if(calSel==null){const td=tripDay();calSel=calIso(9,td||1)}
  const m=calM,first=new Date(Date.UTC(2027,m,1)).getUTCDay(),nd=new Date(Date.UTC(2027,m+1,0)).getUTCDate(),td=tripDay(),today=todayIso();
  let cells='';for(let i=0;i<first;i++)cells+='<i class="cal-e"></i>';
  for(let d=1;d<=nd;d++){const iso=calIso(m,d),n=tripN(iso),dy=n&&DAYS[n-1],h=n&&hotelFor(n),du=dueOn(iso),pend=du.filter(x=>!x.done&&!x.open).length;
    cells+=`<button type="button" class="cal-d${n?' trip c-'+dy.city:''}${iso===calSel?' sel':''}${iso===today?' now':''}${n&&n===td?' tday':''}" data-cal="${iso}" aria-pressed="${iso===calSel}" aria-label="${d}"><b>${d}</b>${n&&h&&h.a[2]===n?'<span>🏨</span>':''}${du.length?`<span class="${pend?'al':'ok'}">🔔${du.length>1?du.length:''}</span>`:''}</button>`}
  const wk=Array.from({length:7},(_,i)=>`<span>${dt([2027,9,3+i],{weekday:'narrow'})}</span>`).join('');
  const i=CAL_M.indexOf(m);
  return `<div class="card cal"><div class="cal-nav"><button type="button" class="chip" data-calm="-1"${i<=0?' disabled':''} aria-label="‹">‹</button><h3>${dt([2027,m,1],{month:'long',year:'numeric'})}</h3><button type="button" class="chip" data-calm="1"${i>=CAL_M.length-1?' disabled':''} aria-label="›">›</button></div><div class="cal-w">${wk}</div><div class="cal-g">${cells}</div><p class="small muted">${t('cal_hint')}</p>${calPanel(calSel)}</div>`;
}
function calPanel(iso){
  const n=tripN(iso),du=dueOn(iso),d=n&&DAYS[n-1],h=n&&hotelFor(n);let o='';
  const dl=du.map(({c,done,open})=>`<li class="${done?'dn':''}"><span class="pill ${open?'':done?'ok':'warn'}">${open?t('cal_open'):t('cal_due')}</span> ${L(c.x)}</li>`).join('');
  if(d){
    const bk=h&&hotelBooked(h),info=bk?bkOf(HOTELS.indexOf(h)):null,ci=h&&h.a[2]===n,co=HOTELS.some(x=>x.b[2]===n&&n>1&&x!==h);
    o+=`<div class="cal-p c-${d.city}"><h4>${dot(d.city)}${t('d_day')} ${n} · ${dt(dayDate(n),{weekday:'long',day:'numeric',month:'long'})}</h4><p><b>${L(d.t)}</b></p>${dplanOf(n)?dplanBody(dplanOf(n))+dmoreHtml(d):`<p>${dayTx(d)}</p>`}${wxLine(d)}${h?`<p class="small">🏨 ${t('cal_sleep')}: ${bdi(nightName(h))}${bk?' ✓':' ≈'}${ci?` · <b>${t('cal_ci')}</b>`:''}${co?` · ${t('cal_co')}`:''}</p>`:''}${ci&&info?bkBox(info,true):''}${navHtml(n,dayLoop(n,hotelRef(h)))}<button type="button" class="chip" data-calfull="${n}">${t('cal_full')}</button> <button type="button" class="chip" data-icsday="${n}">${t('d_ics1')}</button></div>`;
  }
  if(dl)o+=`<ul class="clean cal-due">${dl}</ul>`;
  return `<div class="cal-panel" id="calpanel">${o||`<p class="small muted">${t('cal_none')}</p>`}</div>`;
}
/* Sun times (NOAA approximation, JST) and typical October climate per city; works offline */
const WX={tokyo:[35.68,139.76,25,16],kyoto:[35.01,135.77,23,13],osaka:[34.69,135.5,24,16],nagoya:[35.18,136.91,24,15],matsumoto:[36.24,137.97,19,7],fuji:[35.5,138.77,18,8]};
function sunT(iso,lat,lon){const dt0=new Date(iso+'T00:00:00Z'),N=Math.round((dt0-Date.UTC(2027,0,0))/864e5),g=2*Math.PI/365*(N-1),r=Math.PI/180,
  eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g)),
  dc=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g),
  ha=Math.acos(Math.cos(90.833*r)/(Math.cos(lat*r)*Math.cos(dc))-Math.tan(lat*r)*Math.tan(dc))/r,
  f=m=>{m=Math.round(m+540);const x=((m%1440)+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
  return [f(720-4*(lon+ha)-eq),f(720-4*(lon-ha)-eq)]}
const wxLine=d=>{const w=WX[d.city];if(!w)return'';const s=sunT(calIso(9,d.day),w[0],w[1]);return `<p class="small muted wx">🌅 ${s[0]} · 🌇 ${s[1]} · 🌡 ${w[3]}–${w[2]}°C ${t('wx_typ')}</p>`};
function todayCard(td){
  const d=DAYS[td-1],h=hotelFor(td),nx=DAYS[td],bk=h&&hotelBooked(h),info=bk?bkOf(HOTELS.indexOf(h)):null,ci=h&&h.a[2]===td,co=h&&h.b[2]===td;
  const nm=nightName(h),du=dueOn(todayIso()).filter(x=>!x.done&&!x.open);
  return `<div class="card today-card"><h3>${t('todayT')} · ${t('d_day')} ${td}</h3><div class="day c-${d.city}" style="margin-top:6px"><div class="dnum"><b>${td}</b><span>${t('d_day')}</span></div><div><h3>${dot(d.city)}${L(d.t)}</h3><p>${dayTx(d)}</p>${wxLine(d)}</div></div>
  ${h?`<p style="margin-top:10px"><b>🏨 ${t('td_hotel')}:</b> ${bdi(nm)}${bk?' ✓':' ≈'}${ci?` · <b>${t('cal_ci')}</b>`:''}</p><p class="small"><a class="lk" href="${mapsUrl(nm+', Japan')}" target="_blank" rel="noopener">${ICO_PIN}${t('td_maps')}</a> <button type="button" class="chip" data-copy="${qa(nm)}">${t('td_copy')}</button></p>`:''}
  ${co?`<div class="callout">${t('cal_co')}</div>`:''}${ci&&info?bkBox(info,true):''}
  ${du.length?`<ul class="clean cal-due">${du.map(({c})=>`<li><span class="pill warn">${t('cal_due')}</span> ${L(c.x)}</li>`).join('')}</ul>`:''}
  ${nx?`<p class="small muted" style="margin-top:10px">${t('td_tom')}: <b>${L(nx.t)}</b></p>`:''}</div>`;
}
/* Where we sleep: one bar for the whole trip, a segment per stay (width = nights), plus a row per stay */
let tlSel=null;
function stayTimeline(){
  const tot=HOTELS.reduce((a,h)=>a+h.n,0);
  const seg=HOTELS.map((h,i)=>{const bk=hotelBooked(h);return `<button type="button" class="tl-s c-${h.c}${bk?' bk':''}${tlSel===i?' sel':''}" style="flex:${h.n}" data-tls="${i}" aria-pressed="${tlSel===i}" title="${qa(nightName(h))}"><b>${h.n}</b><em>${cityName(h.c)}</em></button>`}).join('');
  const rows=HOTELS.map((h,i)=>{const bk=hotelBooked(h),p=bk&&PAID[stayKey(i,bk.name)],trv=i>0&&HOTELS[i-1].c!==h.c;
    return `<button type="button" class="tl-r c-${h.c}" data-tlgo="${h.a[2]}"><span class="tl-d">${trv?'🚄 ':''}${dt(h.a,{day:'numeric',month:'short'})} → ${dt(h.b,{day:'numeric',month:'short'})}</span><span class="tl-n">${dot(h.c)}${bdi(nightName(h))}${bk?' ✓':' ≈'}</span><span class="tl-p small muted">${h.n} ${nw(h.n)}${p?` · ₪${Math.round(conv(p,'ILS')).toLocaleString('en')}`:''}</span></button>`}).join('');
  let det=`<p class="small muted">${t('tl_tap')}</p>`;
  if(tlSel!=null&&HOTELS[tlSel]){const h=HOTELS[tlSel],bk=hotelBooked(h),p=bk&&PAID[stayKey(tlSel,bk.name)],info=bk?bkOf(tlSel):null;
    det=`<div class="tl-detail c-${h.c}"><h4>${dot(h.c)}${bdi(nightName(h))}${bk?' ✓':' ≈'}</h4><p class="small">${dt(h.a,{day:'numeric',month:'short'})} → ${dt(h.b,{day:'numeric',month:'short'})} · ${h.n} ${nw(h.n)}${p?` · <b>₪${Math.round(conv(p,'ILS')).toLocaleString('en')}</b>`:''}</p><button type="button" class="chip" data-tlgo="${h.a[2]}">${t('tl_open')}</button></div>`}
  return `<div class="card tl"><h3>${t('tl_h').replace('{n}',tot)}</h3><div class="tl-bar">${seg}</div>${det}<details id="tlall" class="tl-all"><summary class="small">${t('tl_all')}</summary><div class="tl-rows">${rows}</div></details></div>`;
}
function vHome(){
  const td=tripDay(),over=tripOver();
  const cd=cdParts();
  let hero;
  if(td)hero=`<p>${t('inTrip')} <b>${nf(td)}</b></p>`;
  else if(over)hero=`<p>${t('afterTrip')}</p>`;
  else if(Date.now()>=TRIP_START_UTC)hero=`<p>${t('travelling')}</p>`;
  else hero=`<p>${t('cdl')}</p><div class="cd" id="cd">${['d','h','m','s'].map(k=>`<div><b data-u="${k}">${String(cd[k]).padStart(2,'0')}</b><span>${t('u.'+k)}</span></div>`).join('')}</div>`;
  const nCities=new Set(ROUTE.map(r=>r[0])).size,ck=checks();
  const nextTask=CHECKS.filter(c=>!ck[c.id]).sort((a,b)=>a.due<b.due?-1:1)[0];
  let nextCard;
  if(td)nextCard=todayCard(td);
  else if(nextTask)nextCard=`<div class="card"><h3>${t('next')}</h3><p><span class="pill">${t('due')} ${dt(nextTask.due.split('-').map((x,i)=>i==1?x-1:+x),{day:'numeric',month:'short',year:'numeric'})}</span></p><p style="margin-top:8px">${L(nextTask.x)}</p></div>`;
  else nextCard=`<div class="card"><h3>${t('next')}</h3><p>${t('allDone')}</p></div>`;
  const open=[];
  open.push(t('openBookA'));
  return `
  <div class="hero"><span class="jp jp-big" aria-hidden="true">日本</span><h1>${t('hero1')}</h1><p>${t('hero2').replace('{n}',nCities)}</p>${hero}${routeStrip()}<p class="small muted hl">${DAYS.length} ${tlab('days',DAYS.length,['день','дня','дней'])} · ${nCities} ${tlab('cities',nCities,['город','города','городов'])} · ${ORDER.length} ${t('tl.ppl')} · ${LEGS.length} ${t('tl.fl')}</p></div>
  ${stayTimeline()}
  ${planBar()}
  ${alertsCard()}
  ${over?'':`<div class="grid g2">${nextCard}<div class="card"><h3>${t('open')}</h3><ul class="clean">${open.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`}
  <details class="card fold"><summary><b>${t('crew')}</b></summary><div class="crew">${ORDER.map(k=>`<div class="card person"><img src="${IMG[k]||''}" alt=""><div><b>${bdi(L(PEOPLE[k].s))}</b><span class="small muted">${t('age')} ${PEOPLE[k].age}</span></div></div>`).join('')}</div>
  </div></details>
  <details class="card fold"><summary><b>${t('album')}</b></summary><div class="album">${ALBUM.map((p,i)=>`<figure class="polaroid" style="--r:${[-2.6,1.8,-1.2,2.8,-2][i%5]}deg" data-src="${IMG[p.img]||''}" tabindex="0" role="button"><img src="${IMG[p.img]||''}" alt="" loading="lazy"><figcaption>${p.who.map(k=>bdi(L(PEOPLE[k].s))).join(' · ')}</figcaption></figure>`).join('')}</div></details>`;
}
const ALBUM=[
  {img:'alb2',who:['shahar','alon','alina','liron','liam']},
  {img:'alb5',who:['evgeny','inessa']},
  {img:'alb1',who:['shahar','alon','liam','liron']},
  {img:'alb3',who:['shahar','alina']},
  {img:'alb4',who:['liron']}
];
let lbFrom=null;
const lbClose=()=>{const o=document.querySelector('.lightbox');if(!o)return;o.remove();if(lbFrom&&lbFrom.isConnected)lbFrom.focus({preventScroll:true});lbFrom=null};
document.addEventListener('click',e=>{
  const f=e.target.closest&&e.target.closest('.polaroid');
  if(f){const o=document.createElement('div');o.className='lightbox';o.innerHTML=`<img src="${f.dataset.src}" alt="">`;o.tabIndex=-1;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',t('album'));o.addEventListener('click',lbClose);document.body.appendChild(o);lbFrom=f;o.focus({preventScroll:true});return}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')lbClose();
  const lb=document.querySelector('.lightbox');if(lb&&e.key==='Tab'){e.preventDefault();lb.focus()}
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('polaroid')){e.preventDefault();e.target.click()}
});
/* ----- links ----- */
const MAPS_ADDR={'Hotel Resol Stay Akihabara':'Hotel Resol Stay Akihabara, 2-17-10 Kanda Sudacho, Chiyoda-ku, Tokyo 101-0041'};
const mapsUrl=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(MAPS_ADDR[q.replace(/, Japan$/,'')]||q);
const ICO_WEB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/></svg>';
const ICO_PIN='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z"/></svg>';
function links(name,q,extra){
  const u=LK[name]&&LK[name].url;
  return `<span class="lks">${u?`<a class="lk" href="${u}" target="_blank" rel="noopener">${ICO_WEB}${t('web')}</a>`:''}<a class="lk" href="${mapsUrl(q||name+', Japan')}" target="_blank" rel="noopener">${ICO_PIN}${t('maps')}</a>${extra||''}</span>`;
}

function cabin(l){
  const rows=[...new Set(ORDER.map(k=>l.seats[k].slice(0,-1)))].sort((x,y)=>x-y);
  const cols=(l.id===1||l.id===6)?['A','B','C','|','J','K','L']:['A','B','C','|','D','F','H','|','J','K','L'];
  let n=0;
  const r=rows.map(row=>`<div class="crow"><span class="rn">${row}</span>${cols.map(c=>{
    if(c==='|')return '<i class="aisle"></i>';
    const k=ORDER.find(k=>l.seats[k]===row+c);
    return k?`<span class="cs me" data-k="${k}" style="--i:${n++}" title="${row}${c} · ⁨${person(k)}\u2069"><img src="${IMG[k]||''}" alt="${person(k)}"></span>`:`<span class="cs"></span>`;
  }).join('')}</div>`).join('');
  return `<div class="cabin" aria-hidden="true"><svg class="cb-plane" viewBox="0 0 24 24"><path d="${PLANE_D}"/></svg><div class="cb-rows">${r}</div></div>`;
}
function legHtml(l){
  const nxt=l.d2[2]!==l.d1[2]||l.d2[1]!==l.d1[1];
  const seats=ORDER.map(k=>`<span class="seat" data-k="${k}"><img src="${IMG[k]||''}" alt=""><span>${person(k)}</span> <b>${l.seats[k]}</b></span>`).join('');
  return `<article class="leg"><div class="leg-head"><span class="fno">${l.f}</span><span class="small muted">${(l.id===1||l.id===6)?'Boeing 737-700':'Airbus A350-900'}</span><span class="pill">${dShort(l.d1)}</span></div>
  <div class="sched"><div class="ap"><b>${l.from}</b><span class="t">${l.t1}</span><small>${L(AP[l.from])}${l.term[0]!=='—'?` · ${t('f_term')} ${l.term[0].slice(1)}`:''}</small></div>
  <div class="mid"><span>${l.dur}</span><div class="line"></div></div>
  <div class="ap"><b>${l.to}</b><span class="t">${l.t2}</span><small>${L(AP[l.to])}${l.term[1]!=='—'?` · ${t('f_term')} ${l.term[1].slice(1)}`:''}</small>${nxt?`<small class="pill warn" style="display:inline-block;margin-top:4px">${t('f_next')} · ${dShort(l.d2)}</small>`:''}</div></div>
  ${cabin(l)}<div class="seats" aria-label="${t('f_seat')}">${seats}</div></article>`;
}
/* animated world route (TLV → ADD → ICN → NRT and back) */
function flightViz(){
  const P=(lo,la)=>[(lo-MAPWD.lo0)*MAPWD.k,(MAPWD.la0-la)*MAPWD.k].map(v=>Math.round(v));
  const pt={TLV:P(34.78,32.01),ADD:P(38.8,8.98),ICN:P(126.45,37.46),NRT:P(140.39,35.77)};
  const {TLV,ADD,ICN,NRT}=pt;
  const out=`M${TLV} Q${TLV[0]-24} ${(TLV[1]+ADD[1])/2} ${ADD} Q${(ADD[0]+ICN[0])/2} ${ADD[1]-330} ${ICN} Q${ICN[0]+60} ${ICN[1]-26} ${NRT}`;
  const back=`M${NRT} Q${ICN[0]+50} ${ICN[1]+34} ${ICN} Q${(ADD[0]+ICN[0])/2} ${ADD[1]-150} ${ADD} Q${ADD[0]+34} ${(TLV[1]+ADD[1])/2} ${TLV}`;
  const plane=c=>`<g><g transform="rotate(90) scale(1.5) translate(-12 -12)" fill="${c}" stroke="var(--surface)" stroke-width=".7"><path d="${PLANE_D}"/></g></g>`;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mv=(p,c,begin)=>reduce?'':`<g>${plane(c)}<animateMotion dur="14s" begin="${begin}" repeatCount="indefinite" rotate="auto" path="${p}"/></g>`;
  const lab=(k,dx,dy,anc)=>`<g><circle class="fv-dot" cx="${pt[k][0]}" cy="${pt[k][1]}" r="7"/><circle class="fv-ring" cx="${pt[k][0]}" cy="${pt[k][1]}" r="7"/><text x="${pt[k][0]+dx}" y="${pt[k][1]+dy}" text-anchor="${anc}" class="fv-t"><tspan class="fv-c">${k}</tspan><tspan x="${pt[k][0]+dx}" dy="22" class="fv-s">${L(AP[k])}</tspan></text></g>`;
  return `<div class="fviz" aria-hidden="true"><svg viewBox="0 0 ${MAPWD.w} ${MAPWD.h}" preserveAspectRatio="xMidYMid meet">
  <rect class="fv-sea" width="${MAPWD.w}" height="${MAPWD.h}"/><path class="fv-land" d="${MAPWD.land}"/>
  <path class="fv-route out" d="${out}"/><path class="fv-route back" d="${back}"/>
  ${lab('TLV',18,-14,'start')}${lab('ADD',18,-14,'start')}${lab('ICN',-16,34,'end')}${lab('NRT',16,36,'middle')}
  ${mv(out,'var(--accent)','0s')}${mv(back,'var(--c-fuji)','-7s')}
  </svg><div class="fv-key"><span><i class="o"></i>${t('fly_out')}</span><span><i class="b"></i>${t('fly_back')}</span></div></div>`;
}
function vFlights(){
  const out=LEGS.filter(l=>l.dir==='out'),back=LEGS.filter(l=>l.dir==='back');
  const grp=arr=>arr.map((l,i)=>legHtml(l)+(l.lay?`<div class="layover">${t('f_lay')} ${l.lay}</div>`:'')).join('');
  return `<h2>${t('f_h')}</h2>${flightViz()}
  <div class="callout">${t('f_tz')}</div>
  <div class="sec-title"><h2>${t('f_out')}</h2></div><div class="legs">${grp(out)}</div>
  <div class="sec-title"><h2>${t('f_back')}</h2></div><div class="legs">${grp(back)}</div>`;
}
/* ----- itinerary: stops, per-day maps (OSM tiles, Web Mercator; bare pins when offline) ----- */
let cityFilter='all';
const hotelFor=n=>HOTELS.find(h=>n>=h.a[2]&&n<h.b[2])||HOTELS.find(h=>h.b[2]===n);
const hotelLL=h=>{const bk=hotelBooked(h),l=bk&&stayLL(bk.name);return l||(h.name&&LK[h.name]&&LK[h.name].ll)||h.ll};
const hotelBooked=h=>{const i=HOTELS.indexOf(h);if(i<0)return null;const ss=stayState();return stayCands(i).find(x=>ss[stayKey(i,x.name)]==='b')||null};
/* day text names the default hotel of that stay (check-in lines); show the booked one instead */
const dayTx=d=>{const x=L(d.x),h=hotelFor(d.day),bk=h&&h.name&&hotelBooked(h);return bk&&bk.name!==h.name?x.split(h.name).join(bk.name):x};
const hotelPin=h=>{const bk=hotelBooked(h);return {k:'h',n:bk?bk.name:(h.c==='tokyo'?t('m_fin'):cityName(h.c)),ll:bk&&stayLL(bk.name)||hotelLL(h),tx:'🏨',c:h.c,apx:!bk}};
const foodPins=c=>{const f=FOOD.find(x=>x[0]===c);return f?f[1].filter(i=>FLL[i.n]).map(i=>({k:'f',n:i.n,q:i.q,ll:FLL[i.n],tx:'🍜',c})):[]};
const kmBetween=(a,b)=>Math.hypot((a[0]-b[0])*111,(a[1]-b[1])*91);
/* ----- one colour per day; line style = how you travel (walk dotted, transit dashed, Shinkansen thick, minivan solid) ----- */
const DCL=['#d6336c','#2f9e44','#1971c2','#f08c00','#7048e8','#0c8599','#e8590c','#5c940d'];
const dcolor=d=>DCL[(d-1)%DCL.length];
const MSTY={walk:{w:3,d:[.1,6],o:.95},rail:{w:3.2,d:[10,6],o:.95},bus:{w:3.2,d:[5,4],o:.95},shin:{w:5.5,d:[14,6],o:.95},car:{w:3.2,d:[],o:.95},taxi:{w:3.2,d:[],o:.95},tbd:{w:2,d:[.1,8],o:.45}};
const stLL=id=>[ST[id][1],ST[id][2]];
/* One day as a loop hotel → stops → hotel (day 1: airport → hotel), split into legs. h = {ll,apx} or null (no hotel end). */
function dayLoop(d,h,o){
  o=o||{};
  let st=(DAYPL[d]||[]).filter(id=>PL[id]).map(id=>({id,n:PL[id][0],ll:[PL[id][1],PL[id][2]]}));
  if(h&&o.maxKm)st=st.filter(p=>kmBetween(h.ll,p.ll)<=o.maxKm);
  const H=h?{h:1,ll:h.ll,apx:h.apx}:null;
  /* transfer day: the day starts at the previous night's hotel in the other city */
  const hn=hotelFor(d),hp=o.legs!==false&&d>1?hotelFor(d-1):null,tr=H&&hn&&hp&&hp.c!==hn.c,F=tr?{h:1,ll:hotelLL(hp),apx:!hotelBooked(hp),pv:hp}:H;
  const nodes=(F&&d!==1?[F]:[]).concat(st,H?[H]:[]);
  const dc=DLEGS[d],key=(DAYPL[d]||[]).join(','),dl=!dc||o.legs===false?null:Array.isArray(dc)?dc:dc[key];
  const LG=dl&&dl.length===nodes.length-1?dl:null,skip=o.cm&&tr;
  const segs=[],sts=[],items=[];
  nodes.forEach((n,i)=>{
    if(!i)return;
    const f=nodes[i-1];let [m,tm,ln,a,b,w0,w1]=LG?LG[i-1]:[];
    if(!m){const km=kmBetween(f.ll,n.ll);
      if((f.h&&f.apx)||(n.h&&n.apx))m='tbd';else if(km<1.2){m='walk';tm=Math.max(1,Math.round(km*12.5))}else m='rail'}
    const A=a&&ST[a]?{id:a,n:ST[a][0],ll:stLL(a)}:null,B=b&&ST[b]?{id:b,n:ST[b][0],ll:stLL(b)}:null;
    const edge=(p,q,mm)=>{if(!(skip&&i===1))segs.push({p,q,m:mm})};
    const wk=(p,q,min,hot)=>{if(min!==0)edge(p,q,min==null&&hot?'tbd':'walk')};
    if(A&&B){wk(f.ll,A.ll,w0,f.h);edge(A.ll,B.ll,m);wk(B.ll,n.ll,w1,n.h)}
    else if(A){wk(f.ll,A.ll,w0,f.h);edge(A.ll,n.ll,m)}
    else if(B){edge(f.ll,B.ll,m);wk(B.ll,n.ll,w1,n.h)}
    else edge(f.ll,n.ll,m);
    if(!(skip&&i===1))[A,B].forEach(x=>x&&!sts.some(y=>y.id===x.id)&&sts.push(x));
    items.push({m,t:tm,l:ln,A,B,w0,w1});
  });
  return {d,col:dcolor(d),segs,sts,items,nodes};
}
const dlegHtml=it=>{
  const mi={walk:'🚶',rail:'🚆',bus:'🚌',shin:'🚄',car:'🚐',taxi:'🚕',tbd:'🏨'}[it.m]||'🚆',w=x=>!x?'':x.g?`🚶 <bdi>${L({he:`הליכה ~${x.g}′${x.to?' ל-'+x.to:''} (מרווח לקבוצה)`,ru:`пешком ~${x.g}′${x.to?' до '+x.to:''} (запас для группы)`,en:`walk ~${x.g}′${x.to?' to '+x.to:''} (group allowance)`})}</bdi> `:`🚶 ${x}′ `;
  let x;
  if(it.m==='tbd')x=t('lg_tbd');
 else if(it.m==='walk')x=`🚶 ${it.l?`<bdi>${L(it.l)}</bdi>`:it.t?it.t+'′':''}`;
  else if(it.m==='taxi')x=`🚕 ${it.t?'~'+it.t+'′':t('lg_taxi')}`;
  else if(it.A||it.B){const l=it.l||'',pre=it.A&&l.match(/^🚕 (?:([\d–]+′) )?\+ /),post=l.match(/ \+ 🚕(?: ([\d–]+′))?$/),ln=l.slice(pre?pre[0].length:0,post?post.index:l.length),tx=m=>m[1]?`🚕 ${m[1]}`:'🚕';
    x=`${w(it.w0)}${pre?tx(pre)+' → ':''}${it.A?`🚉 ${bdi(it.A.n)} `:''}${ln.startsWith('🚐')?'':mi+' '}${ln?bdi(ln)+' ':''}${it.t?it.t+'′':''}${it.B?` 🚉 ${bdi(it.B.n)}`:''}${post?' → '+tx(post):''}${it.w1?` ${w(it.w1)}`:''}`;}
  else x=`${it.l&&it.l.startsWith('🚐')?'':mi+' '}${it.l?bdi(it.l):t('lg_tr')} ${it.t?it.t+'′':''}`;
  /* 🏨⋯ = unknown walk, shown on the side of the leg where it happens */
  const hm=it.m!=='tbd'&&it.m!=='walk',hh=`<span title="${t('lg_tbd')}">🏨⋯</span>`,h0=hm&&it.A&&it.w0==null?hh+' ':'',h1=hm&&it.B&&it.w1==null?' '+hh:'';
  return `<span class="lg lg-${it.m}"${it.m==='tbd'?'':' dir="ltr"'}>${h0}${x}${h1}</span>`;
};
const legKey=()=>['walk','rail','taxi','shin','car'].map(k=>`<span class="mk"><i class="k-${k}"></i>${{walk:'🚶',rail:'🚆',taxi:'🚕',shin:'🚄',car:'🚐'}[k]} ${t('lg_'+k)}</span>`).join('');
const MM={};let mmN=0;
function mapBox(pins,food,fitFood,h,city,route,lp){
  const id='mm'+(++mmN);MM[id]={f:1,c:null,pins,food,city,route,lp,dsel:null,fit:fitFood?pins.concat(food):pins};
  return `<div class="mmw"><div class="mm" id="${id}" style="height:${h||280}px" dir="ltr"><svg role="group" aria-label="${t('d_cmap')}"></svg><div class="mapctl mmctl"><button type="button" data-mz="1" aria-label="+">+</button><button type="button" data-mz="-1" aria-label="−">−</button><button type="button" data-mz="0" aria-label="reset">⌖</button></div></div><div class="mm-cap small"></div>${lp?`<div class="mm-leg small"><div class="dl">${lp.days.length>1?`<b>${t('d_leg')}:</b> ${lp.days.map(d=>`<button type="button" class="dlb" data-dl="${d}" aria-pressed="false" style="--dc:${dcolor(d)}">${d}</button>`).join('')}`:''}</div><div class="mks">${legKey()}</div>${pins.some(p=>p.apx)?`<div class="muted">${t('d_apx')}</div>`:''}</div>`:''}<div class="mm-food small"></div></div>`;
}
const txw=(s,base)=>{let w=0;for(const ch of String(s)){const c=ch.codePointAt(0);w+=c>0x2E80?1.8:1}return w*base}; // CJK glyphs are ~1.8x wider than Latin/Hebrew/Cyrillic
const mmU=()=>Math.abs(mpx([35,139])[1]-mpx([35.01,139])[1])/1.11; // map units per km
function mmDraw(el){
  const m=MM[el.id],W=el.clientWidth,H=el.clientHeight;if(!m||!W||!H)return false;
  const fs0=m.dsel==null?m.fit:m.fit.filter(p=>p.k==='h'?(m.sel==null||m.pins[m.sel]===p):(p.k==='f'?false:!p.ds||p.ds.includes(m.dsel)));
  const F=(fs0.length?fs0:m.fit).map(p=>mpx(p.ll)),xs=F.map(a=>a[0]),ys=F.map(a=>a[1]);
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const MM_U=mmU(),cx=(x0+x1)/2,cy=(y0+y1)/2,minW=3*MM_U,ar=W/H;
  let w=Math.max(x1-x0,minW),h=Math.max(y1-y0,minW/ar);
  w=Math.max(w,h*ar);h=w/ar;w*=1.3;h*=1.3; // padding
  const zc=m.c||[cx,cy];w/=m.f;h/=m.f;
  const vx=zc[0]-w/2,vy=zc[1]-h/2,s=w/W; // user units per px
  m.s=s;m.fc=[cx,cy];el.classList.toggle('zoomed',m.f>1);
  const inside=p=>{const q=mpx(p.ll);return q[0]>vx+12*s&&q[0]<vx+w-12*s&&q[1]>vy+12*s&&q[1]<vy+h-12*s};
  const food=m.food.filter(inside);
  m.all=m.pins.concat(food);
  const placed=[];
  const pins=m.all.map((p,i)=>{
    let [x,y]=mpx(p.ll);const k=placed.filter(q=>Math.hypot(q[0]-x,q[1]-y)<15*s).length;
    if(k){const a=k*2.2;x+=Math.cos(a)*14*s;y+=Math.sin(a)*14*s}
    placed.push([x,y]);
    const r=p.k==='h'?15:p.k==='f'?10:p.k==='t'?9:12,fs=p.k==='s'?12:p.k==='h'?15:11;
    const dd=m.dsel!=null&&p.ds&&!p.ds.includes(m.dsel);
    return `<g tabindex="0" role="button" aria-label="${qa(p.n)}" class="mp k-${p.k}${p.apx?' apx':''}${p.k==='h'&&m.sel!=null?(i===m.sel?' sel':' dim'):''}${dd?' dim':''}" data-i="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})" style="--c:${p.dc||`var(--c-${p.c})`}"><circle r="${r}"/><text y="${fs*.36}" text-anchor="middle" style="font-size:${fs}px">${p.tx}</text></g>`;
  });
  if(m.sel!=null&&pins[m.sel])pins.push(pins.splice(m.sel,1)[0]); // selected hotel on top
  const pinSvg=pins.join('');
  // route, grid, labels
  const sx=ll=>{const q=mpx(ll);return[(q[0]-vx)/s,(q[1]-vy)/s]}; // px in viewport
  let route='';
  if(m.lp){
    const sel=m.lp.sel?(m.sel!=null&&m.pins[m.sel]?{ll:m.pins[m.sel].ll}:null):null;
    route=m.lp.days.filter(dd=>m.dsel==null||dd===m.dsel).map(dd=>{
      const LP=dayLoop(dd,m.lp.sel?sel:m.lp.h(dd),{maxKm:m.lp.maxKm,legs:!m.lp.sel,cm:m.lp.days.length>1});
      return LP.segs.map(g=>{const a=mpx(g.p),b=mpx(g.q),y=MSTY[g.m]||MSTY.rail;
        return `<path class="m-leg" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${LP.col}" stroke-width="${(y.w*s).toFixed(2)}" stroke-dasharray="${y.d.length?y.d.map(v=>(v*s).toFixed(2)).join(' '):'none'}" opacity="${y.o}"/>`}).join('')}).join('')}
  const gk=[.2,.5,1,2,5,10,20,50,100,200].find(k=>k*MM_U/s>=70)||200,gs=gk*MM_U;let grid='';
  for(let gx=Math.ceil(vx/gs)*gs;gx<vx+w;gx+=gs)grid+=`M${gx.toFixed(1)} ${vy.toFixed(1)}V${(vy+h).toFixed(1)}`;
  for(let gy=Math.ceil(vy/gs)*gs;gy<vy+h;gy+=gs)grid+=`M${vx.toFixed(1)} ${gy.toFixed(1)}H${(vx+w).toFixed(1)}`;
  const boxes=[],hit=b=>boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
  m.all.forEach((p,i)=>{const[x,y]=sx(p.ll);boxes.push([x-14,y-14,x+14,y+14])});
  const lab=(txt,x,y,r,cls)=>{const tw=txw(txt,6.4)+4;let ax='start',lx=x+r+4,b;
    b=[lx,y-8,lx+tw,y+8];if(b[2]>W-4||hit(b)){ax='end';lx=x-r-4;b=[lx-tw,y-8,lx,y+8];if(b[0]<4||hit(b))return''}
    boxes.push(b);return `<text class="${cls}" x="${(vx+lx*s).toFixed(1)}" y="${(vy+(y+4)*s).toFixed(1)}" text-anchor="${ax}" style="font-size:${(11*s).toFixed(2)}px;stroke-width:${(3*s).toFixed(2)}px">${qa(txt)}</text>`};
  let labs=m.pins.filter(p=>p.k!=='f'&&!(m.route==='seq'&&p.k==='h'&&m.pins[m.sel]!==p)).map(p=>{const[x,y]=sx(p.ll);return lab(p.n.replace(/ \(.*\)$/,'')+(p.apx?' ≈':''),x,y,p.k==='h'?15:p.k==='t'?9:12,'ml')}).join('');
  const ctx=(CTX[m.city]||[]).map(c=>{const[x,y]=sx([c[1],c[2]]);if(x<8||x>W-8||y<8||y>H-8)return'';
    const L2=lab(c[0],x,y,3,'ml ctx');return L2?`<circle class="ctxd" cx="${(vx+x*s).toFixed(1)}" cy="${(vy+y*s).toFixed(1)}" r="${(3*s).toFixed(2)}"/>`+L2:''}).join('');
  // scale bar
  const km=[.2,.5,1,2,5,10,20,50,100,200].find(k=>k*MM_U/s>=60)||200,bw=km*MM_U;
  const sb=`<g transform="translate(${(vx+14*s).toFixed(1)} ${(vy+h-14*s).toFixed(1)}) scale(${s.toFixed(4)})" class="mm-sb"><path d="M0 -5V0H${(bw/s).toFixed(0)}V-5"/><text x="${(bw/s/2).toFixed(0)}" y="-8" text-anchor="middle">${km<1?km*1000+' m':km+' km'}</text></g>`;
  const svg=el.querySelector('svg');
  svg.setAttribute('viewBox',`${vx.toFixed(1)} ${vy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  svg.innerHTML=`<rect class="m-sea" x="-5000" y="-5000" width="10000" height="10000"/><path class="m-land" d="${MAPJP.jp}" stroke-width="${(1*s).toFixed(2)}"/><path class="mm-grid" d="${grid}" stroke-width="${s.toFixed(2)}"/>${route}${ctx}${sb}${pinSvg}${labs}`;
  const fb=el.parentNode.querySelector('.mm-food');
  fb.innerHTML=food.length?`<b>🍜 ${t('d_food')}:</b> ${food.map(f=>`<a class="fchip" href="${mapsUrl(f.q)}" target="_blank" rel="noopener">${bdi(f.n)}</a>`).join('')}`:'';
  return true;
}
const mmIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&mmDraw(e.target)){e.target.dataset.d=1;mmIO.unobserve(e.target)}}),{rootMargin:'250px'}):null;
function mmScan(root){root.querySelectorAll('.mm:not([data-d])').forEach(el=>{if(mmIO)mmIO.observe(el);else if(mmDraw(el))el.dataset.d=1})}
let mmT;addEventListener('resize',()=>{clearTimeout(mmT);mmT=setTimeout(()=>document.querySelectorAll('.mm[data-d]').forEach(mmDraw),200)});
const mmDrag={moved:false};
function mmZoom(b){
  const el=b.closest('.mm'),m=MM[el.id],k=+b.dataset.mz;if(!m)return;
  if(!k){m.f=1;m.c=null}else{m.f=Math.max(1,Math.min(24,m.f*(k>0?1.6:1/1.6)));if(m.f===1)m.c=null;else if(!m.c)m.c=m.fc.slice()}
  mmDraw(el);
}
document.addEventListener('wheel',e=>{ // stay/day maps: mouse-wheel zoom around the cursor, like the Map page
  const el=e.target.closest&&e.target.closest('.mm'),m=el&&MM[el.id];if(!m||!m.s||!(e.ctrlKey||e.metaKey))return; // plain wheel scrolls the page; Ctrl/Cmd+wheel zooms
  e.preventDefault();
  const r=el.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,zc=m.c||m.fc;
  const P=[zc[0]-el.clientWidth*m.s/2+px*m.s,zc[1]-el.clientHeight*m.s/2+py*m.s];
  const f=Math.max(1,Math.min(24,m.f*(e.deltaY<0?1.25:.8)));if(f===m.f)return;
  const s2=m.s*m.f/f;m.f=f;
  m.c=f===1?null:[P[0]-(px-el.clientWidth/2)*s2,P[1]-(py-el.clientHeight/2)*s2];
  mmDraw(el);
},{passive:false});
(()=>{let d=null;
  document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('.mm');if(!el||e.target.closest('.mmctl')||(e.pointerType!=='mouse'&&!el.classList.contains('zoomed')))return;const m=MM[el.id];if(!m)return;d={el,m,x:e.clientX,y:e.clientY,c:(m.c||m.fc).slice(),id:e.pointerId}});
  document.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(!d.on){if(Math.hypot(dx,dy)<5)return;d.on=true;mmDrag.moved=true;d.el.setPointerCapture&&d.el.setPointerCapture(d.id)}
    d.m.c=[d.c[0]-dx*d.m.s,d.c[1]-dy*d.m.s];mmDraw(d.el)});
  const end=()=>{d=null;setTimeout(()=>mmDrag.moved=false,0)};
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
})();
function mmSel(w,i){ // stay maps: highlight one hotel (pin + card, moved to the front of the list); null = show all again, original order
  const el=w.querySelector('.mm'),m=MM[el.id],p=i==null?null:m.pins[i];
  m.sel=p?i:null;mmDraw(el);
  const body=w.closest('.stay-body'),cards=body?[...body.querySelectorAll('.sc[data-hi]')]:[],grid=cards[0]&&cards[0].parentNode;
  if(grid){if(!grid._o)grid._o=[...grid.children];grid._o.forEach(c=>grid.appendChild(c))} // back to original order
  cards.forEach(c=>{const on=p&&c.dataset.hi===String(p.tx);c.classList.toggle('sel',!!on);c.classList.toggle('dimc',!!p&&!on);if(on)grid.prepend(c)});
  if(!p&&grid)grid._o=null;
}
function mmPick(b){
  const w=b.closest('.mmw'),m=MM[w.querySelector('.mm').id],p=m&&m.all[+b.dataset.i];if(!p)return;
  if(m.route==='seq'&&p.k==='h'){mmSel(w,+b.dataset.i);return}
  w.querySelector('.mm-cap').innerHTML=`<b>${p.tx} ${bdi(p.n)}</b> <a class="lk" href="${mapsUrl(p.q||p.n+', Japan')}" target="_blank" rel="noopener">${ICO_PIN}${t('maps')}</a>`;
}
function dayStops(){
  const g=[];DAYS.forEach(d=>{const l=g[g.length-1];if(l&&l.city===d.city)l.days.push(d);else g.push({city:d.city,days:[d]})});return g;
}
const socLv=d=>d.city==='tokyo'&&SOC.days[d.day]||'';
const hotelRef=h=>h?{ll:hotelLL(h),apx:!hotelBooked(h)}:null;
const tri3=a=>L({he:a[0],ru:a[1],en:a[2]});
const dplanHtml=(p,cls,l)=>`<dl class="${cls}">${l.map(r=>`<div class="${r[0]}"><dt>${tri3(DPL[r[0]])}</dt><dd>${L({he:r[1],ru:r[2],en:r[3]})}</dd></div>`).join('')}</dl>`;
const dplanOf=n=>(MTM&&DPLAN_M[n])||DPLAN[n];
const dplanBody=P=>dplanHtml(P,'dtl',P.rows)+(P.notes.length?dplanHtml(P,'dnotes',P.notes):'');
const dmoreHtml=d=>`<details class="dmore"><summary>${tri3(DPL.more)}</summary><p>${dayTx(d)}</p></details>`;
/* Google Maps directions, one link per leg of the day. Transit does not take waypoints, so only a short walking day gets a single link. */
const gDir=(a,b,m,via)=>`https://www.google.com/maps/dir/?api=1&origin=${a.join(',')}&destination=${b.join(',')}${via&&via.length?'&waypoints='+via.map(p=>p.join(',')).join('%7C'):''}&travelmode=${m}`;
function navHtml(d,LP){
  const N=LP.nodes;if(N.length<2)return '';
  const name=x=>{if(!x.h)return bdi(x.n);const p=hotelPin(x.pv||hotelFor(d));return `🏨 ${bdi(p.n)}${p.apx?' ≈':''}`};
  const link=(href,m,tx)=>`<a href="${href}" target="_blank" rel="noopener"><span>${tx}</span><small>${{walking:'🚶',transit:'🚆',driving:'🚐'}[m]} ${t('nav_'+m)}</small></a>`;
  const arrow=lang==='he'?'←':'→';
  const legs=N.slice(1).map((b,i)=>{const a=N[i],m=kmBetween(a.ll,b.ll)<1?'walking':LP.items[i].m==='car'?'driving':'transit';
    return `<li>${link(gDir(a.ll,b.ll,m),m,`${name(a)} ${arrow} ${name(b)}`)}</li>`}).join('');
  const via=N.slice(1,-1),near=via.length&&via.length<=3&&LP.items.every(x=>x.m!=='car')&&N.every(a=>N.every(b=>kmBetween(a.ll,b.ll)<=1.5));
  const all=near?`<li class="all">${link(gDir(N[0].ll,N[N.length-1].ll,'walking',via.map(x=>x.ll)),'walking',t('nav_day'))}</li>`:'';
  return `<details class="navm"><summary>${ICO_PIN}${t('nav')}</summary><ol>${all}${legs}</ol></details>`;
}
function dayCard(d,td){
  const h=hotelFor(d.day),LP=dayLoop(d.day,hotelRef(h)),col=LP.col;
  const pins=[];let n=0;
  const strip=LP.nodes.map((nd,i)=>{
    const leg=i?dlegHtml(LP.items[i-1]):'';
    if(nd.h){const hp=hotelPin(nd.pv||h);return leg+`<span class="pchip hot">🏨 ${bdi(hp.n)}${hp.apx?' ≈':''}</span>`}
    n++;pins.push({k:'s',n:nd.n,ll:nd.ll,tx:n,c:d.city,dc:col});
    return leg+`<a class="pchip" style="--c:${col}" href="${mapsUrl(nd.n+', Japan')}" target="_blank" rel="noopener"><b>${n}</b>${bdi(nd.n)}</a>`}).join('');
  if(h)pins.push(hotelPin(h));
  const n0=LP.nodes[0]||{};
  if(n0.pv)pins.push(hotelPin(n0.pv));
  LP.sts.forEach(x=>pins.push({k:'t',n:x.n,ll:x.ll,tx:'🚉',c:d.city,dc:col}));
  const P=dplanOf(d.day),stripHtml=`<div class="dstrip" style="--dc:${col}">${strip}</div>`;
  return `<article class="day c-${d.city}${td===d.day?' today':''}" id="day-${d.day}"><div class="dnum" style="--dc:${col}"><b>${d.day}</b><span>${dt(dayDate(d.day),{weekday:'short'})}<br>${dt(dayDate(d.day),{day:'numeric',month:'short'})}</span></div><div class="dbody"><h3><span>${L(d.t)}</span>${d.upd?`<span class="pill warn">${t('d_upd')}</span>`:''}${socLv(d)?`<span class="pill ${{hi:'ok',mid:'warn',low:''}[socLv(d)]}">⚽ ${L(SOC.lbl[socLv(d)])}</span>`:''}${(DAYPL[d.day]||[]).length>=5?`<span class="pill warn">⏱ ${t('d_tight')}</span>`:''}${td===d.day?`<span class="pill ok">${t('d_today')}</span>`:''}</h3>${P?stripHtml+dplanBody(P):`<p>${dayTx(d)}</p>`}${wxLine(d)}${h&&h.a[2]===d.day&&hotelBooked(h)?bkBox(bkOf(HOTELS.indexOf(h)),true):''}${d.opt?`<div class="callout"><b>${L(d.opt.t)}</b><br>${L(d.opt.x)}</div>`:''}${socLv(d)?`<div class="callout soc"><b>${L(SOC.h)} · ${L(SOC.lbl[socLv(d)])}</b><br>${L(SOC.x[socLv(d)])}</div>`:''}
  ${P?dmoreHtml(d):stripHtml}
  ${navHtml(d.day,LP)}
  <details class="dmap"${td===d.day?' open':''}><summary>🗺 ${t('d_map')}</summary>${pins.length?mapBox(pins,foodPins(d.city),false,260,d.city,true,{days:[d.day],h:()=>hotelRef(h)}):''}</details></div></article>`;
}
const dayCol=()=>{try{const a=JSON.parse(LS.g(('jp27.daycol.a'),'[]'));return Array.isArray(a)?a:[]}catch(e){return[]}};
function stopHtml(s,td){
  const f=s.days[0].day,l=s.days[s.days.length-1].day;
  const hs=HOTELS.filter(h=>h.c===s.city&&h.a[2]>=f&&h.a[2]<=l);
  const nights=hs.reduce((a,h)=>a+h.n,0),h0=hs[0]&&hotelLL(hs[0]);
  const seen={},pins=[],sts=[],days=s.days.map(d=>d.day);
  s.days.forEach(d=>{(DAYPL[d.day]||[]).forEach(id=>{
    const p=PL[id];if(!p)return;
    if(seen[id]){seen[id].ds.push(d.day);return}
    pins.push(seen[id]={k:'s',n:p[0],ll:[p[1],p[2]],tx:d.day,c:s.city,dc:dcolor(d.day),ds:[d.day]});
  });
    const LP=dayLoop(d.day,hotelRef(hotelFor(d.day)),{cm:true});
    LP.sts.forEach(x=>{const o=sts.find(y=>y.id===x.id);if(o)o.ds.push(d.day);else sts.push({id:x.id,k:'t',n:x.n,ll:x.ll,tx:'🚉',c:s.city,ds:[d.day]})});
  });
  hs.forEach(h=>pins.push(hotelPin(h)));
  sts.forEach(x=>pins.push(x));
  const food=h0?foodPins(s.city).filter(p=>kmBetween(h0,p.ll)<=20):[];
  const col=dayCol().includes(f);
  return `<section class="stop c-${s.city}"><div class="stop-h stay-h" data-dcol="${f}" role="button" tabindex="0" aria-controls="dyb-${f}" aria-expanded="${!col}"><span class="chev" aria-hidden="true">▾</span><h3>${dot(s.city)}${cityName(s.city)}</h3><span class="pill">${dt(dayDate(f),{day:'numeric',month:'short'})}${f===l?'':' – '+dt(dayDate(l),{day:'numeric',month:'short'})}${nights?` · ${nights} ${nw(nights)}`:''}</span></div>
  <div class="stay-body" id="dyb-${f}"${col?' hidden':''}>
  ${hs.length?`<div class="small muted stop-hotels">🏨 ${hs.map(h=>{const bk=hotelBooked(h);return bdi((bk&&bk.name)||h.name||(h.c==='tokyo'?t('m_fin'):cityName(h.c)))+(bk?' ✓':'')}).join(' · ')}</div>`:''}
  <details class="smap" open><summary>🗺 ${t('d_cmap')}</summary>${pins.length?mapBox(pins,food,true,320,s.city,true,{days,h:d=>hotelRef(hotelFor(d))}):''}</details>
  <div class="days">${s.days.map(d=>dayCard(d,td)).join('')}</div></div></section>`;
}
const mmPurge=sel=>{for(const k in MM){const el=document.getElementById(k);if(!el||el.closest(sel)){delete MM[k];if(el&&mmIO)mmIO.unobserve(el)}}};
const SUB0={days:'cal',tips:'tr',plan:'bud'},SUB=(()=>{try{return Object.assign({},SUB0,JSON.parse(LS.g('jp27.sub','{}'))||{})}catch(e){return Object.assign({},SUB0)}})();
const subTabs=(v,l)=>`<div class="seg subseg" role="group">${l.map(x=>`<button type="button" data-sub="${v}:${x[0]}" aria-pressed="${SUB[v]===x[0]}">${t(x[1])}</button>`).join('')}</div>`;
const setSub=(v,k)=>{SUB[v]=k;LS.s('jp27.sub',JSON.stringify(SUB))};
function vDays(){
  mmPurge('#v-days');
  const td=tripDay();
  const chips=['all',...new Set(ROUTE.map(r=>r[0]).filter(c=>CITY[c]))].map(c=>`<button class="chip" type="button" data-f="${c}" aria-pressed="${cityFilter===c}">${c==='all'?t('d_all'):dot(c)+cityName(c)}</button>`).join('');
  const dc=dayCol();
  const cal=SUB.days==='cal';
  const jump=`<nav class="jump" aria-label="${t('d_jump')}">${DAYS.map(d=>`<button type="button" class="jd c-${d.city}" data-calfull="${d.day}" aria-label="${t('d_day')} ${d.day}">${d.day}</button>`).join('')}</nav>`;
  const pane=cal?`<p class="noprint" style="margin-bottom:12px"><button type="button" class="chip" id="icstrip">${t('d_ics')}</button></p><div id="calbox">${calHtml()}</div>`
   :`<p class="noprint" style="margin-bottom:12px"><button type="button" class="chip" id="prbtn">${t('d_print')}</button></p>${jump}${planBar()}<details class="card soc-note"><summary><b>${L(SOC.h)}</b></summary><p class="small">${L(SOC.note)}</p></details><div class="filters" id="flt">${chips}</div>${dayStops().filter(s=>cityFilter==='all'||s.city===cityFilter).map(s=>stopHtml(s,td)).join('')}`;
  return `<div class="sec-title"><h2>${t('d_h')}</h2>${cal?'':`<button type="button" class="chip" data-dall="${dc.length?'x':'c'}">${t(dc.length?'st_expall':'st_colall')}</button>`}</div>${subTabs('days',[['cal','sb_cal'],['days','sb_days']])}${pane}`;
}
/* Stay: Booking.com candidates per city, with pros/cons and a local booked/archived state */
let stayEdit=false;
const stayCol=()=>{try{const a=JSON.parse(LS.g(('jp27.staycol.a'),'[]'));return Array.isArray(a)?a:[]}catch(e){return[]}};
/* Stay marks (b booked, a archived, d erased) live in the committed file stay-state.json, embedded at build time as STAY_BASE.
   On localhost (python serve.py) the file is the single source of truth and every change is written back to it, so a build commits it.
   On the published site the file is the baseline and each browser keeps only its own differences in localStorage ('' = cleared locally). */
const STAY_BASE=window.STAY_BASE||{};
const DEV=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
let stayMem=null; // fallback copy when localStorage is unavailable
const stayLocal=()=>{if(DEV)return {};try{const raw=LS.g('jp27.stay',null);if(raw==null&&stayMem)return stayMem;const l=JSON.parse(raw||'{}')||{};let dirty=false;
  const OLD='ZAITO Tokyo (Shin-okachimachi)',NEW='新御徒町駅徒歩3分 ZAITO Tokyo Okachimachi Hotel';
  for(const k of Object.keys(l))if(k.endsWith('|'+OLD)){const nk=k.replace(OLD,NEW);if(!(nk in l))l[nk]=l[k];delete l[k];dirty=true} /* renamed hotel: keep its mark; the new key wins if both exist */
  if(dirty){LS.s('jp27.stay',JSON.stringify(l));if(LS.g('jp27.stay',null)==null)stayMem=l}
  return l}catch(e){return stayMem||{}}};
const stayState=()=>{const s=Object.assign({},STAY_BASE),l=stayLocal();for(const k in l){if(l[k]==='')delete s[k];else s[k]=l[k]}return s};
function stayCommit(s){ // s = desired merged state
  if(DEV){for(const k in STAY_BASE)delete STAY_BASE[k];Object.assign(STAY_BASE,s);
    fetch('/api/stay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(s)}).then(r=>{if(!r.ok)throw 0}).catch(()=>console.warn('stay-state.json was not saved: run "python serve.py" instead of a plain file server'));return}
  const l={};for(const k of new Set([...Object.keys(STAY_BASE),...Object.keys(s)]))if(s[k]!==STAY_BASE[k])l[k]=(k in s)?s[k]:'';
  LS.s('jp27.stay',JSON.stringify(l));if(LS.g('jp27.stay',null)==null)stayMem=l;
  staySync(s);
}
/* index.html opened straight from disk (file://): if "python serve.py" happens to be running, mirror the state into stay-state.json too (silently skipped otherwise) */
function staySync(s){if(location.protocol!=='file:')return;
  fetch('http://localhost:8000/api/stay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(s)}).catch(()=>{})}
if(location.protocol==='file:'&&Object.keys(stayLocal()).length)staySync(stayState());
const stayCands=i=>{const h=HOTELS[i];return h&&h.name?[{name:h.name,x:h.x},...(h.opts||[]).filter(o=>o[1].en.startsWith('★')).map(o=>({name:o[0],x:o[1]}))]:[]};
function stayAct(a,k){
  const [ki]=k.split('|'),s=stayState(),i=HOTELS.findIndex((h,j)=>(h.k??j)===+ki); // key index is the stable hotel id, not the position in HOTELS
  if(a==='b'){if(s[k]==='b')delete s[k];else s[k]='b'}
  else if(a==='a')s[k]='a';
  else if(a==='r'||a==='u')delete s[k];
  else if(a==='d')s[k]='d';
  else if(a==='only')stayCands(+i).forEach(c=>{const kk=stayKey(i,c.name);if(s[kk]==='d')return;if(kk===k)s[kk]='b';else s[kk]='a'});
  stayCommit(s);
}
const bl=(a,cls)=>a.length?`<ul class="pcl ${cls}">${a.map(x=>`<li>${L(x)}</li>`).join('')}</ul>`:'';
function stayCourse(h){
  const days=DAYS.filter(d=>d.city===h.c&&d.day>=h.a[2]&&d.day<=h.b[2]);
  if(!days.length)return '';
  const rows=days.map(d=>{const pl=(DAYPL[d.day]||[]).map(id=>PL[id]&&PL[id][0]).filter(Boolean);
    return `<li><b>${t('st_day')} ${d.day}</b> · ${L(d.t)}${pl.length?`<span class="muted"> — ${pl.map(bdi).join(' · ')}</span>`:''}</li>`}).join('');
  return `<div class="course"><b>🗺 ${t('st_course')}</b><ul>${rows}</ul></div>`;
}
/* Booking.com: a direct property URL when we have one (HGEO.bk), otherwise a search for the exact name on the stay dates for the whole group */
const isoD=a=>new Date(Date.UTC(a[0],a[1],a[2])).toISOString().slice(0,10);
const bookUrl=(name,h)=>{
  const g=HGEO[name];if(g&&g.bk)return g.bk;
  const kids=ORDER.map(k=>+PEOPLE[k].age).filter(a=>a<18),adults=ORDER.length-kids.length;
  return 'https://www.booking.com/searchresults.html?ss='+encodeURIComponent(name)+'&checkin='+isoD(h.a)+'&checkout='+isoD(h.b)
    +'&group_adults='+adults+'&group_children='+kids.length+kids.map(a=>'&age='+a).join('')+'&no_rooms=2';
};
const stayLL=n=>(HGEO[n]&&HGEO[n].ll)||(LK[n]&&LK[n].ll)||null;
/* Map of one city's stay: lettered candidate hotels + the days' sights (numbered by itinerary day, joined in visiting order) */
/* Commute facts per candidate hotel: nearest known station, and the trip to each day's first stop (walk if under ~1.2 km, otherwise taxi / transit ≈ 12 min + 1.6 min per km). Straight-line estimates. */
function stayCommute(c,h){
  const ll=stayLL(c.name);if(!ll)return '';
  let ns=null;Object.keys(ST).forEach(id=>{const k=kmBetween(ll,stLL(id));if(k<=2.5&&(!ns||k<ns.k))ns={id,k}});
  const est=k=>k<1.2?`🚶 ${Math.max(1,Math.round(k*12.5))}′`:`🚕/🚆 ~${Math.round(12+k*1.6)}′`;
  const rows=DAYS.filter(d=>d.city===h.c&&d.day>=h.a[2]&&d.day<h.b[2]).map(d=>{
    const id=(DAYPL[d.day]||[]).find(x=>PL[x]);if(!id)return '';
    const k=kmBetween(ll,[PL[id][1],PL[id][2]]);
    const o=((HGEO[c.name]||{}).days||{})[d.day];
    return `<li><b style="color:${dcolor(d.day)}">${d.day}</b> ${o?L(o):est(k)} <span class="muted">${bdi(PL[id][0])}</span></li>`}).join('');
  const off=(HGEO[c.name]||{}).st;
  if(!off&&!ns&&!rows)return '';
  return `<div class="pcsec cm"><div class="pch">🧭 ${t('st_cm')}</div>${off?`<div>🚉 ${L(off)}</div>`:ns?`<div>🚉 ${t('st_nst')}: ${bdi(ST[ns.id][0])} · ${est(ns.k)}</div>`:''}${rows?`<ul class="cml">${rows}</ul>`:''}</div>`;
}
function stayMap(i,h,cands){
  const seen={},pins=[],days=[];
  DAYS.filter(d=>d.city===h.c&&d.day>=h.a[2]&&d.day<=h.b[2]).forEach(d=>{days.push(d.day);(DAYPL[d.day]||[]).forEach(id=>{
    if(!PL[id])return;
    if(seen[id]){seen[id].ds.push(d.day);return}
    pins.push(seen[id]={k:'s',n:PL[id][0],ll:[PL[id][1],PL[id][2]],tx:d.day,c:h.c,dc:dcolor(d.day),ds:[d.day]});
  })});
  const miss=[];
  cands.forEach((c,j)=>{const ll=stayLL(c.name);
    if(ll)pins.push({k:'h',n:c.name,ll,tx:String.fromCharCode(65+j),c:h.c,bk:bookUrl(c.name,h)});else miss.push(String.fromCharCode(65+j)+' '+c.name)});
  if(!pins.some(p=>p.k==='h'))return miss.length?`<div class="small muted">${t('st_nomap')} ${miss.map(bdi).join(' · ')}</div>`:'';
  return `<div class="stay-map"><div class="pch">🗺 ${t('st_map')}</div>${mapBox(pins,[],false,340,h.c,'seq',{days,sel:true})}<div class="small muted mapkey">${t('st_mapk')}</div>${miss.length?`<div class="small muted">${t('st_nomap')} ${miss.map(bdi).join(' · ')}</div>`:''}</div>`;
}
function stayCard(i,c,all,s,edit,letter,nAct){
  const b=stayBullets(i,c,all.map(o=>({f:stayFacts(o.x,stayKey(i,o.name))}))),k=stayKey(i,c.name),st=s[k]||'',f=b.f,ek=encodeURIComponent(k);
  const act=(a,lbl,cls)=>`<button type="button" class="${cls||'btn'}" data-st="${a}" data-k="${ek}">${t(lbl)}</button>`;
  const chips=`${f.price!=null?`<span class="pill">₪${f.price.toLocaleString('en')}</span>`:''}${f.rating!=null?`<span class="pill">★ ${f.rating}${f.reviews!=null?` (${f.reviews.toLocaleString('en')})`:''}</span>`:''}`;
  const acts=!edit?'':st==='a'?`<div class="stacts">${act('r','st_restore')}${act('d','st_del','btn del')}</div>`:`<div class="stacts">${act('b',st==='b'?'st_unbook':'st_book',st==='b'?'btn':'btn on')}${st==='b'?'':`${nAct>1?act('only','st_only'):''}${act('a','st_arch')}${act('d','st_del','btn del')}`}</div>`; // a booked hotel can't be archived/deleted until unmarked; "archive the rest" only makes sense with 2+ cards
  return `<article class="card hotel sc${st==='b'?' booked':''}${st==='a'?' arch':''}"${letter?` data-hi="${letter}"`:''}><div class="sc-h"><h3>${letter?`<span class="hlt">${letter}</span>`:''}${bdi(c.name)}</h3>${st==='b'?`<span class="pill ok">✔ ${t('st_booked')}</span>`:''}</div>
    <div class="sc-chips">${chips}</div>${links(c.name,null,`<a class="lk lk-bk" href="${bookUrl(c.name,HOTELS[i])}" target="_blank" rel="noopener">${ICO_WEB}${t('st_bk')}</a>`)}
    ${stayCommute(c,HOTELS[i])}
    ${b.rp.length||b.rc.length?`<div class="pcsec rt"><div class="pch">🗺 ${t('st_fit')}</div><div class="pcg">${bl(b.rp,'pro')}${bl(b.rc,'con')}</div></div>`:''}
    ${b.gp.length||b.gc.length?`<div class="pcsec"><div class="pcg">${bl(b.gp,'pro')}${bl(b.gc,'con')}</div></div>`:''}
    ${st==='b'?bkBox(bkOf(i,c.name)):''}
    ${acts}</article>`;
}
function vStay(){
  mmPurge('#v-stay');
  const s=stayState(),col=stayCol();
  const stops=HOTELS.map((h,i)=>{
    const every=stayCands(i),state=c=>s[stayKey(i,c.name)]||'';
    const all=every.filter(c=>state(c)!=='d'),gone=every.filter(c=>state(c)==='d');
    const active=all.filter(c=>state(c)!=='a').sort((a,b)=>(state(b)==='b')-(state(a)==='b')),arch=all.filter(c=>state(c)==='a');
    const nb=active.filter(c=>state(c)==='b').length;
    return `<section class="stop stay-stop c-${h.c}"><div class="stop-h stay-h" data-stcol="${i}" role="button" tabindex="0" aria-controls="stb-${i}" aria-expanded="${!col.includes(i)}"><span class="chev" aria-hidden="true">▾</span><h3>${dot(h.c)}${cityName(h.c)}</h3><span class="pill">${dt(h.a,{day:'numeric',month:'short'})} → ${dt(h.b,{day:'numeric',month:'short'})} · ${h.n} ${nw(h.n)}</span>${active.length||nb?(nb?`<span class="pill ok stbk">✔ ${t('st_booked')}</span>`:`<span class="pill stbk">${t('st_notbk')}</span>`):''}</div>
    <div class="stay-body" id="stb-${i}"${col.includes(i)?' hidden':''}>
    ${stayCourse(h)}
    ${stayMap(i,h,active)}
    ${nb>1?`<div class="callout">${t('st_multi')}</div>`:''}
    ${active.length?`<div class="grid g2">${active.map((c,j)=>stayCard(i,c,all,s,stayEdit,String.fromCharCode(65+j),active.length)).join('')}</div>`:`<div class="small muted">${t(every.length?'st_none':'st_nocand')}</div>`}
    ${arch.length?`<details class="archbox"><summary>${t('st_archived')} <span class="pill">${arch.length}</span></summary><div class="grid g2">${arch.map(c=>stayCard(i,c,all,s,true)).join('')}</div></details>`:''}
    ${stayEdit&&gone.length?`<details class="archbox"><summary>${t('st_deleted')} <span class="pill">${gone.length}</span></summary><ul class="clean">${gone.map(c=>`<li>${bdi(c.name)} <button type="button" class="btn" data-st="u" data-k="${encodeURIComponent(stayKey(i,c.name))}">${t('st_undel')}</button></li>`).join('')}</ul></details>`:''}</div></section>`;
  }).join('');
  return `<div class="sec-title"><h2>${t('s_h')}</h2><button type="button" class="chip" data-stall="${col.length?'x':'c'}">${t(col.length?'st_expall':'st_colall')}</button><button type="button" class="chip" data-stedit aria-pressed="${stayEdit}">✎ ${t(stayEdit?'st_done':'st_edit')}</button></div>${planBar()}${stayEdit?`<div class="callout">${t('st_hint')}</div>`:''}${stops}`;/* booking tip hidden: t('s_tip') string kept */
}
function foodRow(f){
  return `<li><div class="nm">${bdi(f.n)}${links(f.n,f.q)}</div><div class="small muted">${L(f.x)}</div></li>`;
}
/* Phrases: [japanese, romaji, meaning] */
const PHR=[
 {g:{he:'בסיסי',ru:'Основное',en:'Basics'},i:[
  ['こんにちは','konnichiwa',{he:'שלום (ביום)',ru:'Здравствуйте',en:'Hello'}],
  ['もう一度お願いします','mō ichido onegaishimasu',{he:'עוד פעם, בבקשה',ru:'Повторите, пожалуйста',en:'Once more, please'}],
  ['また来ます','mata kimasu',{he:'נבוא שוב',ru:'Мы придём ещё',en:'We will come again'}],
  ['ありがとうございます','arigatō gozaimasu',{he:'תודה',ru:'Спасибо',en:'Thank you'}],
  ['すみません','sumimasen',{he:'סליחה / תשומת לב בבקשה',ru:'Извините / позовите официанта',en:'Excuse me / sorry'}],
  ['はい / いいえ','hai / iie',{he:'כן / לא',ru:'Да / нет',en:'Yes / no'}],
  ['英語を話せますか？','eigo o hanasemasu ka?',{he:'אתם מדברים אנגלית?',ru:'Вы говорите по-английски?',en:'Do you speak English?'}],
  ['わかりません','wakarimasen',{he:'אני לא מבין',ru:'Я не понимаю',en:"I don't understand"}]]},
 {g:{he:'מסעדה',ru:'Ресторан',en:'Restaurant'},i:[
  ['7人です','nana-nin desu',{he:'אנחנו 7',ru:'Нас семеро',en:'Table for seven'}],
  ['これをください','kore o kudasai',{he:'את זה בבקשה (מצביעים)',ru:'Вот это, пожалуйста (показать)',en:'This one, please (pointing)'}],
  ['お会計をお願いします','okaikei o onegaishimasu',{he:'החשבון בבקשה',ru:'Счёт, пожалуйста',en:'The bill, please'}],
  ['おいしい！','oishii!',{he:'טעים!',ru:'Вкусно!',en:'Delicious!'}],
  ['いただきます / ごちそうさまでした','itadakimasu / gochisōsama deshita',{he:'בתיאבון / תודה על הארוחה',ru:'Приятного аппетита / спасибо за еду',en:'Before / after the meal'}],
  ['水をください','mizu o kudasai',{he:'מים בבקשה',ru:'Воды, пожалуйста',en:'Water, please'}]]},
 {g:{he:'אלרגיות',ru:'Аллергии',en:'Allergies'},i:[
  ['アレルギーがあります','arerugī ga arimasu',{he:'יש לי אלרגיה',ru:'У меня аллергия',en:'I have an allergy'}],
  ['ナッツ / 卵 / 乳製品 / 小麦 / 甲殻類','nattsu / tamago / nyūseihin / komugi / kōkakurui',{he:'אגוזים / ביצים / חלב / חיטה / סרטנים',ru:'Орехи / яйца / молочное / пшеница / ракообразные',en:'Nuts / egg / dairy / wheat / shellfish'}],
  ['入っていますか？','haitte imasu ka?',{he:'זה מכיל…?',ru:'Это содержит…?',en:'Does it contain…?'}]]},
 {g:{he:'תחבורה',ru:'Транспорт',en:'Transport'},i:[
  ['〜駅はどこですか？','… eki wa doko desu ka?',{he:'איפה תחנת …?',ru:'Где станция …?',en:'Where is … station?'}],
  ['このバスは〜に行きますか？','kono basu wa … ni ikimasu ka?',{he:'האוטובוס הזה נוסע ל…?',ru:'Этот автобус идёт до …?',en:'Does this bus go to …?'}],
  ['何番線ですか？','nan-ban-sen desu ka?',{he:'איזה רציף?',ru:'Какая платформа?',en:'Which platform?'}],
  ['〜までお願いします','… made onegaishimasu',{he:'ל… בבקשה (מונית)',ru:'До … пожалуйста (такси)',en:'To …, please (taxi)'}]]},
 {g:{he:'מלון וקניות',ru:'Отель и покупки',en:'Hotel & shopping'},i:[
  ['荷物を預かってもらえますか？','nimotsu o azukatte moraemasu ka?',{he:'אפשר להשאיר מזוודות?',ru:'Можно оставить багаж?',en:'Can you hold our luggage?'}],
  ['免税できますか？','menzei dekimasu ka?',{he:'אפשר החזר מס (פטור ממס)?',ru:'Можно tax-free?',en:'Can I get tax-free?'}],
  ['いくらですか？','ikura desu ka?',{he:'כמה זה עולה?',ru:'Сколько стоит?',en:'How much is it?'}],
  ['トイレはどこですか？','toire wa doko desu ka?',{he:'איפה השירותים?',ru:'Где туалет?',en:'Where is the toilet?'}]]},
 {g:{he:'חירום',ru:'Экстренное',en:'Emergency'},i:[
  ['助けてください','tasukete kudasai',{he:'עזרו לי',ru:'Помогите',en:'Please help'}],
  ['救急車を呼んでください','kyūkyūsha o yonde kudasai',{he:'קראו אמבולנס (119)',ru:'Вызовите скорую (119)',en:'Call an ambulance (119)'}],
  ['警察 110 / 救急・消防 119','keisatsu 110 / kyūkyū-shōbō 119',{he:'משטרה 110 / אמבולנס וכיבוי 119',ru:'Полиция 110 / скорая и пожарные 119',en:'Police 110 / ambulance & fire 119'}]]}];
const phrCard=()=>`<div class="sec-title"><h2>${t('ph_h')}</h2></div><div class="card phr">${PHR.map((g,gi)=>`<details><summary><b>${L(g.g)}</b></summary><ul class="clean">${g.i.map(x=>`<li><div class="ja" lang="ja">${x[0]}</div><div class="small muted" dir="ltr">${x[1]}</div><div>${L(x[2])}</div></li>`).join('')}</ul></details>`).join('')}</div>`;
function vTips(){
  const tr=TRANSPORT.map(r=>`<tr><td><b>${L(r.a)}</b></td><td>${L(r.n)}</td><td>${L(r.m)}<div class="small muted">${L(r.x)}</div></td></tr>`).join('');
  const ld=LAUNDRY.map(r=>`<tr><td><b>${L(r.w)}</b></td><td>${L(r.x)}</td></tr>`).join('');
  const fd=FOOD.map(f=>`<div class="card"><h3>${dot(f[0])} ${cityName(f[0])}</h3><ul class="clean flist">${f[1].map(foodRow).join('')}</ul></div>`).join('');
  const P={tr:`<h2>${t('t_tr')}</h2>${planBar()}<div class="card tscroll"><table class="table"><thead><tr><th></th><th>${t('t_days')}</th><th>${t('t_how')}</th></tr></thead><tbody>${tr}</tbody></table></div>`,
   food:`<div class="sec-title"><h2>${t('t_fd')}</h2></div><div class="callout">${t('t_fdn')}</div><div class="card" style="margin-bottom:14px"><h3>${t('t_chain')}</h3><ul class="clean flist cols">${CHAINS.map(foodRow).join('')}</ul></div><div class="grid g2">${fd}</div>`,
   prac:`<div class="sec-title"><h2>${t('t_ld')}</h2></div><div class="callout">${t('t_ldn')}</div><div class="card tscroll"><table class="table"><tbody>${ld}</tbody></table></div>${PX.prac.length?`<div class="card" style="margin-top:14px"><ul class="clean">${PX.prac.concat(PX2.prac).map(p=>`<li><b>${L(p.t)}</b><div class="small muted">${L(p.x)}</div></li>`).join('')}</ul></div>`:''}${phrCard()}`};
  return subTabs('tips',[['tr','sb_tr'],['food','sb_food'],['prac','sb_prac']])+P[P[SUB.tips]?SUB.tips:'tr'];
}

/* ----- map ----- */
const MP=MAPJP.proj;
const mpx=ll=>[(ll[1]-MP.lo0)*MP.c*MP.k,(MP.la0-ll[0])*MP.k];
function mapPins(){
  const a=[];
  a.push({id:'nrt',kind:'air',c:'tokyo',name:'Narita International Airport',label:t('m_air'),ll:[35.7720,140.3929],dx:10,dy:-6,anc:'start'});
  /* hotels are not booked yet: show the city; once a candidate is marked booked on the Stay page, show that hotel instead */
  const ss=stayState();
  HOTELS.forEach((h,i)=>{
    const bk=stayCands(i).find(c=>ss[stayKey(i,c.name)]==='b');
    if(bk)a.push({id:'h'+(h.k??i),kind:'hotel',c:h.c,name:bk.name,label:bk.name,ll:stayLL(bk.name)||h.ll,h,dx:0,dy:0});
    else a.push({id:'h'+(h.k??i),kind:'hotel',c:h.c,name:cityName(h.c),label:cityName(h.c),tbd:true,ll:h.ll,h,dx:0,dy:0});
  });
  /* Tokyo is visited twice: show one pin when both stays are the same (both unbooked, or the same hotel booked), two otherwise */
  const t0=a.find(p=>p.id==='h0'),t6=a.find(p=>p.id==='h6');
  if(t0&&t6&&t0.name===t6.name){a.splice(a.indexOf(t6),1);t0.hs=[t0.h,t6.h]}
  a.forEach(p=>{if(!p.hs&&p.h)p.hs=[p.h]});
  if(MSM)a.push({id:'msm',kind:'stn',c:'fuji',name:'Mishima Station',label:t('m_msm'),ll:[35.1264,138.9108]}); // minivan pickup and return point (no Matsumoto stop)
  if(MTM)a.push({id:'mtm',kind:'stn',c:'matsumoto',name:'Matsumoto Station',label:t('m_mtm'),ll:[36.2300,137.9640]}); // pass-through stop (no overnight)
  a.forEach(p=>{const k=LK[p.name];if(k&&k.ll)p.ll=k.ll;});
  return a;
}
/* ordered stops of the route (flight in, hotels, flight out) with the leg between each pair */
function mapLegs(){
  const ids=HOTELS.map((h,i)=>'h'+(h.k??i)).filter(id=>MAP.pins.some(p=>p.id===id));
  if(MAP.pins.some(p=>p.id==='mtm'))ids.splice(ids.indexOf('h5')<0?ids.length:ids.indexOf('h5'),0,'mtm'); // the route goes through Matsumoto between Nagoya and Kawaguchiko
  if(!ids.includes('h6'))ids.push('h0'); // single Tokyo pin: the route returns to it before the flight home
  if(MAP.pins.some(p=>p.id==='msm')&&ids.indexOf('h5')!==-1){ids.splice(ids.indexOf('h5'),0,'msm');ids.splice(ids.length-1,0,'msm')} // minivan is picked up at Mishima and returned there: Nagoya -> Mishima -> Kawaguchiko -> Mishima -> Tokyo
  const seq=['nrt',...ids,'nrt'].map(id=>MAP.pins.find(p=>p.id===id));
  const key=p=>p.id==='nrt'?'air':p.id==='msm'?'mishima':p.c,nm=p=>p.id==='nrt'?t('m_air'):p.id==='msm'?'Mishima':cityName(p.c);
  return seq.slice(1).map((q,i)=>{const p=seq[i],l=HOPS[key(p)+'>'+key(q)];return {p,q,from:nm(p),to:nm(q),l}});
}
const LABDY={h0:-4,h6:20,h1:-20,h2:12,nrt:0,h3:0,h4:0,h5:-6,mtm:0,msm:14};
const PIN_G={air:'✈',hotel:'🏨',park:'🎢',stn:'🚉'};
let MAP={pins:[],vb:null,sel:null,names:false};
function vMap(){
  MAP.pins=mapPins();
  const list=MAP.pins.map(p=>`<li tabindex="0" data-pin="${p.id}"><span class="pg c-${p.c}">${PIN_G[p.kind]}</span><div class="nm"><b>${bdi(p.label)}</b>${p.hs?`<span class="small muted"> · ${p.hs.map(h=>dt(h.a,{day:'numeric',month:'short'})+' → '+dt(h.b,{day:'numeric',month:'short'})).join(' · ')}</span>`:''}${p.tbd?'':links(p.name,p.name+', Japan')}</div></li>`).join('');
  return `<h2>${t('m_h')}</h2>
  ${planBar()}
  <p class="small muted" style="margin-bottom:10px">${t('m_hint')}</p>
  <div class="mapwrap"><svg id="jmap" role="group" aria-label="${t('m_h')}"></svg>
   <div class="mapctl"><button type="button" data-z="1" aria-label="+">+</button><button type="button" data-z="-1" aria-label="−">−</button><button type="button" data-z="0" aria-label="reset">⌖</button></div>
   <label class="mapnames"><input type="checkbox" id="mnames" ${MAP.names?'checked':''}> ${t('m_names')}</label></div>
  <div class="card mapinfo" id="mapinfo"></div>
  <div class="sec-title"><h2>${t('m_list')}</h2></div><div class="card"><ul class="clean plist">${list}</ul></div>
  <div class="sec-title"><h2>${t('m_legs')}</h2></div><div class="card"><ul class="clean plist">${mapLegs().map(g=>`<li><span class="pg">${g.l?g.l.g:'➜'}</span><div class="nm"><b>${bdi(g.from)} → ${bdi(g.to)}</b><span class="small muted"> · ${g.l?L(g.l):''}</span></div></li>`).join('')}</ul></div>`;
}
function mapFit(){
  const svg=$('#jmap');if(!svg)return;
  const W=svg.clientWidth||360,H=svg.clientHeight||360;
  const xs=MAP.pins.map(p=>mpx(p.ll)[0]),ys=MAP.pins.map(p=>mpx(p.ll)[1]);
  let x0=Math.min(...xs)-90,x1=Math.max(...xs)+90,y0=Math.min(...ys)-80,y1=Math.max(...ys)+80;
  let w=x1-x0,h=y1-y0;const ar=W/H;
  if(w/h<ar){const nw=h*ar;x0-=(nw-w)/2;w=nw}else{const nh=w/ar;y0-=(nh-h)/2;h=nh}
  MAP.vb={x:x0,y:y0,w,h};MAP.fw=w;MAP.cw=svg.clientWidth;
}
function mapDraw(){
  const svg=$('#jmap');if(!svg||!MAP.vb)return;
  const W=svg.clientWidth||360,v=MAP.vb,s=v.w/W; // user units per px
  svg.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`);
  svg.style.touchAction=MAP.fw&&v.w<MAP.fw*.995?'none':'pan-y'; // unzoomed: let a vertical swipe scroll the page; zoomed: the map owns every gesture
  const legs=mapLegs();
  const rd='M'+[legs[0].p].concat(legs.map(g=>g.q)).map(p=>mpx(p.ll).map(n=>n.toFixed(1)).join(' ')).join('L');
  legs.forEach((g,i)=>{g.rev=legs.slice(0,i).some(h=>h.p===g.q&&h.q===g.p)}); // the way back over the same line (Kawaguchiko -> Mishima): shift its pill and arrow aside
  const side=(g,a,b,px)=>{if(!g.rev)return[0,0];const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;return[-dy/n*px*s,dx/n*px*s]};
  const pl=legs.filter(g=>g.l&&!(g.rev&&legs.some(h=>h.p===g.q&&h.q===g.p&&h.l&&L(h.l).split(' (')[0]===L(g.l).split(' (')[0]))).map(g=>{ // one pill per pair when both ways take the same time
    const a=mpx(g.p.ll),b=mpx(g.q.ll),o=side(g,a,b,26),tx=L(g.l).split(' (')[0];
    return {g,tx,w:Math.round(txw(tx,6.2)+34),x:(a[0]+b[0])/2+o[0],y:(a[1]+b[1])/2+o[1]};
  });
  for(let it=0;it<40;it++){ // collision pass: push overlapping pills apart vertically (pill is 20px tall)
    let moved=false;
    for(let i=0;i<pl.length;i++)for(let j=i+1;j<pl.length;j++){
      const A=pl[i],B=pl[j],ox=(A.w+B.w)/2+4-Math.abs(A.x-B.x)/s,oy=24-Math.abs(A.y-B.y)/s;
      if(ox>0&&oy>0){const d=(oy/2+1)*s*(A.y<=B.y?1:-1);A.y-=d;B.y+=d;moved=true}
    }
    if(!moved)break;
  }
  const pills=pl.map(({g,tx,w,x,y})=>
    `<g class="leg" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})"><rect x="${-w/2}" y="-10" width="${w}" height="20" rx="10"/><text y="4" text-anchor="middle">${g.l.g} ${tx}</text></g>`
  ).join('');
  const arrows=legs.map(g=>{ // small triangle just before each destination pin, pointing the way of travel
    const a=mpx(g.p.ll),b=mpx(g.q.ll),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(len<1)return '';
    const f=Math.min(0.85,Math.max(0.55,1-34*s/len)),o=side(g,a,b,7),x=a[0]+dx*f+o[0],y=a[1]+dy*f+o[1],ang=Math.atan2(dy,dx)*180/Math.PI;
    return `<path class="m-arrow" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s.toFixed(4)})" d="M7 0L-6 -6.5L-3 0L-6 6.5Z"/>`;
  }).join('');
  const pins=MAP.pins.map(p=>{
    const [x,y]=mpx(p.ll),on=MAP.sel===p.id,show=MAP.names||on||1/s>1.9;
    const lw=Math.round(txw(p.label,6.8)+18),ldy=LABDY[p.id]||0;
    const lab=show?`<g class="pl" transform="translate(0 ${ldy})"><rect x="22" y="-11" width="${lw}" height="22" rx="11"/><text x="31" y="4">${qa(p.label)}</text></g>`:'';
    return `<g tabindex="0" role="button" aria-label="${qa(p.label||p.name)}" class="pin${on?' on':''}${p.tbd?' tbd':''}" data-pin="${p.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})" style="--c:var(--c-${p.c})"><circle r="${on?19:16}" class="pc"/><text class="pe" y="5.5" text-anchor="middle">${PIN_G[p.kind]}</text>${lab}</g>`;
  }).join('');
  svg.innerHTML=`<rect class="m-sea" x="-5000" y="-5000" width="10000" height="10000"/><path class="m-land" d="${MAPJP.jp}" stroke-width="${(1*s).toFixed(2)}"/><path class="m-route" d="${rd}" stroke-width="${(2.5*s).toFixed(2)}" stroke-dasharray="${(7*s).toFixed(1)} ${(6*s).toFixed(1)}"/>${arrows}${pills}${pins}`;
  mapInfo();
}
function mapInfo(){
  const box=$('#mapinfo');if(!box)return;
  const p=MAP.pins.find(q=>q.id===MAP.sel);
  if(!p){box.innerHTML=`<p class="small muted">${t('m_hint')}</p>`;return}
  let sub='';
  if(p.hs)sub=p.hs.map(h=>`<p class="small muted">${dot(h.c)} ${cityName(h.c)} · ${dt(h.a,{day:'numeric',month:'short'})} → ${dt(h.b,{day:'numeric',month:'short'})} · ${h.n} ${nw(h.n)}</p>`).join('');
  box.innerHTML=`<h3>${PIN_G[p.kind]} ${bdi(p.label)}</h3>${sub}${p.tbd?'':links(p.name,p.name+', Japan')}<p class="small muted" style="margin-top:6px">${t('m_rec')}</p>`;
}
function mapZoom(f,cx,cy){
  const v=MAP.vb;if(!v)return;
  const nx=cx??v.x+v.w/2,ny=cy??v.y+v.h/2;
  const w=Math.max(40,Math.min(1800,v.w/f)),h=v.h*w/v.w;
  MAP.vb={x:nx-(nx-v.x)*w/v.w,y:ny-(ny-v.y)*h/v.h,w,h};mapDraw();
}
function mapInit(){
  if(!$('#jmap'))return;
  mapFit();mapDraw();
}
(function(){
  let drag=null,pinch=null,raf=0;
  const ptrs=new Map();
  const two=()=>{const a=[...ptrs.values()];return{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};
  document.addEventListener('pointerdown',e=>{
    const svg=e.target.closest&&e.target.closest('#jmap');if(!svg||!MAP.vb)return;
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){drag=null;pinch={...two(),vb:{...MAP.vb}};return}
    if(ptrs.size>2)return;
    drag={x:e.clientX,y:e.clientY,vb:{...MAP.vb},moved:false,pin:e.target.closest('[data-pin]')};
  });
  document.addEventListener('pointermove',e=>{
    const pt=ptrs.get(e.pointerId);if(pt){pt.x=e.clientX;pt.y=e.clientY}
    const svg=$('#jmap');
    if(pinch&&ptrs.size===2&&svg){
      const c=two(),r=svg.getBoundingClientRect(),v=pinch.vb;
      const w=Math.max(40,Math.min(1800,v.w*pinch.d/c.d)),h=v.h*w/v.w;
      const ux=v.x+(pinch.x-r.left)/r.width*v.w,uy=v.y+(pinch.y-r.top)/r.height*v.h;
      MAP.vb={x:ux-(c.x-r.left)/r.width*w,y:uy-(c.y-r.top)/r.height*h,w,h};
      if(!raf)raf=requestAnimationFrame(()=>{raf=0;mapDraw()});
      return;
    }
    if(!drag)return;if(!svg){drag=null;return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<5)return;
    drag.moved=true;const s=drag.vb.w/svg.clientWidth;
    MAP.vb={...drag.vb,x:drag.vb.x-dx*s,y:drag.vb.y-dy*s};
    svg.setAttribute('viewBox',`${MAP.vb.x} ${MAP.vb.y} ${MAP.vb.w} ${MAP.vb.h}`);
  });
  const end=e=>{
    const had=ptrs.delete(e.pointerId);
    if(pinch){if(ptrs.size<2){pinch=null;drag=null;mapDraw()}return}
    if(!drag){return}const d=drag;drag=null;if(!had)return;
    if(e.type==='pointercancel')return;
    if(d.moved){mapDraw();return}
    if(d.pin){MAP.sel=d.pin.dataset.pin;mapDraw()}
  };
  document.addEventListener('pointerup',end);
  document.addEventListener('pointercancel',end);
  document.addEventListener('keydown',e=>{ // keyboard access for map pins and the pin list
    if(e.key!=='Enter'&&e.key!==' ')return;const el=e.target;if(!el.matches)return;
    if(el.matches('#jmap .pin')){e.preventDefault();const id=el.dataset.pin;MAP.sel=id;mapDraw();const n=$('#jmap').querySelector('.pin[data-pin="'+id+'"]');if(n)n.focus()}
    else if(el.matches('.plist li[data-pin]')){e.preventDefault();el.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
    else if(el.matches('.mm .mp')){e.preventDefault();const mm=el.closest('.mm'),i=el.dataset.i;el.dispatchEvent(new MouseEvent('click',{bubbles:true}));const n=document.getElementById(mm.id).querySelector('.mp[data-i="'+i+'"]');if(n)n.focus()}
  });
  document.addEventListener('wheel',e=>{
    const svg=e.target.closest&&e.target.closest('#jmap');if(!svg)return;
    e.preventDefault();const r=svg.getBoundingClientRect(),v=MAP.vb;
    mapZoom(e.deltaY<0?1.25:.8,v.x+(e.clientX-r.left)/r.width*v.w,v.y+(e.clientY-r.top)/r.height*v.h);
  },{passive:false});
  document.addEventListener('click',e=>{
    const z=e.target.closest('.mapctl [data-z]');
    if(z){const k=+z.dataset.z;if(k)mapZoom(k>0?1.5:1/1.5);else{mapFit();mapDraw()}return}
    const li=e.target.closest('.plist [data-pin]');
    if(li&&!e.target.closest('a')){MAP.sel=li.dataset.pin;const p=MAP.pins.find(q=>q.id===MAP.sel);const c=mpx(p.ll);mapZoom(1,c[0],c[1]);MAP.vb.x=c[0]-MAP.vb.w/2;MAP.vb.y=c[1]-MAP.vb.h/2;mapDraw();$('#jmap').scrollIntoView({block:'center',behavior:'smooth'})}
  });
  document.addEventListener('submit',e=>{if(e.target.id!=='spform')return;e.preventDefault();const y=Math.round(+$('#spy').value);if(!(y>0))return;const l=spendL(),dd=todayIso();l.push({i:Date.now(),y,c:$('#spc').value,n:$('#spn').value.trim(),d:dd.slice(5)});LS.s('jp27.spend',JSON.stringify(l));renderView('plan');const b=$('#spendbox');if(b)b.open=true});
document.addEventListener('change',e=>{if(e.target.id==='mnames'){MAP.names=e.target.checked;mapDraw()}});
  addEventListener('resize',()=>{if(cur!=='map')return;const svg=$('#jmap');if(!svg||svg.clientWidth===MAP.cw)return;mapFit();mapDraw()}); // width change only: mobile address-bar show/hide must not reset zoom/pan
})();
/* ----- currency ----- */
const CURS={JPY:{s:'¥',n:'JPY'},USD:{s:'$',n:'USD'},ILS:{s:'₪',n:'ILS'}};
let cur$=LS.g('jp27.cur','JPY');if(!CURS[cur$])cur$='JPY';
let RATES={ypd:150,ils:3};
try{const r=JSON.parse(LS.g('jp27.rates','null'));if(r&&+r.ypd>0&&+r.ils>0)RATES={ypd:+r.ypd,ils:+r.ils}}catch(e){}
// yen -> currency
const conv=(y,c=cur$)=>c==='JPY'?y:c==='USD'?y/RATES.ypd:y/RATES.ypd*RATES.ils;
function money(y,c=cur$){
  let v=conv(y,c);
  v=c==='JPY'?Math.round(v/1000)*1000:Math.round(v/10)*10;
  return CURS[c].s+v.toLocaleString('en-US');
}
const mrange=(a,b,c=cur$)=>{const x=money(a,c),y=money(b,c);return x===y?`<bdi>${x}</bdi>`:`<bdi>${x}–${y.slice(CURS[c].s.length)}</bdi>`};
const compact=v=>v>=1e6?+(v/1e6).toFixed(2)+'M':v>=1000?+(v/1000).toFixed(v>=1e5?0:1)+'k':String(Math.round(v));
function niceStep(x){const p=Math.pow(10,Math.floor(Math.log10(x))),m=x/p;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
let budTable=false;
/* BUDGET with the accommodation row recomputed: booked hotels with a known price count at that price, the remaining nights stay at the estimate */
function budget(){
  const tot=HOTELS.reduce((a,h)=>a+h.n,0),ss=stayState();let nP=0,pY=0;
  HOTELS.forEach((h,i)=>{const c=stayCands(i).find(x=>ss[stayKey(i,x.name)]==='b'),p=c&&PAID[stayKey(i,c.name)];if(p){nP+=h.n;pY+=p}});
  if(!nP)return BUDGET;
  const b=BUDGET[0],f=v=>Math.round(pY+(tot-nP)*v/20),sfx={he:` · ${nP}/${tot} הוזמנו`,ru:` · забронировано ${nP}/${tot}`,en:` · ${nP}/${tot} booked`};
  return BUDGET.map((x,i)=>i?x:{...b,k:{he:b.k.he+sfx.he,ru:b.k.ru+sfx.ru,en:b.k.en+sfx.en},lo:f(b.lo),hi:f(b.hi)})}
/* Packing list: own ticks in localStorage 'jp27.pack' (per browser) */
const PACK=[
 {g:{he:'מסמכים וכסף',ru:'Документы и деньги',en:'Documents & money'},i:[
  ['pp',{he:'דרכונים (תוקף 6+ חודשים) לכל 7 הנוסעים',ru:'Паспорта (действ. 6+ мес.) на всех 7',en:'Passports (6+ months valid) for all 7'}],
  ['idp',{he:'רישיון נהיגה בינלאומי + רישיון ישראלי (לרכב בפוג׳י)',ru:'Международные права + израильские (машина у Фудзи)',en:'International driving permit + Israeli licence (Fuji car)'}],
  ['ins',{he:'ביטוח נסיעות – פוליסה ומספר חירום',ru:'Страховка – полис и номер экстренной связи',en:'Travel insurance policy + emergency number'}],
  ['cash',{he:'מזומן ין (רבים מקומות לא מקבלים כרטיס) וארנק מטבעות',ru:'Наличные иены (часто не берут карты) и кошелёк для монет',en:'Yen cash (many places are cash-only) and a coin purse'}],
  ['cc',{he:'כרטיס אשראי ללא עמלת חו״ל + כרטיס גיבוי',ru:'Карта без комиссии за границей + запасная',en:'No-foreign-fee credit card + a backup card'}],
  ['pr',{he:'הדפסת אישורי הזמנות (טיסות, מלונות) גם אופליין',ru:'Брони (рейсы, отели) – распечатки/офлайн',en:'Booking confirmations (flights, hotels), also offline'}]]},
 {g:{he:'אלקטרוניקה',ru:'Электроника',en:'Electronics'},i:[
  ['esim',{he:'eSIM / ראוטר כיס',ru:'eSIM / карманный роутер',en:'eSIM / pocket Wi-Fi'}],
  ['plug',{he:'מתאם שקע (יפן: 2 פינים שטוחים, 100V) ומפצל',ru:'Переходник (Япония: 2 плоских, 100V) и тройник',en:'Plug adapter (Japan: 2 flat pins, 100V) and a power strip'}],
  ['pb',{he:'סוללה ניידת וכבלים',ru:'Powerbank и кабели',en:'Power bank and cables'}],
  ['cam',{he:'מצלמה/כרטיסי זיכרון',ru:'Камера/карты памяти',en:'Camera / memory cards'}]]},
 {g:{he:'בגדים (אוקטובר: 12–24°)',ru:'Одежда (октябрь: 12–24°)',en:'Clothes (October: 12–24°C)'},i:[
  ['lay',{he:'שכבות: חולצות ארוכות, סוודר/פליז, ג׳קט קל',ru:'Слои: лонгсливы, кофта/флис, лёгкая куртка',en:'Layers: long sleeves, fleece, light jacket'}],
  ['rain',{he:'מעיל גשם/מטרייה מתקפלת',ru:'Дождевик/складной зонт',en:'Rain jacket / compact umbrella'}],
  ['shoe',{he:'נעלי הליכה נוחות שקל להסיר (מקדשים, מסעדות)',ru:'Удобная обувь, которую легко снять (храмы, рестораны)',en:'Comfortable slip-off walking shoes (temples, restaurants)'}],
  ['sock',{he:'גרביים ללא חורים (מוריד נעליים הרבה)',ru:'Целые носки (часто снимать обувь)',en:'Hole-free socks (shoes come off a lot)'}],
  ['onsen',{he:'בגד ים קל/מגבת קטנה לאונסן',ru:'Маленькое полотенце для онсэна',en:'Small towel for the onsen'}]]},
 {g:{he:'בריאות וילדים',ru:'Здоровье и дети',en:'Health & kids'},i:[
  ['med',{he:'תרופות אישיות + מרשם באנגלית (בדקו חוקיות ביפן)',ru:'Личные лекарства + рецепт на англ. (проверьте легальность)',en:'Personal medication + prescription in English (check it is legal in Japan)'}],
  ['kit',{he:'ערכת עזרה ראשונה, פלסטרים, כדורי נסיעה',ru:'Аптечка, пластыри, таблетки от укачивания',en:'First-aid kit, plasters, motion-sickness tablets'}],
  ['kid',{he:'צעצועים/משחקים לטיסה ולרכבות',ru:'Игры/занятия для перелёта и поездов',en:'Games/activities for flights and trains'}]]},
 {g:{he:'שונות',ru:'Разное',en:'Odds & ends'},i:[
  ['bag',{he:'תיק קטן לשקיות אשפה – אין פחים ברחוב',ru:'Пакет для мусора – урн на улицах нет',en:'Small bag for your rubbish – there are no street bins'}],
  ['tot',{he:'תיק גב יומי ושקית רב־פעמית',ru:'Дневной рюкзак и многоразовая сумка',en:'Day backpack and a reusable bag'}],
  ['gift',{he:'מתנות קטנות למארחים (אוקונומיאגה)',ru:'Небольшие подарки хозяевам',en:'Small gifts for hosts'}],
  ['lau',{he:'שקית כביסה/אבקה לכביסה במלון',ru:'Мешок для белья/порошок для стирки',en:'Laundry bag / detergent'}],
  ['sp',{he:'מקום פנוי במזוודה לקניות',ru:'Место в чемодане под покупки',en:'Spare space in the suitcase for shopping'}]]}];
const packSt=()=>{try{return JSON.parse(LS.g('jp27.pack','{}'))||{}}catch(e){return {}}};
const packCard=()=>{const st=packSt(),all=PACK.reduce((a,g)=>a+g.i.length,0),n=PACK.reduce((a,g)=>a+g.i.filter(x=>st[x[0]]).length,0);
  return `<details class="card pack"><summary><b>🧳 ${t('pk_h')}</b> <span class="pill ok" id="pkprog">${n} ${t('c_of')} ${all}</span></summary>${PACK.map(g=>`<h3 class="cgh" style="margin:12px 0 4px">${L(g.g)}</h3>`+g.i.map(x=>`<div class="todo pk${st[x[0]]?' done':''}"><input type="checkbox" data-pk="${x[0]}" id="pk-${x[0]}" ${st[x[0]]?'checked':''}><div><label for="pk-${x[0]}">${L(x[1])}</label></div></div>`).join('')).join('')}</details>`};
/* Spending tracker: entries in yen, kept in localStorage 'jp27.spend' (per browser) */
const SPC=[['food','🍜',{he:'אוכל',ru:'Еда',en:'Food'}],['trn','🚄',{he:'תחבורה',ru:'Транспорт',en:'Transport'}],['tix','🎟',{he:'כרטיסים',ru:'Билеты',en:'Tickets'}],['shop','🛍',{he:'קניות',ru:'Покупки',en:'Shopping'}],['oth','•',{he:'אחר',ru:'Другое',en:'Other'}]];
const spendL=()=>{try{const a=JSON.parse(LS.g('jp27.spend','[]'));return Array.isArray(a)?a:[]}catch(e){return[]}};
const spDate=d=>{const m=/^(\d\d)-(\d\d)$/.exec(d);return m?dt([2027,m[1]-1,+m[2]],{day:'numeric',month:'short'}):d||''};
const spendCard=open=>{const l=spendL(),tot=l.reduce((a,x)=>a+x.y,0),by=SPC.map(c=>[c,l.filter(x=>x.c===c[0]).reduce((a,x)=>a+x.y,0)]).filter(x=>x[1]);
  return `<details class="card spend" id="spendbox"${open?' open':''}><summary><b>💴 ${t('sp_h')}</b> <span class="pill ok">${money(tot/1)}</span></summary>
  <p class="small muted">${t('sp_n')}</p>
  <div class="tiles"><div class="tile"><b>${bdi(money(tot))}</b><span>${t('sp_tot')}</span></div><div class="tile"><b>${bdi(money(tot/ORDER.length))}</b><span>${t('pp')}</span></div></div>
  ${by.length?`<p class="small">${by.map(x=>`${x[0][1]} ${L(x[0][2])}: <bdi>${money(x[1])}</bdi>`).join(' · ')}</p>`:''}
  <form id="spform" class="sprow"><input type="number" id="spy" min="1" step="1" inputmode="numeric" placeholder="¥" aria-label="${t('sp_amt')}" required><select id="spc" aria-label="${t('sp_cat')}">${SPC.map(c=>`<option value="${c[0]}">${c[1]} ${L(c[2])}</option>`).join('')}</select><input type="text" id="spn" placeholder="${t('sp_note')}" aria-label="${t('sp_note')}" maxlength="60"><button class="chip" type="submit" aria-label="${t('sp_add')}">＋</button></form>
  <ul class="clean splist">${l.slice().reverse().map(x=>{const c=SPC.find(k=>k[0]===x.c)||SPC[4];return `<li><span>${c[1]} ${bdi(x.n?qa(x.n):L(c[2]))}<em class="small muted"> ${qa(spDate(x.d))}</em></span><b><bdi>${money(x.y)}</bdi></b><button type="button" class="chip" data-spdel="${qa(x.i)}" aria-label="${t('sp_del')}">×</button></li>`}).join('')}</ul></details>`};
function vPlan(){
  const BUDGET=budget();
  const sumLo=BUDGET.reduce((a,b)=>a+b.lo,0),sumHi=BUDGET.reduce((a,b)=>a+b.hi,0);
  const cs=CURS[cur$].s;
  // chart scale in the chosen currency
  const maxC=conv(Math.max(...BUDGET.map(b=>b.hi))),step=niceStep(maxC/4),top=Math.ceil(maxC/step)*step,topY=top/conv(1);
  const ticks=Array.from({length:Math.round(top/step)+1},(_,i)=>i*step);
  const rows=BUDGET.map((b,i)=>`<div class="brow" tabindex="0" data-i="${i}"><div class="lbl"><span>${L(b.k)}</span><em>${mrange(b.lo,b.hi)}</em></div><div class="bar"><div class="hi" style="width:${b.hi/topY*100}%"></div><div class="lo" style="width:${b.lo/topY*100}%"></div></div></div>`).join('');
  const grid=ticks.map(x=>`<div class="gridl" style="inset-inline-start:${x/top*100}%"><span>${x?cs+compact(x):'0'}</span></div>`).join('');
  const chart=`<div class="key"><span><i></i>${t('p_lo')}</span><span><i class="w"></i>${t('p_hi')}</span></div><div class="chart" id="chart">${grid}${rows}</div>`;
  const tbl=`<div class="tscroll"><table class="table budt"><thead><tr><th>${t('p_item')}</th>${Object.keys(CURS).map(c=>`<th${c===cur$?' class="sel"':''}>${CURS[c].s}</th>`).join('')}</tr></thead><tbody>${BUDGET.map(b=>`<tr><td>${L(b.k)}</td>${Object.keys(CURS).map(c=>`<td${c===cur$?' class="sel"':''}>${mrange(b.lo,b.hi,c)}</td>`).join('')}</tr>`).join('')}<tr><th>${t('p_tot')}</th>${Object.keys(CURS).map(c=>`<th${c===cur$?' class="sel"':''}>${mrange(sumLo,sumHi,c)}</th>`).join('')}</tr></tbody></table></div>`;
  const ck=checks(),done=CHECKS.filter(c=>ck[c.id]).length,today=todayIso(),past=tripOver();
  const CG={c1:1,c2:1,c3:1,c11:1,c13:1,c4:2,c7:2,c19:2,c12:3,c5:3,c6:3,c8:4,c14:4,c15:4,c18:4,c9:5,c16:5,c17:5,c10:5,c20:2,c21:6,c22:6,c23:6,c24:6,c25:6,c26:6,c28:2,c29:2,c30:5,c31:5,c33:2,c34:5,c35:2,c36:2,c37:3,c39:2,c40:4,c41:3,c43:4},card=c=>{
    const on=!!ck[c.id],over=!past&&!on&&c.due<today,al=!past&&!on&&!over&&(c.from||isoAdd(c.due,-14))<=today;
    return `<div class="todo${on?' done':''}"><input type="checkbox" id="${c.id}" ${on?'checked':''}${CHECKS_AUTO[c.id]||c.done?' disabled':''}><div><label for="${c.id}">${L(c.x)}</label><div class="meta"><span class="pill">${L(c.w)}</span>${c.add?`<span class="pill">${t('c_add')}</span>`:''}${over?`<span class="pill bad">${t('c_over')}</span>`:al?`<span class="pill warn">🔔 ${alStat(isoDiff(c.due,today))}</span>`:''}</div></div></div>`;
  },todo=[1,2,3,4,5,6].map(g=>{const l=CHECKS.filter(c=>(CG[c.id]||5)===g).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0);return l.length?`<h3 class="cgh" style="margin:14px 0 4px">${t('cg'+g)}</h3>`+l.map(card).join(''):''}).join('');
  const seg=`<div class="seg curseg" role="group" aria-label="${t('cur')}">${Object.keys(CURS).map(c=>`<button type="button" data-cur="${c}" aria-pressed="${c===cur$}">${CURS[c].s} ${c}</button>`).join('')}</div>`;
  const rates=`<details class="rates"><summary>${t('rate')}</summary><div class="rrow"><label>1 $ = <input type="number" id="r-ypd" min="1" step="1" value="${RATES.ypd}" inputmode="decimal"> ¥</label><label>1 $ = <input type="number" id="r-ils" min="0.1" step="0.01" value="${RATES.ils}" inputmode="decimal"> ₪</label></div><p class="small muted">${t('p_rate2')}</p></details>`;
  const mid=(sumLo+sumHi)/2/ORDER.length;
  const P={bud:`<div class="curbar"><span class="small muted">${t('cur')}</span>${seg}</div>
  <div class="tiles"><div class="tile"><b>${bdi(money(sumLo))}</b><span>${t('p_lo')}</span></div><div class="tile"><b>${bdi(money(sumHi))}</b><span>${t('p_hi')}</span></div><div class="tile"><b>${bdi(money(mid))}</b><span>${t('pp')}</span></div></div>
  <div class="card"><p class="small muted" style="margin-bottom:10px">${t('p_sub')} ${mrange(sumLo,sumHi)}</p><div id="budview">${budTable?tbl:chart}</div><p style="margin-top:12px"><button class="chip" type="button" id="budtog">${budTable?t('p_chart'):t('p_tbl')}</button></p>${rates}</div>`,
   chk:`<div class="sec-title"><h2>${t('c_h')}</h2><span class="pill ok" id="cprog">${done} ${t('c_of')} ${CHECKS.length} ${t('c_done')}</span></div>
  <div class="prog" style="margin-bottom:6px"><i id="cbar" style="width:${done/CHECKS.length*100}%"></i></div>
  <p class="small muted" style="margin:6px 0">${t('al_note')} <button type="button" class="chip" id="icsbtn">${t('al_ics')}</button> <button type="button" class="chip" id="subbtn" aria-expanded="false" aria-controls="subbox">${t('al_sub')}</button></p>${subBox()}
  <div class="card" id="todos">${todo}</div>`,
   pk:packCard()+spendCard()};
  return `<h2>${t('p_h')}</h2>${subTabs('plan',[['bud','sb_bud'],['chk','sb_chk'],['pk','sb_pk']])}${P[P[SUB.plan]?SUB.plan:'bud']}`;
}

/* ----- shell ----- */
const VIEWS={home:vHome,flights:vFlights,days:vDays,stay:vStay,map:vMap,tips:vTips,plan:vPlan};
let cur='home';
/* offline: the service worker (sw.js) keeps the whole site in the cache; this only reports its state and asks the browser not to evict it */
let offReady=false;
const offUpdate=()=>{let b=document.getElementById('offbar'),f=document.getElementById('offst');
  if(!b){b=document.createElement('div');b.id='offbar';b.className='offbar';b.setAttribute('role','status');document.body.prepend(b)}
  if(!f){f=document.createElement('p');f.id='offst';f.className='small muted offst';$('#foot').after(f)}
  b.textContent=t('off_bar');b.hidden=navigator.onLine!==false;
  f.innerHTML=`${t(offReady?'off_ok':'off_no')} ${offReady?`<button type="button" class="chip" id="offref">${t('off_ref')}</button>`:''}`};
const offCheck=()=>{if(!('caches'in window)){offUpdate();return}caches.keys().then(k=>{offReady=k.some(x=>x.startsWith('japan-')&&!x.startsWith('japan-media-'));offUpdate()}).catch(offUpdate)};
addEventListener('online',offUpdate);addEventListener('offline',offUpdate);
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.ready.then(offCheck).catch(()=>{});
function renderNav(){
  const na=alertsNow().length,nb=k=>k==='plan'&&na?`<i class="nbadge">${na}</i>`:'';
  $('#brand').textContent=t('brand');
  $('#desk-nav').innerHTML=TABS.map(k=>`<button type="button" data-go="${k}" aria-controls="v-${k}" ${k===cur?'aria-current="page"':''}>${t('tabs.'+k)}${nb(k)}</button>`).join('');
  $('#bnav').innerHTML=TABS.map(k=>`<button type="button" data-go="${k}" aria-controls="v-${k}" ${k===cur?'aria-current="page"':''}>${ico(k)}<span>${t('tabs.'+k)}</span>${nb(k)}</button>`).join('');
  $('#lang').innerHTML=['he','ru','en'].map(l=>`<button type="button" data-l="${l}" lang="${l}" aria-label="${{he:'עברית',ru:'Русский',en:'English'}[l]}" aria-pressed="${l===lang}">${{he:'עב',ru:'RU',en:'EN'}[l]}</button>`).join('');
  $('#foot').textContent=t('foot');
  $('#theme').setAttribute('aria-label',t('theme'));
  offUpdate();
}
function renderView(k){$('#v-'+k).innerHTML=VIEWS[k]();if(k==='days'||k==='stay')mmScan($('#v-'+k))}
function refocus(sel){const n=sel&&document.querySelector(sel);if(n)n.focus({preventScroll:true})}
/* re-render views whose content depends on stay/checklist state; the map view must be re-initialised when it is on screen */
function rerender(...ks){ks.forEach(renderView);if(ks.includes('map')&&cur==='map')mapInit()}
function renderAll(){renderNav();TABS.forEach(renderView)}
function go(k,scroll=true){
  if(!TABS.includes(k))k='home';cur=k;
  TABS.forEach(v=>$('#v-'+v).classList.toggle('on',v===k));
  renderNav();
  if(k==='map')mapInit(); // vMap() rebuilt MAP.pins on the last render, so the fit uses fresh pins
  if(scroll)window.scrollTo({top:0});
  if(location.hash!=='#'+k)history.replaceState(null,'','#'+k);
}
function setLang(l){
  lang=l;LS.s('jp27.lang',l);
  document.documentElement.lang=l;document.documentElement.dir=l==='he'?'rtl':'ltr';
  renderAll();$('#v-'+cur).classList.add('on');if(cur==='map')mapInit();
  if(typeof WL!=='undefined')WL.text();
  refocus('#lang [data-l="'+l+'"]');
}
function applyTheme(m){
  if(m==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=m;
}
let themeMode=LS.g('jp27.theme','auto');
function cycleTheme(){
  const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  themeMode=dark?'light':'dark';LS.s('jp27.theme',themeMode);applyTheme(themeMode);
}

/* ----- events ----- */
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.stay-h,[data-dcol]');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();h.click()}});
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
  const sb=e.target.closest('[data-sub]');if(sb){const x=sb.dataset.sub.split(':');setSub(x[0],x[1]);renderView(x[0]);refocus('[data-sub="'+sb.dataset.sub+'"]');return}
  const ts=e.target.closest('[data-tls]');if(ts){const i=+ts.dataset.tls,o=$('#tlall'),op=o&&o.open;tlSel=tlSel===i?null:i;renderView('home');const n=$('#tlall');if(n&&op)n.open=true;refocus('[data-tls="'+i+'"]');return}
  const tg=e.target.closest('[data-tlgo]');if(tg){calSel=calIso(9,+tg.dataset.tlgo);calM=9;setSub('days','cal');renderView('days');go('days');const b=$('#calbox');if(b)b.innerHTML=calHtml();return}
  const cd=e.target.closest('[data-cal]');if(cd){calSel=cd.dataset.cal;const b=$('#calbox');if(b)b.innerHTML=calHtml();refocus('[data-cal="'+calSel+'"]');return}
  const cm=e.target.closest('[data-calm]');if(cm){const i=CAL_M.indexOf(calM)+ +cm.dataset.calm;if(i>=0&&i<CAL_M.length){calM=CAL_M[i];const b=$('#calbox');if(b)b.innerHTML=calHtml()}return}
  if(e.target.closest('#icstrip')){icsTrip();return}
  const id1=e.target.closest('[data-icsday]');if(id1){icsTrip(+id1.dataset.icsday);return}
  if(e.target.closest('#prbtn')){const c=dayCol();if(c.length){LS.s(('jp27.daycol.a'),'[]');renderView('days');setTimeout(()=>{print();LS.s(('jp27.daycol.a'),JSON.stringify(c))},250)}else print();return}
  const cf=e.target.closest('[data-calfull]');if(cf){const n=+cf.dataset.calfull;setSub('days','days');cityFilter='all';const st=dayStops().find(x=>x.days.some(y=>y.day===n)),c=dayCol(),j=st?c.indexOf(st.days[0].day):-1;if(j>=0)c.splice(j,1);LS.s(('jp27.daycol.a'),JSON.stringify(c));renderView('days');const el=document.getElementById('day-'+n);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(e.target.closest('#offref')){const b=e.target.closest('#offref');if(navigator.onLine===false)return;b.disabled=true;(async()=>{try{const n=await fetch('index.html',{cache:'reload'});if(!n.ok||!(await n.clone().text()).includes('<title>Japan 2027'))throw 0;const k=(await caches.keys()).find(x=>x.startsWith('japan-')&&!x.startsWith('japan-media-'));if(k)await(await caches.open(k)).put('index.html',n);const r=await navigator.serviceWorker.getRegistration();if(r)await r.update().catch(()=>{});location.reload()}catch(_){b.disabled=false}})();return}
  const cp=e.target.closest('[data-copy]');if(cp){const v=cp.dataset.copy,ok=()=>{const o=cp.textContent;cp.textContent=t('td_copied');setTimeout(()=>{cp.textContent=o},1500)};if(navigator.clipboard)navigator.clipboard.writeText(v).then(ok,()=>{});return}
  const l=e.target.closest('#lang [data-l]');if(l){setLang(l.dataset.l);return}
  const c=e.target.closest('[data-city]');if(c){cityFilter=c.dataset.city;setSub('days','days');renderView('days');go('days');return}
  if(mmDrag.moved){mmDrag.moved=false;return}
  const mz=e.target.closest('[data-mz]');if(mz){mmZoom(mz);return}
  const ha=e.target.closest('[data-hall]');if(ha){mmSel(ha.closest('.mmw'),null);return}
  const dl=e.target.closest('[data-dl]');if(dl){const w=dl.closest('.mmw'),el=w.querySelector('.mm'),m=MM[el.id],d=+dl.dataset.dl;m.dsel=m.dsel===d?null:d;m.f=1;m.c=null;w.querySelectorAll('[data-dl]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.dl===m.dsel)));mmDraw(el);return}
  const mp=e.target.closest('.mp');if(mp){mmPick(mp);return}
  const mb=e.target.closest('.mm');if(mb&&MM[mb.id]&&MM[mb.id].route==='seq'&&MM[mb.id].sel!=null){mmSel(mb.closest('.mmw'),null);return}
  const hc=e.target.closest('.sc[data-hi]');if(hc&&!e.target.closest('a,button')){const w=hc.closest('.stay-body').querySelector('.mmw');if(w){const m=MM[w.querySelector('.mm').id],j=m?m.pins.findIndex(p=>p.k==='h'&&String(p.tx)===hc.dataset.hi):-1;if(j>=0){mmSel(w,hc.classList.contains('sel')?null:j);return}}}
  const mt=e.target.closest('[data-mtm]');if(mt){mtm=mt.dataset.mtm==='1';LS.s('jp27.mtm',mtm?'1':'0');applyPlan(mtm);renderAll();$('#v-'+cur).classList.add('on');if(cur==='map')mapInit();if(typeof WL!=='undefined')WL.text();return}
  const sc=e.target.closest('[data-stcol]');if(sc){const i=+sc.dataset.stcol,c=stayCol(),j=c.indexOf(i);if(j<0)c.push(i);else c.splice(j,1);LS.s(('jp27.staycol.a'),JSON.stringify(c));renderView('stay');refocus('[data-stcol="'+i+'"]');return}
  const dg=e.target.closest('[data-dcol]');if(dg){const i=+dg.dataset.dcol,c=dayCol(),j=c.indexOf(i);if(j<0)c.push(i);else c.splice(j,1);LS.s(('jp27.daycol.a'),JSON.stringify(c));renderView('days');refocus('[data-dcol="'+i+'"]');return}
  const da=e.target.closest('[data-dall]');if(da){LS.s(('jp27.daycol.a'),JSON.stringify(da.dataset.dall==='c'?dayStops().map(x=>x.days[0].day):[]));renderView('days');return}
  const sl=e.target.closest('[data-stall]');if(sl){LS.s(('jp27.staycol.a'),JSON.stringify(sl.dataset.stall==='c'?HOTELS.map((h,i)=>i):[]));renderView('stay');return}
  const se=e.target.closest('[data-stedit]');if(se){stayEdit=!stayEdit;renderView('stay');return}
 const sa=e.target.closest('[data-st]');if(sa){if(sa.dataset.st==='d'&&!confirm(t('st_delc')))return;const sk=decodeURIComponent(sa.dataset.k),sv=sa.dataset.st;stayAct(sv,sk);rerender('stay','home','days','map','plan');refocus('[data-st="'+sv+'"][data-k="'+CSS.escape(sa.dataset.k)+'"]');return}
 const f=e.target.closest('#flt [data-f]');if(f){cityFilter=f.dataset.f;renderView('days');return}
  if(e.target.closest('#icsbtn')){icsDl();return}
  const sbt=e.target.closest('#subbtn');if(sbt){const x=$('#subbox');x.hidden=!x.hidden;sbt.setAttribute('aria-expanded',String(!x.hidden));return}
  if(e.target.closest('#budtog')){budTable=!budTable;renderView('plan');return}
  const sd=e.target.closest('[data-spdel]');if(sd){LS.s('jp27.spend',JSON.stringify(spendL().filter(x=>x.i!==+sd.dataset.spdel)));renderView('plan');const b=$('#spendbox');if(b)b.open=true;return}
  const cu=e.target.closest('[data-cur]');if(cu){cur$=cu.dataset.cur;LS.s('jp27.cur',cur$);renderView('plan');return}
});
document.addEventListener('change',e=>{
  if(e.target.id==='r-ypd'||e.target.id==='r-ils'){const a=+$('#r-ypd').value,b=+$('#r-ils').value;if(a>0&&b>0){RATES={ypd:a,ils:b};LS.s('jp27.rates',JSON.stringify(RATES));const o=$('.rates').open;renderView('home');renderView('stay');renderView('plan');$('.rates').open=o}return}
  if(e.target.id==='spy'||e.target.id==='spc'||e.target.id==='spn')return;
  const pk=e.target.closest('input[data-pk]');if(pk){const st=packSt();if(pk.checked)st[pk.dataset.pk]=1;else delete st[pk.dataset.pk];LS.s('jp27.pack',JSON.stringify(st));pk.closest('.todo').classList.toggle('done',pk.checked);const all=PACK.reduce((a,g)=>a+g.i.length,0);$('#pkprog').textContent=`${Object.keys(st).length} ${t('c_of')} ${all}`;return}
  const i=e.target.closest('.todo input');if(!i)return;
  saveCheck(i.id,i.checked);
  const done=CHECKS.filter(c=>checks()[c.id]).length;
  i.closest('.todo').classList.toggle('done',i.checked);
  $('#cprog').textContent=`${done} ${t('c_of')} ${CHECKS.length} ${t('c_done')}`;
  $('#cbar').style.width=done/CHECKS.length*100+'%';
  const bad=i.closest('.todo').querySelector('.pill.bad');if(bad&&i.checked)bad.remove(); // no longer overdue once done
  renderView('home'); // next-task card
  renderNav();
});
$('#theme').addEventListener('click',cycleTheme);
/* budget tooltip */
const tip=$('#tip');
function showTip(row,x,y){
  const b=budget()[row.dataset.i];
  tip.innerHTML=`<b>${L(b.k)}</b>${Object.keys(CURS).map(c=>`<div>${mrange(b.lo,b.hi,c)}</div>`).join('')}`;
  tip.classList.add('on');
  const w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+'px';
  tip.style.top=(y-h-14<8?y+18:y-h-14)+'px';
}
document.addEventListener('pointermove',e=>{const r=e.target.closest&&e.target.closest('.brow');if(r)showTip(r,e.clientX,e.clientY);else tip.classList.remove('on')});
document.addEventListener('focusin',e=>{const r=e.target.closest&&e.target.closest('.brow');if(r){const b=r.getBoundingClientRect();showTip(r,b.left+b.width/2,b.top)}});
document.addEventListener('focusout',()=>tip.classList.remove('on'));
document.addEventListener('scroll',()=>tip.classList.remove('on'),{passive:true});
addEventListener('hashchange',()=>go(location.hash.slice(1),true));

/* countdown tick */
const homeSig=()=>todayIso()+'|'+tripDay()+'|'+(Date.now()>=TRIP_START_UTC)+'|'+tripOver();
let lastTd=tripDay(),lastSig=homeSig();
setInterval(()=>{
  const nt=tripDay(),sg=homeSig();
  if(nt!==lastTd){lastTd=nt;lastSig=sg;renderView('home');renderView('days')}
  else if(sg!==lastSig){lastSig=sg;renderView('home');renderNav()} // countdown -> travelling -> after-trip, without a reload
  const el=$('#cd');if(!el)return;
  const p=cdParts();
  for(const k of 'dhms')el.querySelector(`[data-u=${k}]`).textContent=String(p[k]).padStart(2,'0');
},1000);

/* init */
applyTheme(themeMode);
document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
renderAll();
go(TABS.includes(location.hash.slice(1))?location.hash.slice(1):'home',false);

/* hover/tap a seat or a name -> highlight its counterpart in the same flight card */
(()=>{
  const set=(e,on)=>{
    const el=e.target.closest&&e.target.closest('.cs.me,.seat');
    if(!el)return;
    el.closest('.leg').querySelectorAll(`[data-k="${el.dataset.k}"]`).forEach(x=>x.classList.toggle('hl',on));
  };
  document.addEventListener('mouseover',e=>set(e,true));
  document.addEventListener('mouseout',e=>set(e,false));
  document.addEventListener('click',e=>{
    const el=e.target.closest&&e.target.closest('.cs.me,.seat');
    if(!el)return;
    const leg=el.closest('.leg');
    leg.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));
    leg.querySelectorAll(`[data-k="${el.dataset.k}"]`).forEach(x=>x.classList.add('hl'));
  });
})();

/* RTL text shows "16–24" as "24–16": isolate every number range as left-to-right, wherever it gets rendered */
(()=>{
  const N=String.raw`[¥₪$€~≈−+]?\d(?:[\d.,:]*\d)?(?:°C|°|%|[kK](?![a-z]))?`,RE=new RegExp(N+'(?:[–—]'+N+')+','g');
  const fix=n=>{const s=n.nodeValue;if(s.includes('\u2066')||n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))return;const r=s.replace(RE,'\u2066$&\u2069');if(r!==s)n.nodeValue=r};
  const walk=el=>{if(el.nodeType===3)return fix(el);const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());)fix(n)};
  walk(document.body);
  new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?fix(m.target):m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
