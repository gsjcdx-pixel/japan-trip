/* ---------- Hotel locations for the Stay maps (key = candidate name, same as in HOTELS) ----------
   ll   = [lat, lng]
   exact = a map entry whose name matches the property; area = neighbourhood/station-level estimate (~600 m)
   bk   = direct Booking.com property URL, only when one was actually seen (none yet: the Stay cards fall back to a dated Booking search)
   Candidates missing here have no confirmed location and are listed under the map instead of pinned. */
const HGEO={
 '新御徒町駅徒歩3分 ZAITO Tokyo Okachimachi Hotel':{ll:[35.7075,139.7818],q:'area'},
 'Section L Tsukiji':{ll:[35.6665,139.7706],q:'area'},
 'Section L Shimbashi West':{ll:[35.6665,139.7565],q:'area'},
 'Hotel Resol Stay Akihabara':{ll:[35.6975,139.7790],q:'area'},
 'Section L Akihabara':{ll:[35.6990,139.7745],q:'area'},
 'Section L Hamamatsucho':{ll:[35.6554,139.7570],q:'area'},
 'Section L Ginza East':{ll:[35.6705,139.7695],q:'area'},
 'Hotel Tomos Asakusa':{ll:[35.7135,139.7935],q:'area'},
 'Stay SAKURA Tokyo Asakusa ART':{ll:[35.7130,139.7915],q:'area'},
 '銀座線徒歩9分 松が谷アパート':{ll:[35.7157,139.7905],q:'area'},
 'Vacances Skytree Plaza':{ll:[35.7105,139.8135],q:'area'},
 'Kyoto Four Sisters Residence':{ll:[35.0055,135.7650],q:'area'},
 'RESI STAY Hotel SUN CHLORELLA':{ll:[34.9887,135.7494],q:'exact'},
 'Kyoto Sanjo Ohashi':{ll:[35.0095,135.7715],q:'area'},
 'HIZ HOTEL Kyoto-Nijo Castle':{ll:[35.0137,135.7571],q:'exact'},
 'EnSe Kiyomizu Villa':{ll:[34.9950,135.7810],q:'area'},
 '最大15名 大阪中心部 築浅 難波 心斎橋':{ll:[34.6670,135.5000],q:'area'},
 '桜の舞3号館 Sakura Dance 3':{ll:[34.6560,135.5000],q:'area'},
 'ESLEAD HOTEL Namba East':{ll:[34.6650,135.5075],q:'area'},
 'Bijou Suites Serenity':{ll:[34.6674,135.5044],q:'area'},
 'Fraser Residence Nankai Osaka':{ll:[34.6667,135.4995],q:'area'},
 '鶴Inn 鶴橋駅徒歩5分':{ll:[34.6650,135.5330],q:'area'},
 'Apartment Hotel 11 Villa Hanazonocho':{ll:[34.6443,135.4965],q:'area'},
 'INOVA Kanazawa':{ll:[36.5731,136.6441],q:'area'},
 'RUFF - Hosai -':{ll:[36.5613,136.6633],q:'area'},
 'SOKI Kanazawa':{ll:[36.5721,136.6572],q:'area'},
 'LoveTokyo Maisonette Terrace':{ll:[35.7170,139.7654],q:'exact'},
 'UAN kanazawa':{ll:[36.5693,136.6567],q:'exact'},
 'FAV LUX Hida Takayama':{ll:[36.1428,137.2517],q:'exact'},
 'Chisun Grand Takayama':{ll:[36.1418,137.2529],q:'exact'},
 'Wat Hotel & Spa Hida Takayama':{ll:[36.1374,137.2529],q:'exact'},
 'Relax Hotel Takayama Station':{ll:[36.1413,137.2524],q:'area'},
 'Oyadoya Kurokawa':{ll:[35.1925,136.9060],q:'area'},
 'Habitacion Cottage Suzu':{ll:[35.4942,138.7609],q:'area'},
 '宝栄villas house A棟B棟':{ll:[35.5019,138.7493],q:'area'},
 'Retreat Camp Mahoroba':{ll:[35.5363,138.7740],q:'area'},
 'インザ富士 (In the Fuji)':{ll:[35.4868,138.7935],q:'area'}
};
