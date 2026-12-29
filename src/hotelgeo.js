/* ---------- Hotel locations for the Stay maps (key = candidate name, same as in HOTELS) ----------
   ll   = [lat, lng]
   exact = a map entry whose name matches the property; area = neighbourhood/station-level estimate (~600 m)
   bk   = direct Booking.com property URL, only when one was actually seen (none yet: the Stay cards fall back to a dated Booking search)
   Candidates missing here have no confirmed location and are listed under the map instead of pinned. */
const HGEO={
 '新御徒町駅徒歩3分 ZAITO Tokyo Okachimachi Hotel':{ll:[35.7075,139.7818],q:'area'},
 'Section L Tsukiji':{ll:[35.6665,139.7706],q:'area'},
 'Section L Shimbashi West':{ll:[35.6665,139.7565],q:'area'},
 /* ll: GSI (Japan) geocoder, block 2-17 Kanda Sudacho. st: the hotel's official access page, replaces the calculated nearest station; days: {day: text} replaces the calculated trip on that day */
 'Hotel Resol Stay Akihabara':{ll:[35.696377,139.773407],q:'area',st:{he:'הקרובה: Iwamotocho (Toei Shinjuku), יציאה A2, 2 דק׳; JR Akihabara Central Gate, 3 דק׳',ru:'Ближайшая: Iwamotocho (Toei Shinjuku), выход A2, 2 мин; JR Akihabara Central Gate, 3 мин',en:'Nearest: Iwamotocho (Toei Shinjuku) Exit A2, 2 min; JR Akihabara Central Gate, 3 min'}},
 'Section L Akihabara':{ll:[35.6990,139.7745],q:'area'},
 'Section L Hamamatsucho':{ll:[35.6554,139.7570],q:'area'},
 'Section L Ginza East':{ll:[35.6705,139.7695],q:'area'},
 'Hotel Tomos Asakusa':{ll:[35.7135,139.7935],q:'area'},
 'Stay SAKURA Tokyo Asakusa ART':{ll:[35.7130,139.7915],q:'area'},
 '銀座線徒歩9分 松が谷アパート':{ll:[35.7157,139.7905],q:'area'},
 'Vacances Skytree Plaza':{ll:[35.7105,139.8135],q:'area'},
 'Kyoto Four Sisters Residence':{ll:[35.015777,135.754971],q:'exact'},
 'RESI STAY Hotel SUN CHLORELLA':{ll:[34.9887,135.7494],q:'exact'},
 'Kyoto Sanjo Ohashi':{ll:[35.0095,135.7715],q:'area'},
 'HIZ HOTEL Kyoto-Nijo Castle':{ll:[35.0137,135.7571],q:'exact'},
 'RESI STAY Kuon':{ll:[35.0092,135.7621],q:'area'},
 'EnSe Kiyomizu Villa':{ll:[34.9950,135.7810],q:'area'},
 '最大15名 大阪中心部 築浅 難波 心斎橋':{ll:[34.6670,135.5000],q:'area'},
 '桜の舞3号館 Sakura Dance 3':{ll:[34.6560,135.5000],q:'area'},
 'ESLEAD HOTEL Namba East':{ll:[34.6650,135.5075],q:'area'},
 'Bijou Suites Serenity':{ll:[34.6674,135.5044],q:'area'},
 'Fraser Residence Nankai Osaka':{ll:[34.6667,135.4995],q:'area',st:{he:'Osaka-Namba (Hanshin), כ-7 דק׳ הליכה; Namba (Midosuji, יציאה 5), ‏3–5 דק׳',ru:'Osaka-Namba (Hanshin) ~7 мин пешком; Namba (Midosuji, выход 5) 3–5 мин',en:'Osaka-Namba (Hanshin) ~7 min walk; Namba (Midosuji, Exit 5) 3–5 min'},days:{5:{he:'30–38 דק׳ מהדלת לשער',ru:'30–38 мин от двери до входа',en:'30–38 min door to gate'}}},
 '鶴Inn 鶴橋駅徒歩5分':{ll:[34.6650,135.5330],q:'area'},
 'Apartment Hotel 11 Villa Hanazonocho':{ll:[34.6443,135.4965],q:'area'},
 'LoveTokyo Maisonette Terrace':{ll:[35.7170,139.7654],q:'exact'},
 'Oyadoya Kurokawa':{ll:[35.1925,136.9060],q:'area',st:{he:'Kurokawa, כ-5 דק׳ הליכה',ru:'Kurokawa ~5 мин пешком',en:'Kurokawa ~5 min walk'},days:{13:{he:'65–80 דק׳ מדלת לדלת',ru:'65–80 мин от двери до двери',en:'65–80 min door to door'}}},
 'Habitacion Cottage Suzu':{ll:[35.4942,138.7609],q:'area'},
 '宝栄villas house A棟B棟':{ll:[35.5019,138.7493],q:'area',days:{14:{he:'🚐 50–60 דק׳ נסיעה',ru:'🚐 50–60 мин на машине',en:'🚐 50–60 min drive'}}},
 'Retreat Camp Mahoroba':{ll:[35.5363,138.7740],q:'area'},
 'インザ富士 (In the Fuji)':{ll:[35.4868,138.7935],q:'area'}
};
