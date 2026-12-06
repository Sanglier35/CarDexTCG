/* SUPABASE — clé Publishable uniquement dans le navigateur. */
const SUPABASE_URL = "https://jtaspaxgxvuramqlzigd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_XI-GBa_xu-5pl9WxZoVg_w_rbBp-doT";
const supabaseClient = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) || null;
let currentUser = null;
let cloudSaveTimer = null;
let cloudSyncReady = false;

const cars = [
 {id:1,make:"Toyota",model:"Corolla",year:2022,hp:140,top:180,zero:9.2,weight:1300,rarity:"Common",scarcity:"Modèle de grande diffusion",code:"COROLLA",glow:"#527b82",art:"sedan"},
 {id:2,make:"Volkswagen",model:"Golf GTI",year:2023,hp:245,top:250,zero:6.4,weight:1450,rarity:"Uncommon",scarcity:"Compacte sportive produite en série",code:"GOLF GTI",glow:"#526f83",art:"hatch"},
 {id:3,make:"Ford",model:"Mustang GT",year:2022,hp:450,top:250,zero:4.4,weight:1740,rarity:"Uncommon",scarcity:"Version de série largement diffusée",code:"MUSTANG",glow:"#80533d",art:"muscle"},
 {id:4,make:"Toyota",model:"GR Supra",year:2023,hp:340,top:250,zero:4.3,weight:1495,rarity:"Uncommon",scarcity:"Coupé sportif moins courant",code:"SUPRA",glow:"#8a542d",art:"coupe"},
 {id:5,make:"BMW",model:"M3 Competition",year:2023,hp:510,top:290,zero:3.9,weight:1730,rarity:"Uncommon",scarcity:"Berline sportive de production limitée à sa gamme",code:"M3 COMP",glow:"#315a75",art:"sedan"},
 {id:6,make:"Nissan",model:"GT-R R35",year:2020,hp:570,top:315,zero:2.8,weight:1740,rarity:"Rare",scarcity:"Sportive emblématique à diffusion restreinte",code:"GT-R",glow:"#713a42",art:"coupe"},
 {id:7,make:"Porsche",model:"911 GT3 RS",year:2023,hp:525,top:296,zero:3.2,weight:1450,rarity:"Rare",scarcity:"Version GT3 RS produite en volumes limités",code:"GT3 RS",glow:"#3d687d",art:"coupe"},
 {id:8,make:"Audi",model:"R8 V10 Performance",year:2022,hp:620,top:331,zero:3.1,weight:1595,rarity:"Rare",scarcity:"Supercar de production limitée, modèle arrêté",code:"R8 V10",glow:"#59636b",art:"coupe"},
 {id:9,make:"Mercedes-AMG",model:"GT R",year:2020,hp:585,top:318,zero:3.6,weight:1630,rarity:"Rare",scarcity:"Version radicale moins diffusée",code:"AMG GT",glow:"#37634f",art:"coupe"},
 {id:10,make:"Lamborghini",model:"Aventador SVJ",year:2019,hp:770,top:350,zero:2.8,weight:1525,rarity:"Epic",scarcity:"Série SVJ limitée à environ 900 coupés",code:"SVJ",glow:"#8b6a2c",art:"supercar"},
 {id:11,make:"McLaren",model:"765LT",year:2021,hp:765,top:330,zero:2.8,weight:1339,rarity:"Epic",scarcity:"Longtail limité à 765 coupés",code:"765LT",glow:"#9b542b",art:"supercar"},
 {id:12,make:"Ferrari",model:"812 Competizione",year:2022,hp:830,top:340,zero:2.85,weight:1487,rarity:"Epic",scarcity:"Série limitée à 999 coupés",code:"812 COMP",glow:"#8d332b",art:"supercar"},
 {id:13,make:"Porsche",model:"918 Spyder",year:2015,hp:887,top:345,zero:2.6,weight:1675,rarity:"Legendary",scarcity:"Production limitée à 918 exemplaires",code:"918",glow:"#356a68",art:"supercar"},
 {id:14,make:"Ferrari",model:"F40",year:1990,hp:478,top:324,zero:4.1,weight:1100,rarity:"Legendary",scarcity:"Icône historique produite à environ 1 300 exemplaires",code:"F40",glow:"#9b3028",art:"classic"},
 {id:15,make:"McLaren",model:"F1",year:1995,hp:627,top:386,zero:3.2,weight:1140,rarity:"Legendary",scarcity:"Hypercar historique produite à 106 exemplaires",code:"McL F1",glow:"#777c63",art:"classic"},
 {id:16,make:"Bugatti",model:"Chiron Super Sport 300+",year:2021,hp:1600,top:490,zero:2.4,weight:1995,rarity:"Legendary",scarcity:"Édition limitée à 30 exemplaires",code:"CHIRON",glow:"#275d83",art:"supercar"},
 {id:17,make:"Ferrari",model:"250 GTO",year:1962,hp:300,top:280,zero:6.1,weight:950,rarity:"Sacré",scarcity:"Seulement 36 exemplaires construits",code:"250 GTO",glow:"#9b392f",art:"classic"},
 {id:18,make:"Mercedes-Benz",model:"300 SLR Uhlenhaut Coupé",year:1955,hp:310,top:284,zero:6.0,weight:1117,rarity:"Sacré",scarcity:"Seulement 2 exemplaires construits",code:"300 SLR",glow:"#777f83",art:"classic"},
 {id:19,make:"Bugatti",model:"Type 57SC Atlantic",year:1938,hp:200,top:200,zero:10.0,weight:950,rarity:"Sacré",scarcity:"Seulement 4 carrosseries Atlantic construites",code:"ATLANTIC",glow:"#315b69",art:"classic"}
];
// 107 modèles supplémentaires : citadines, familiales, sportives et séries limitées.
const extraCars = [
  {
    "id": 20,
    "make": "Renault",
    "model": "Clio V",
    "year": 2023,
    "hp": 90,
    "top": 180,
    "zero": 12.2,
    "weight": 1165,
    "rarity": "Common",
    "scarcity": "Citadine très diffusée en Europe",
    "code": "RENAULT CLIO V",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 21,
    "make": "Peugeot",
    "model": "208 II",
    "year": 2023,
    "hp": 100,
    "top": 188,
    "zero": 10.1,
    "weight": 1090,
    "rarity": "Common",
    "scarcity": "Citadine de grande série",
    "code": "PEUGEOT 208 II",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 22,
    "make": "Citroën",
    "model": "C3 III",
    "year": 2022,
    "hp": 83,
    "top": 169,
    "zero": 13.3,
    "weight": 1050,
    "rarity": "Common",
    "scarcity": "Citadine produite en grande série",
    "code": "CITROËN C3 III",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 23,
    "make": "Dacia",
    "model": "Sandero III",
    "year": 2023,
    "hp": 90,
    "top": 178,
    "zero": 11.7,
    "weight": 1080,
    "rarity": "Common",
    "scarcity": "Modèle populaire à forte diffusion",
    "code": "DACIA SANDERO II",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 24,
    "make": "Dacia",
    "model": "Duster II",
    "year": 2022,
    "hp": 130,
    "top": 193,
    "zero": 10.6,
    "weight": 1350,
    "rarity": "Common",
    "scarcity": "SUV grand public",
    "code": "DACIA DUSTER II",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 25,
    "make": "Toyota",
    "model": "Yaris IV",
    "year": 2023,
    "hp": 116,
    "top": 175,
    "zero": 9.7,
    "weight": 1090,
    "rarity": "Common",
    "scarcity": "Citadine hybride largement diffusée",
    "code": "TOYOTA YARIS IV",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 26,
    "make": "Toyota",
    "model": "Aygo X",
    "year": 2023,
    "hp": 72,
    "top": 158,
    "zero": 14.9,
    "weight": 940,
    "rarity": "Common",
    "scarcity": "Petite citadine de série",
    "code": "TOYOTA AYGO X",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 27,
    "make": "Volkswagen",
    "model": "Polo VI",
    "year": 2022,
    "hp": 95,
    "top": 187,
    "zero": 10.8,
    "weight": 1150,
    "rarity": "Common",
    "scarcity": "Citadine de grande diffusion",
    "code": "VOLKSWAGEN POLO ",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 28,
    "make": "Volkswagen",
    "model": "T-Roc",
    "year": 2023,
    "hp": 150,
    "top": 207,
    "zero": 8.4,
    "weight": 1400,
    "rarity": "Common",
    "scarcity": "SUV compact de série",
    "code": "VOLKSWAGEN T-ROC",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 29,
    "make": "Volkswagen",
    "model": "Tiguan II",
    "year": 2022,
    "hp": 150,
    "top": 200,
    "zero": 9.2,
    "weight": 1600,
    "rarity": "Common",
    "scarcity": "SUV familial courant",
    "code": "VOLKSWAGEN TIGUA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 30,
    "make": "Ford",
    "model": "Fiesta",
    "year": 2019,
    "hp": 100,
    "top": 183,
    "zero": 10.5,
    "weight": 1100,
    "rarity": "Common",
    "scarcity": "Citadine très répandue, génération arrêtée",
    "code": "FORD FIESTA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 31,
    "make": "Ford",
    "model": "Focus IV",
    "year": 2022,
    "hp": 125,
    "top": 200,
    "zero": 10.2,
    "weight": 1350,
    "rarity": "Common",
    "scarcity": "Compacte familiale de grande série",
    "code": "FORD FOCUS IV",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 32,
    "make": "Opel",
    "model": "Corsa F",
    "year": 2023,
    "hp": 100,
    "top": 188,
    "zero": 10.8,
    "weight": 1165,
    "rarity": "Common",
    "scarcity": "Citadine de grande série",
    "code": "OPEL CORSA F",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 33,
    "make": "Opel",
    "model": "Astra L",
    "year": 2023,
    "hp": 130,
    "top": 210,
    "zero": 9.7,
    "weight": 1400,
    "rarity": "Common",
    "scarcity": "Compacte de production courante",
    "code": "OPEL ASTRA L",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 34,
    "make": "Fiat",
    "model": "500",
    "year": 2022,
    "hp": 70,
    "top": 167,
    "zero": 13.8,
    "weight": 980,
    "rarity": "Common",
    "scarcity": "Petite citadine populaire",
    "code": "FIAT 500",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 35,
    "make": "Fiat",
    "model": "Panda",
    "year": 2022,
    "hp": 70,
    "top": 164,
    "zero": 14.5,
    "weight": 1055,
    "rarity": "Common",
    "scarcity": "Citadine produite en grand nombre",
    "code": "FIAT PANDA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 36,
    "make": "Hyundai",
    "model": "i20",
    "year": 2023,
    "hp": 100,
    "top": 188,
    "zero": 10.4,
    "weight": 1100,
    "rarity": "Common",
    "scarcity": "Citadine de grande série",
    "code": "HYUNDAI I20",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 37,
    "make": "Hyundai",
    "model": "Tucson",
    "year": 2023,
    "hp": 150,
    "top": 190,
    "zero": 9.5,
    "weight": 1500,
    "rarity": "Common",
    "scarcity": "SUV familial courant",
    "code": "HYUNDAI TUCSON",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 38,
    "make": "Kia",
    "model": "Picanto",
    "year": 2023,
    "hp": 67,
    "top": 161,
    "zero": 14.1,
    "weight": 980,
    "rarity": "Common",
    "scarcity": "Petite citadine accessible",
    "code": "KIA PICANTO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 39,
    "make": "Kia",
    "model": "Sportage",
    "year": 2023,
    "hp": 150,
    "top": 189,
    "zero": 9.8,
    "weight": 1550,
    "rarity": "Common",
    "scarcity": "SUV de grande série",
    "code": "KIA SPORTAGE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 40,
    "make": "Nissan",
    "model": "Qashqai",
    "year": 2023,
    "hp": 158,
    "top": 198,
    "zero": 9.2,
    "weight": 1450,
    "rarity": "Common",
    "scarcity": "SUV familial très diffusé",
    "code": "NISSAN QASHQAI",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 41,
    "make": "Nissan",
    "model": "Juke",
    "year": 2022,
    "hp": 114,
    "top": 180,
    "zero": 10.7,
    "weight": 1250,
    "rarity": "Common",
    "scarcity": "Petit SUV de grande série",
    "code": "NISSAN JUKE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 42,
    "make": "Škoda",
    "model": "Fabia IV",
    "year": 2023,
    "hp": 110,
    "top": 205,
    "zero": 9.9,
    "weight": 1150,
    "rarity": "Common",
    "scarcity": "Citadine polyvalente courante",
    "code": "ŠKODA FABIA IV",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 43,
    "make": "Škoda",
    "model": "Octavia IV",
    "year": 2023,
    "hp": 150,
    "top": 230,
    "zero": 8.5,
    "weight": 1400,
    "rarity": "Common",
    "scarcity": "Berline familiale de grande série",
    "code": "ŠKODA OCTAVIA IV",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 44,
    "make": "SEAT",
    "model": "Ibiza",
    "year": 2022,
    "hp": 110,
    "top": 195,
    "zero": 9.9,
    "weight": 1150,
    "rarity": "Common",
    "scarcity": "Citadine largement diffusée",
    "code": "SEAT IBIZA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 45,
    "make": "SEAT",
    "model": "Arona",
    "year": 2023,
    "hp": 110,
    "top": 190,
    "zero": 10.0,
    "weight": 1200,
    "rarity": "Common",
    "scarcity": "SUV urbain de grande série",
    "code": "SEAT ARONA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 46,
    "make": "Peugeot",
    "model": "2008 II",
    "year": 2023,
    "hp": 130,
    "top": 203,
    "zero": 9.1,
    "weight": 1300,
    "rarity": "Common",
    "scarcity": "SUV compact populaire",
    "code": "PEUGEOT 2008 II",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 47,
    "make": "Peugeot",
    "model": "3008 II",
    "year": 2022,
    "hp": 130,
    "top": 188,
    "zero": 10.1,
    "weight": 1450,
    "rarity": "Common",
    "scarcity": "SUV familial très diffusé",
    "code": "PEUGEOT 3008 II",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 48,
    "make": "Renault",
    "model": "Captur II",
    "year": 2023,
    "hp": 140,
    "top": 196,
    "zero": 10.3,
    "weight": 1350,
    "rarity": "Common",
    "scarcity": "SUV urbain de grande série",
    "code": "RENAULT CAPTUR I",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 49,
    "make": "Renault",
    "model": "Mégane IV",
    "year": 2021,
    "hp": 140,
    "top": 205,
    "zero": 9.7,
    "weight": 1350,
    "rarity": "Common",
    "scarcity": "Compacte familiale courante",
    "code": "RENAULT MÉGANE I",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 50,
    "make": "Citroën",
    "model": "C4 III",
    "year": 2023,
    "hp": 130,
    "top": 200,
    "zero": 10.2,
    "weight": 1350,
    "rarity": "Common",
    "scarcity": "Compacte de grande série",
    "code": "CITROËN C4 III",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 51,
    "make": "BMW",
    "model": "Série 1 118i",
    "year": 2022,
    "hp": 136,
    "top": 213,
    "zero": 8.5,
    "weight": 1365,
    "rarity": "Common",
    "scarcity": "Compacte premium de production courante",
    "code": "BMW SÉRIE 1 118I",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 52,
    "make": "Audi",
    "model": "A3 Sportback 35 TFSI",
    "year": 2023,
    "hp": 150,
    "top": 224,
    "zero": 8.4,
    "weight": 1400,
    "rarity": "Common",
    "scarcity": "Compacte premium de série",
    "code": "AUDI A3 SPORTBAC",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 53,
    "make": "Mercedes-Benz",
    "model": "Classe A 200",
    "year": 2023,
    "hp": 163,
    "top": 225,
    "zero": 8.2,
    "weight": 1400,
    "rarity": "Common",
    "scarcity": "Compacte premium de grande série",
    "code": "MERCEDES-BENZ CL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 54,
    "make": "Tesla",
    "model": "Model 3 Propulsion",
    "year": 2023,
    "hp": 283,
    "top": 225,
    "zero": 6.1,
    "weight": 1760,
    "rarity": "Common",
    "scarcity": "Berline électrique produite en grand volume",
    "code": "TESLA MODEL 3 PR",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 55,
    "make": "BMW",
    "model": "M240i",
    "year": 2022,
    "hp": 374,
    "top": 250,
    "zero": 4.3,
    "weight": 1690,
    "rarity": "Uncommon",
    "scarcity": "Coupé sportif premium moins courant",
    "code": "BMW M240I",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 56,
    "make": "BMW",
    "model": "M340i",
    "year": 2023,
    "hp": 374,
    "top": 250,
    "zero": 4.4,
    "weight": 1745,
    "rarity": "Uncommon",
    "scarcity": "Version sportive d’une berline de série",
    "code": "BMW M340I",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 57,
    "make": "BMW",
    "model": "M2 G87",
    "year": 2023,
    "hp": 460,
    "top": 285,
    "zero": 4.1,
    "weight": 1725,
    "rarity": "Uncommon",
    "scarcity": "Coupé M spécialisé",
    "code": "BMW M2 G87",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 58,
    "make": "Audi",
    "model": "S3 Sportback",
    "year": 2023,
    "hp": 310,
    "top": 250,
    "zero": 4.8,
    "weight": 1555,
    "rarity": "Uncommon",
    "scarcity": "Version sportive moins diffusée",
    "code": "AUDI S3 SPORTBAC",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 59,
    "make": "Audi",
    "model": "RS3 Sportback",
    "year": 2023,
    "hp": 400,
    "top": 250,
    "zero": 3.8,
    "weight": 1645,
    "rarity": "Uncommon",
    "scarcity": "Compacte sportive à diffusion réduite",
    "code": "AUDI RS3 SPORTBA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 60,
    "make": "Mercedes-AMG",
    "model": "A 45 S",
    "year": 2022,
    "hp": 421,
    "top": 270,
    "zero": 3.9,
    "weight": 1550,
    "rarity": "Uncommon",
    "scarcity": "Version AMG très performante",
    "code": "MERCEDES-AMG A 4",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 61,
    "make": "Mercedes-AMG",
    "model": "C 43",
    "year": 2023,
    "hp": 408,
    "top": 250,
    "zero": 4.6,
    "weight": 1800,
    "rarity": "Uncommon",
    "scarcity": "Berline sportive de niche",
    "code": "MERCEDES-AMG C 4",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 62,
    "make": "Volkswagen",
    "model": "Golf R",
    "year": 2023,
    "hp": 320,
    "top": 250,
    "zero": 4.7,
    "weight": 1550,
    "rarity": "Uncommon",
    "scarcity": "Version sportive haut de gamme",
    "code": "VOLKSWAGEN GOLF ",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 63,
    "make": "Volkswagen",
    "model": "Arteon R",
    "year": 2022,
    "hp": 320,
    "top": 250,
    "zero": 4.9,
    "weight": 1700,
    "rarity": "Uncommon",
    "scarcity": "Berline/coupé peu diffusé",
    "code": "VOLKSWAGEN ARTEO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 64,
    "make": "Toyota",
    "model": "GR Yaris",
    "year": 2023,
    "hp": 261,
    "top": 230,
    "zero": 5.5,
    "weight": 1280,
    "rarity": "Uncommon",
    "scarcity": "Petite sportive spécialisée",
    "code": "TOYOTA GR YARIS",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 65,
    "make": "Toyota",
    "model": "GR86",
    "year": 2023,
    "hp": 234,
    "top": 226,
    "zero": 6.3,
    "weight": 1270,
    "rarity": "Uncommon",
    "scarcity": "Coupé propulsion de niche",
    "code": "TOYOTA GR86",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 66,
    "make": "Honda",
    "model": "Civic Type R FL5",
    "year": 2023,
    "hp": 329,
    "top": 275,
    "zero": 5.4,
    "weight": 1429,
    "rarity": "Uncommon",
    "scarcity": "Compacte sportive spécialisée",
    "code": "HONDA CIVIC TYPE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 67,
    "make": "Honda",
    "model": "Civic Type R FK8",
    "year": 2019,
    "hp": 320,
    "top": 272,
    "zero": 5.7,
    "weight": 1380,
    "rarity": "Uncommon",
    "scarcity": "Génération sportive arrêtée",
    "code": "HONDA CIVIC TYPE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 68,
    "make": "Mazda",
    "model": "MX-5 ND",
    "year": 2022,
    "hp": 184,
    "top": 219,
    "zero": 6.5,
    "weight": 1050,
    "rarity": "Uncommon",
    "scarcity": "Roadster de niche mais produit en série",
    "code": "MAZDA MX-5 ND",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 69,
    "make": "Subaru",
    "model": "WRX STI",
    "year": 2018,
    "hp": 300,
    "top": 250,
    "zero": 5.2,
    "weight": 1520,
    "rarity": "Uncommon",
    "scarcity": "Sportive à transmission intégrale, arrêtée",
    "code": "SUBARU WRX STI",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 70,
    "make": "Mitsubishi",
    "model": "Lancer Evolution X",
    "year": 2015,
    "hp": 295,
    "top": 240,
    "zero": 5.4,
    "weight": 1600,
    "rarity": "Uncommon",
    "scarcity": "Sportive japonaise arrêtée",
    "code": "MITSUBISHI LANCE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 71,
    "make": "Alpine",
    "model": "A110",
    "year": 2023,
    "hp": 252,
    "top": 250,
    "zero": 4.5,
    "weight": 1100,
    "rarity": "Uncommon",
    "scarcity": "Coupé léger à production limitée",
    "code": "ALPINE A110",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 72,
    "make": "Ford",
    "model": "Mustang Mach-E GT",
    "year": 2023,
    "hp": 487,
    "top": 200,
    "zero": 4.4,
    "weight": 2200,
    "rarity": "Uncommon",
    "scarcity": "SUV électrique sportif",
    "code": "FORD MUSTANG MAC",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 73,
    "make": "Ford",
    "model": "Focus ST",
    "year": 2022,
    "hp": 280,
    "top": 250,
    "zero": 5.7,
    "weight": 1450,
    "rarity": "Uncommon",
    "scarcity": "Compacte sportive de série",
    "code": "FORD FOCUS ST",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 74,
    "make": "Hyundai",
    "model": "i30 N",
    "year": 2022,
    "hp": 280,
    "top": 250,
    "zero": 5.9,
    "weight": 1500,
    "rarity": "Uncommon",
    "scarcity": "Compacte sportive arrêtée selon marché",
    "code": "HYUNDAI I30 N",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 75,
    "make": "Kia",
    "model": "Stinger GT",
    "year": 2022,
    "hp": 366,
    "top": 270,
    "zero": 4.9,
    "weight": 1850,
    "rarity": "Uncommon",
    "scarcity": "Grande berline sportive peu diffusée",
    "code": "KIA STINGER GT",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 76,
    "make": "Lexus",
    "model": "IS 500 F Sport",
    "year": 2023,
    "hp": 472,
    "top": 270,
    "zero": 4.5,
    "weight": 1765,
    "rarity": "Uncommon",
    "scarcity": "Berline V8 peu commune",
    "code": "LEXUS IS 500 F S",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 77,
    "make": "Lexus",
    "model": "RC F",
    "year": 2022,
    "hp": 477,
    "top": 270,
    "zero": 4.5,
    "weight": 1795,
    "rarity": "Uncommon",
    "scarcity": "Coupé V8 de diffusion limitée",
    "code": "LEXUS RC F",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 78,
    "make": "Infiniti",
    "model": "Q60 Red Sport",
    "year": 2020,
    "hp": 405,
    "top": 250,
    "zero": 4.5,
    "weight": 1800,
    "rarity": "Uncommon",
    "scarcity": "Coupé premium arrêté",
    "code": "INFINITI Q60 RED",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 79,
    "make": "Volvo",
    "model": "V60 Polestar Engineered",
    "year": 2022,
    "hp": 455,
    "top": 250,
    "zero": 4.6,
    "weight": 2000,
    "rarity": "Uncommon",
    "scarcity": "Break sportif produit en faibles volumes",
    "code": "VOLVO V60 POLEST",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 80,
    "make": "Tesla",
    "model": "Model S Plaid",
    "year": 2023,
    "hp": 1020,
    "top": 322,
    "zero": 2.1,
    "weight": 2160,
    "rarity": "Uncommon",
    "scarcity": "Berline électrique hautes performances",
    "code": "TESLA MODEL S PL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 81,
    "make": "Porsche",
    "model": "718 Cayman GTS 4.0",
    "year": 2022,
    "hp": 400,
    "top": 293,
    "zero": 4.0,
    "weight": 1405,
    "rarity": "Rare",
    "scarcity": "Coupé atmosphérique spécialisé",
    "code": "PORSCHE 718 CAYM",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 82,
    "make": "Porsche",
    "model": "911 Carrera GTS 992",
    "year": 2023,
    "hp": 480,
    "top": 311,
    "zero": 3.4,
    "weight": 1510,
    "rarity": "Rare",
    "scarcity": "Version sportive recherchée",
    "code": "PORSCHE 911 CARR",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 83,
    "make": "Porsche",
    "model": "911 Dakar",
    "year": 2023,
    "hp": 480,
    "top": 240,
    "zero": 3.4,
    "weight": 1605,
    "rarity": "Rare",
    "scarcity": "Série spéciale limitée à 2 500 exemplaires",
    "code": "PORSCHE 911 DAKA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 84,
    "make": "Porsche",
    "model": "718 Spyder RS",
    "year": 2024,
    "hp": 500,
    "top": 308,
    "zero": 3.4,
    "weight": 1410,
    "rarity": "Rare",
    "scarcity": "Version radicale produite en volumes limités",
    "code": "PORSCHE 718 SPYD",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 85,
    "make": "Chevrolet",
    "model": "Corvette C8 Z06",
    "year": 2023,
    "hp": 670,
    "top": 315,
    "zero": 2.9,
    "weight": 1560,
    "rarity": "Rare",
    "scarcity": "Version Z06 à production spécialisée",
    "code": "CHEVROLET CORVET",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 86,
    "make": "Chevrolet",
    "model": "Camaro ZL1",
    "year": 2022,
    "hp": 650,
    "top": 318,
    "zero": 3.5,
    "weight": 1770,
    "rarity": "Rare",
    "scarcity": "Muscle car sportive peu diffusée en Europe",
    "code": "CHEVROLET CAMARO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 87,
    "make": "Dodge",
    "model": "Challenger Hellcat Redeye",
    "year": 2022,
    "hp": 797,
    "top": 326,
    "zero": 3.4,
    "weight": 2020,
    "rarity": "Rare",
    "scarcity": "Version extrême arrêtée avec la génération",
    "code": "DODGE CHALLENGER",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 88,
    "make": "Dodge",
    "model": "Viper ACR",
    "year": 2017,
    "hp": 645,
    "top": 285,
    "zero": 3.4,
    "weight": 1540,
    "rarity": "Rare",
    "scarcity": "Modèle rare et arrêté",
    "code": "DODGE VIPER ACR",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 89,
    "make": "Nissan",
    "model": "370Z Nismo",
    "year": 2018,
    "hp": 344,
    "top": 250,
    "zero": 5.2,
    "weight": 1530,
    "rarity": "Rare",
    "scarcity": "Coupé sportif arrêté",
    "code": "NISSAN 370Z NISM",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 90,
    "make": "Nissan",
    "model": "Z Nismo",
    "year": 2024,
    "hp": 420,
    "top": 250,
    "zero": 4.3,
    "weight": 1640,
    "rarity": "Rare",
    "scarcity": "Version Nismo à diffusion réduite",
    "code": "NISSAN Z NISMO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 91,
    "make": "Toyota",
    "model": "GR Corolla",
    "year": 2023,
    "hp": 304,
    "top": 230,
    "zero": 5.3,
    "weight": 1475,
    "rarity": "Rare",
    "scarcity": "Compacte sportive non commercialisée partout",
    "code": "TOYOTA GR COROLL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 92,
    "make": "BMW",
    "model": "M4 CSL",
    "year": 2023,
    "hp": 550,
    "top": 307,
    "zero": 3.7,
    "weight": 1625,
    "rarity": "Rare",
    "scarcity": "Série limitée à 1 000 exemplaires",
    "code": "BMW M4 CSL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 93,
    "make": "BMW",
    "model": "M5 CS",
    "year": 2022,
    "hp": 635,
    "top": 305,
    "zero": 3.0,
    "weight": 1825,
    "rarity": "Rare",
    "scarcity": "Série spéciale à production limitée",
    "code": "BMW M5 CS",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 94,
    "make": "Audi",
    "model": "R8 V10 GT RWD",
    "year": 2023,
    "hp": 620,
    "top": 320,
    "zero": 3.4,
    "weight": 1570,
    "rarity": "Rare",
    "scarcity": "Série finale limitée à 333 exemplaires",
    "code": "AUDI R8 V10 GT R",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 95,
    "make": "Mercedes-AMG",
    "model": "GT Black Series",
    "year": 2021,
    "hp": 730,
    "top": 325,
    "zero": 3.2,
    "weight": 1615,
    "rarity": "Rare",
    "scarcity": "Version Black Series produite en faible quantité",
    "code": "MERCEDES-AMG GT ",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 96,
    "make": "Jaguar",
    "model": "F-Type SVR",
    "year": 2020,
    "hp": 575,
    "top": 322,
    "zero": 3.7,
    "weight": 1700,
    "rarity": "Rare",
    "scarcity": "Version SVR arrêtée",
    "code": "JAGUAR F-TYPE SV",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 97,
    "make": "Lotus",
    "model": "Emira V6",
    "year": 2023,
    "hp": 400,
    "top": 290,
    "zero": 4.3,
    "weight": 1450,
    "rarity": "Rare",
    "scarcity": "Coupé sportif de faible diffusion",
    "code": "LOTUS EMIRA V6",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 98,
    "make": "Lotus",
    "model": "Evora GT",
    "year": 2020,
    "hp": 416,
    "top": 303,
    "zero": 3.8,
    "weight": 1415,
    "rarity": "Rare",
    "scarcity": "Sportive de niche arrêtée",
    "code": "LOTUS EVORA GT",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 99,
    "make": "Aston Martin",
    "model": "Vantage V8",
    "year": 2023,
    "hp": 510,
    "top": 314,
    "zero": 3.6,
    "weight": 1530,
    "rarity": "Rare",
    "scarcity": "Coupé GT de faible diffusion",
    "code": "ASTON MARTIN VAN",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 100,
    "make": "Maserati",
    "model": "MC20",
    "year": 2023,
    "hp": 630,
    "top": 325,
    "zero": 2.9,
    "weight": 1500,
    "rarity": "Rare",
    "scarcity": "Supercar produite en volumes restreints",
    "code": "MASERATI MC20",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 101,
    "make": "Lamborghini",
    "model": "Huracán STO",
    "year": 2022,
    "hp": 640,
    "top": 310,
    "zero": 3.0,
    "weight": 1339,
    "rarity": "Epic",
    "scarcity": "Version piste homologuée route, diffusion limitée",
    "code": "LAMBORGHINI HURA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 102,
    "make": "Lamborghini",
    "model": "Gallardo Superleggera",
    "year": 2008,
    "hp": 530,
    "top": 315,
    "zero": 3.8,
    "weight": 1330,
    "rarity": "Epic",
    "scarcity": "Version allégée produite en faible quantité",
    "code": "LAMBORGHINI GALL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 103,
    "make": "Ferrari",
    "model": "458 Speciale",
    "year": 2014,
    "hp": 605,
    "top": 325,
    "zero": 3.0,
    "weight": 1290,
    "rarity": "Epic",
    "scarcity": "Série spéciale très recherchée",
    "code": "FERRARI 458 SPEC",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 104,
    "make": "Ferrari",
    "model": "F12tdf",
    "year": 2016,
    "hp": 780,
    "top": 340,
    "zero": 2.9,
    "weight": 1415,
    "rarity": "Epic",
    "scarcity": "Série limitée à 799 exemplaires",
    "code": "FERRARI F12TDF",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 105,
    "make": "Ferrari",
    "model": "488 Pista",
    "year": 2019,
    "hp": 720,
    "top": 340,
    "zero": 2.85,
    "weight": 1385,
    "rarity": "Epic",
    "scarcity": "Version Pista à production limitée",
    "code": "FERRARI 488 PIST",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 106,
    "make": "McLaren",
    "model": "600LT",
    "year": 2019,
    "hp": 600,
    "top": 328,
    "zero": 2.9,
    "weight": 1356,
    "rarity": "Epic",
    "scarcity": "Version Longtail de faible diffusion",
    "code": "MCLAREN 600LT",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 107,
    "make": "McLaren",
    "model": "675LT",
    "year": 2016,
    "hp": 675,
    "top": 330,
    "zero": 2.9,
    "weight": 1230,
    "rarity": "Epic",
    "scarcity": "Série limitée à 500 coupés",
    "code": "MCLAREN 675LT",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 108,
    "make": "McLaren",
    "model": "Senna",
    "year": 2019,
    "hp": 800,
    "top": 335,
    "zero": 2.8,
    "weight": 1198,
    "rarity": "Epic",
    "scarcity": "Hypercar limitée à 500 exemplaires",
    "code": "MCLAREN SENNA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 109,
    "make": "Aston Martin",
    "model": "V12 Vantage",
    "year": 2023,
    "hp": 700,
    "top": 322,
    "zero": 3.5,
    "weight": 1795,
    "rarity": "Epic",
    "scarcity": "Série finale limitée à 333 coupés",
    "code": "ASTON MARTIN V12",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 110,
    "make": "Aston Martin",
    "model": "Valkyrie",
    "year": 2023,
    "hp": 1160,
    "top": 350,
    "zero": 2.5,
    "weight": 1270,
    "rarity": "Epic",
    "scarcity": "Hypercar produite en très petite série",
    "code": "ASTON MARTIN VAL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 111,
    "make": "Pagani",
    "model": "Huayra",
    "year": 2015,
    "hp": 730,
    "top": 370,
    "zero": 3.0,
    "weight": 1350,
    "rarity": "Epic",
    "scarcity": "Production très limitée",
    "code": "PAGANI HUAYRA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 112,
    "make": "Koenigsegg",
    "model": "Agera RS",
    "year": 2017,
    "hp": 1160,
    "top": 447,
    "zero": 2.8,
    "weight": 1395,
    "rarity": "Sacré",
    "scarcity": "Seulement 25 exemplaires produits",
    "code": "KOENIGSEGG AGERA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 113,
    "make": "Bugatti",
    "model": "Veyron 16.4",
    "year": 2008,
    "hp": 1001,
    "top": 407,
    "zero": 2.5,
    "weight": 1888,
    "rarity": "Legendary",
    "scarcity": "Production totale de 450 Veyron environ",
    "code": "BUGATTI VEYRON 1",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 114,
    "make": "Porsche",
    "model": "Carrera GT",
    "year": 2005,
    "hp": 612,
    "top": 330,
    "zero": 3.9,
    "weight": 1380,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 1 270 exemplaires",
    "code": "PORSCHE CARRERA ",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 115,
    "make": "Ferrari",
    "model": "Enzo",
    "year": 2004,
    "hp": 660,
    "top": 350,
    "zero": 3.6,
    "weight": 1365,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 400 exemplaires environ",
    "code": "FERRARI ENZO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 116,
    "make": "Ferrari",
    "model": "LaFerrari",
    "year": 2015,
    "hp": 963,
    "top": 350,
    "zero": 2.9,
    "weight": 1585,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 499 coupés",
    "code": "FERRARI LAFERRAR",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 117,
    "make": "Lamborghini",
    "model": "Reventón",
    "year": 2008,
    "hp": 650,
    "top": 340,
    "zero": 3.4,
    "weight": 1665,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 20 coupés",
    "code": "LAMBORGHINI REVE",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 118,
    "make": "Lexus",
    "model": "LFA",
    "year": 2012,
    "hp": 560,
    "top": 325,
    "zero": 3.7,
    "weight": 1480,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 500 exemplaires",
    "code": "LEXUS LFA",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 119,
    "make": "Mercedes-Benz",
    "model": "CLK GTR",
    "year": 1999,
    "hp": 612,
    "top": 320,
    "zero": 3.8,
    "weight": 1440,
    "rarity": "Legendary",
    "scarcity": "Très petite série homologuée route",
    "code": "MERCEDES-BENZ CL",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 120,
    "make": "Jaguar",
    "model": "XJ220",
    "year": 1993,
    "hp": 550,
    "top": 350,
    "zero": 3.6,
    "weight": 1470,
    "rarity": "Legendary",
    "scarcity": "Production limitée à environ 280 exemplaires",
    "code": "JAGUAR XJ220",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 121,
    "make": "Ferrari",
    "model": "288 GTO",
    "year": 1985,
    "hp": 400,
    "top": 305,
    "zero": 4.9,
    "weight": 1160,
    "rarity": "Legendary",
    "scarcity": "Production limitée à 272 exemplaires",
    "code": "FERRARI 288 GTO",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 122,
    "make": "Porsche",
    "model": "959",
    "year": 1988,
    "hp": 450,
    "top": 317,
    "zero": 3.7,
    "weight": 1450,
    "rarity": "Legendary",
    "scarcity": "Production routière d’environ 292 exemplaires",
    "code": "PORSCHE 959",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 123,
    "make": "Jaguar",
    "model": "XJ13",
    "year": 1966,
    "hp": 502,
    "top": 274,
    "zero": 3.0,
    "weight": 998,
    "rarity": "Sacré",
    "scarcity": "Prototype unique, jamais produit en série",
    "code": "JAGUAR XJ13",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 124,
    "make": "Aston Martin",
    "model": "DBR1",
    "year": 1958,
    "hp": 250,
    "top": 250,
    "zero": 6.0,
    "weight": 800,
    "rarity": "Sacré",
    "scarcity": "Seulement 5 exemplaires construits",
    "code": "ASTON MARTIN DBR",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 125,
    "make": "Ferrari",
    "model": "330 P4",
    "year": 1967,
    "hp": 450,
    "top": 320,
    "zero": 4.0,
    "weight": 792,
    "rarity": "Sacré",
    "scarcity": "Trois exemplaires originaux construits",
    "code": "FERRARI 330 P4",
    "glow": "#54758a",
    "art": "photo"
  },
  {
    "id": 126,
    "make": "Alfa Romeo",
    "model": "33 Stradale (1967)",
    "year": 1967,
    "hp": 230,
    "top": 260,
    "zero": 5.5,
    "weight": 700,
    "rarity": "Sacré",
    "scarcity": "Seulement 18 exemplaires environ",
    "code": "ALFA ROMEO 33 ST",
    "glow": "#54758a",
    "art": "photo"
  }
];
cars.push(...extraCars);

// 74 modèles supplémentaires (IDs 127 à 200 -> 200 voitures au total)
const moreCars = [
  {id:127,make:"Peugeot",model:"308 III",year:2023,hp:130,top:210,zero:9.7,weight:1360,rarity:"Common",scarcity:"Compacte de grande série très diffusée",code:"PEUGEOT 308 III"},
  {id:128,make:"Renault",model:"Austral",year:2023,hp:160,top:175,zero:9.7,weight:1490,rarity:"Common",scarcity:"SUV familial hybride courant",code:"RENAULT AUSTRAL"},
  {id:129,make:"Citroën",model:"C5 Aircross",year:2022,hp:130,top:195,zero:10.5,weight:1430,rarity:"Common",scarcity:"SUV familial de grande série",code:"CITROËN C5 AIRCR"},
  {id:130,make:"Volkswagen",model:"Passat B8",year:2021,hp:150,top:220,zero:8.7,weight:1480,rarity:"Common",scarcity:"Berline routière largement diffusée",code:"VW PASSAT B8"},
  {id:131,make:"Ford",model:"Puma",year:2023,hp:125,top:191,zero:9.8,weight:1280,rarity:"Common",scarcity:"Crossover urbain populaire",code:"FORD PUMA"},
  {id:132,make:"Toyota",model:"C-HR",year:2023,hp:140,top:170,zero:9.9,weight:1430,rarity:"Common",scarcity:"Crossover hybride de série",code:"TOYOTA C-HR"},
  {id:133,make:"Hyundai",model:"Kona",year:2023,hp:141,top:165,zero:10.9,weight:1410,rarity:"Common",scarcity:"SUV compact de grande diffusion",code:"HYUNDAI KONA"},
  {id:134,make:"Kia",model:"Niro",year:2023,hp:141,top:165,zero:10.4,weight:1474,rarity:"Common",scarcity:"Crossover hybride courant",code:"KIA NIRO"},
  {id:135,make:"Suzuki",model:"Swift",year:2022,hp:83,top:180,zero:12.2,weight:915,rarity:"Common",scarcity:"Citadine légère de grande série",code:"SUZUKI SWIFT"},
  {id:136,make:"Mazda",model:"3",year:2023,hp:150,top:206,zero:9.1,weight:1350,rarity:"Common",scarcity:"Compacte atmosphérique de série",code:"MAZDA 3"},
  {id:137,make:"Honda",model:"Civic XI",year:2023,hp:184,top:180,zero:7.8,weight:1517,rarity:"Common",scarcity:"Compacte hybride produite en série",code:"HONDA CIVIC XI"},
  {id:138,make:"Nissan",model:"Micra K14",year:2021,hp:92,top:178,zero:11.8,weight:1060,rarity:"Common",scarcity:"Citadine populaire, génération arrêtée",code:"NISSAN MICRA"},
  {id:139,make:"Škoda",model:"Kamiq",year:2023,hp:110,top:193,zero:10.2,weight:1250,rarity:"Common",scarcity:"SUV urbain de grande série",code:"SKODA KAMIQ"},
  {id:140,make:"Dacia",model:"Jogger",year:2023,hp:110,top:183,zero:10.5,weight:1205,rarity:"Common",scarcity:"Break familial accessible très répandu",code:"DACIA JOGGER"},
  {id:141,make:"Fiat",model:"Tipo",year:2022,hp:100,top:192,zero:11.8,weight:1295,rarity:"Common",scarcity:"Compacte de grande série",code:"FIAT TIPO"},
  {id:142,make:"MINI",model:"Cooper F56",year:2022,hp:136,top:210,zero:8.2,weight:1215,rarity:"Common",scarcity:"Citadine premium très répandue",code:"MINI COOPER F56"},
  {id:143,make:"Audi",model:"Q3",year:2023,hp:150,top:208,zero:9.4,weight:1570,rarity:"Common",scarcity:"SUV compact premium de grande série",code:"AUDI Q3"},
  {id:144,make:"BMW",model:"X1 U11",year:2023,hp:170,top:216,zero:8.3,weight:1625,rarity:"Common",scarcity:"SUV compact premium courant",code:"BMW X1 U11"},
  {id:145,make:"Mercedes-Benz",model:"GLA 200",year:2023,hp:163,top:210,zero:8.9,weight:1560,rarity:"Common",scarcity:"SUV urbain premium de série",code:"MERCEDES GLA 200"},
  {id:146,make:"Volvo",model:"XC40",year:2023,hp:163,top:180,zero:8.6,weight:1688,rarity:"Common",scarcity:"SUV compact largement diffusé",code:"VOLVO XC40"},
  {id:147,make:"Tesla",model:"Model Y Propulsion",year:2023,hp:299,top:217,zero:6.9,weight:1909,rarity:"Common",scarcity:"SUV électrique produit en très grand volume",code:"TESLA MODEL Y"},
  {id:148,make:"MG",model:"MG4 Electric",year:2023,hp:204,top:160,zero:7.9,weight:1655,rarity:"Common",scarcity:"Compacte électrique grand public",code:"MG4 ELECTRIC"},
  {id:149,make:"Renault",model:"Mégane R.S. Ultime",year:2023,hp:300,top:255,zero:5.7,weight:1440,rarity:"Uncommon",scarcity:"Série finale limitée à 1 976 exemplaires",code:"MEGANE RS ULTIME"},
  {id:150,make:"Peugeot",model:"308 GTi",year:2019,hp:263,top:250,zero:6.0,weight:1280,rarity:"Uncommon",scarcity:"Compacte sportive arrêtée",code:"PEUGEOT 308 GTI"},
  {id:151,make:"Ford",model:"Focus RS Mk3",year:2017,hp:350,top:266,zero:4.7,weight:1525,rarity:"Uncommon",scarcity:"Compacte 4 roues motrices arrêtée",code:"FORD FOCUS RS"},
  {id:152,make:"Volkswagen",model:"Scirocco R",year:2015,hp:280,top:250,zero:5.5,weight:1426,rarity:"Uncommon",scarcity:"Coupé sportif arrêté",code:"VW SCIROCCO R"},
  {id:153,make:"Honda",model:"S2000",year:2004,hp:240,top:241,zero:6.2,weight:1260,rarity:"Uncommon",scarcity:"Roadster atmosphérique culte arrêté",code:"HONDA S2000"},
  {id:154,make:"Nissan",model:"Silvia S15 Spec-R",year:2000,hp:250,top:245,zero:5.5,weight:1240,rarity:"Uncommon",scarcity:"Coupé japonais turbo arrêté",code:"NISSAN SILVIA S15"},
  {id:155,make:"Toyota",model:"Celica GT-Four ST205",year:1996,hp:242,top:245,zero:6.1,weight:1390,rarity:"Uncommon",scarcity:"Homologation rallye produite en série",code:"CELICA GT-FOUR"},
  {id:156,make:"Mazda",model:"RX-7 FD3S",year:1998,hp:280,top:250,zero:5.3,weight:1280,rarity:"Uncommon",scarcity:"Coupé à moteur rotatif bi-turbo arrêté",code:"MAZDA RX-7 FD"},
  {id:157,make:"BMW",model:"Z4 M40i",year:2023,hp:340,top:250,zero:4.5,weight:1610,rarity:"Uncommon",scarcity:"Roadster 6 cylindres de niche",code:"BMW Z4 M40I"},
  {id:158,make:"Audi",model:"TT RS Coupé",year:2022,hp:400,top:250,zero:3.7,weight:1525,rarity:"Uncommon",scarcity:"Coupé 5 cylindres modèle arrêté",code:"AUDI TT RS"},
  {id:159,make:"Mercedes-AMG",model:"CLA 45 S",year:2023,hp:421,top:270,zero:4.0,weight:1675,rarity:"Uncommon",scarcity:"Coupé 4 portes sportif spécialisé",code:"AMG CLA 45 S"},
  {id:160,make:"Alfa Romeo",model:"Giulia Quadrifoglio",year:2023,hp:520,top:308,zero:3.9,weight:1695,rarity:"Uncommon",scarcity:"Berline V6 bi-turbo peu diffusée",code:"GIULIA QV"},
  {id:161,make:"Porsche",model:"718 Boxster GTS 4.0",year:2023,hp:400,top:293,zero:4.0,weight:1435,rarity:"Uncommon",scarcity:"Roadster 6 cylindres atmosphérique",code:"718 BOXSTER GTS"},
  {id:162,make:"Chevrolet",model:"Camaro SS",year:2022,hp:455,top:250,zero:4.1,weight:1670,rarity:"Uncommon",scarcity:"Muscle car V8 peu courante en Europe",code:"CAMARO SS"},
  {id:163,make:"Dodge",model:"Charger Scat Pack",year:2022,hp:492,top:280,zero:4.3,weight:1995,rarity:"Uncommon",scarcity:"Berline V8 atmosphérique arrêtée",code:"CHARGER SCAT"},
  {id:164,make:"Lotus",model:"Elise Sport 220",year:2019,hp:220,top:233,zero:4.6,weight:924,rarity:"Uncommon",scarcity:"Roadster ultra-léger arrêté",code:"LOTUS ELISE 220"},
  {id:165,make:"Cupra",model:"Formentor VZ5",year:2023,hp:390,top:250,zero:4.2,weight:1683,rarity:"Uncommon",scarcity:"Série spéciale 5 cylindres limitée à 7 000 ex.",code:"FORMENTOR VZ5"},
  {id:166,make:"Hyundai",model:"Elantra N",year:2023,hp:280,top:250,zero:5.3,weight:1450,rarity:"Uncommon",scarcity:"Berline sportive non vendue partout",code:"HYUNDAI ELANTRA N"},
  {id:167,make:"Porsche",model:"911 Turbo S 992",year:2023,hp:650,top:330,zero:2.7,weight:1640,rarity:"Rare",scarcity:"GT hautes performances à diffusion restreinte",code:"911 TURBO S"},
  {id:168,make:"Ferrari",model:"296 GTB",year:2023,hp:830,top:330,zero:2.9,weight:1470,rarity:"Rare",scarcity:"Berlinette V6 hybride de Maranello",code:"FERRARI 296 GTB"},
  {id:169,make:"Lamborghini",model:"Huracán Tecnica",year:2023,hp:640,top:325,zero:3.2,weight:1379,rarity:"Rare",scarcity:"Édition finale V10 atmosphérique",code:"HURACAN TECNICA"},
  {id:170,make:"McLaren",model:"Artura",year:2023,hp:680,top:330,zero:3.0,weight:1498,rarity:"Rare",scarcity:"Supercar hybride à production spécialisée",code:"MCLAREN ARTURA"},
  {id:171,make:"Aston Martin",model:"DBS Superleggera",year:2021,hp:725,top:340,zero:3.4,weight:1845,rarity:"Rare",scarcity:"Grand Tourer V12 de faible diffusion",code:"DBS SUPERLEGGERA"},
  {id:172,make:"Audi",model:"RS 6 Avant GT",year:2024,hp:630,top:305,zero:3.3,weight:2075,rarity:"Rare",scarcity:"Série limitée à 660 exemplaires",code:"AUDI RS6 GT"},
  {id:173,make:"BMW",model:"M3 Touring",year:2023,hp:510,top:280,zero:3.6,weight:1865,rarity:"Rare",scarcity:"Premier break M3 de série à diffusion limitée",code:"BMW M3 TOURING"},
  {id:174,make:"Mercedes-AMG",model:"GT 63 S 4MATIC+",year:2022,hp:639,top:315,zero:3.2,weight:2120,rarity:"Rare",scarcity:"Coupé 4 portes V8 bi-turbo exclusif",code:"AMG GT 63 S"},
  {id:175,make:"Nissan",model:"Skyline GT-R R34 V-Spec",year:1999,hp:280,top:250,zero:4.9,weight:1560,rarity:"Rare",scarcity:"Icône JDM rare et recherchée",code:"SKYLINE R34"},
  {id:176,make:"Honda",model:"NSX NA1",year:1992,hp:274,top:270,zero:5.7,weight:1370,rarity:"Rare",scarcity:"Supercar japonaise classique arrêtée",code:"HONDA NSX NA1"},
  {id:177,make:"Ford",model:"Mustang Shelby GT500",year:2022,hp:760,top:290,zero:3.5,weight:1890,rarity:"Rare",scarcity:"Muscle car V8 compresseur peu importée",code:"SHELBY GT500"},
  {id:178,make:"Maserati",model:"GranTurismo Trofeo",year:2023,hp:550,top:320,zero:3.5,weight:1795,rarity:"Rare",scarcity:"Coupé GT V6 Nettuno de faible diffusion",code:"GT TROFEO"},
  {id:179,make:"Ferrari",model:"Roma",year:2022,hp:620,top:320,zero:3.4,weight:1570,rarity:"Rare",scarcity:"Coupé GT italien de prestige",code:"FERRARI ROMA"},
  {id:180,make:"Porsche",model:"Taycan Turbo GT",year:2024,hp:1034,top:305,zero:2.2,weight:2220,rarity:"Rare",scarcity:"Berline électrique la plus radicale de Porsche",code:"TAYCAN TURBO GT"},
  {id:181,make:"Ferrari",model:"SF90 Stradale",year:2022,hp:1000,top:340,zero:2.5,weight:1570,rarity:"Epic",scarcity:"Supercar hybride rechargeable de pointe",code:"SF90 STRADALE"},
  {id:182,make:"Lamborghini",model:"Revuelto",year:2024,hp:1015,top:350,zero:2.5,weight:1772,rarity:"Epic",scarcity:"Vaisseau amiral V12 hybride à faible production",code:"LAMBO REVUELTO"},
  {id:183,make:"McLaren",model:"750S",year:2024,hp:750,top:332,zero:2.8,weight:1389,rarity:"Epic",scarcity:"Supercar allégée produite en petits volumes",code:"MCLAREN 750S"},
  {id:184,make:"McLaren",model:"P1",year:2014,hp:916,top:350,zero:2.8,weight:1490,rarity:"Epic",scarcity:"Hypercar limitée à 375 exemplaires",code:"MCLAREN P1"},
  {id:185,make:"Porsche",model:"911 S/T",year:2024,hp:525,top:300,zero:3.7,weight:1380,rarity:"Epic",scarcity:"Édition anniversaire limitée à 1 963 ex.",code:"PORSCHE 911 S/T"},
  {id:186,make:"Koenigsegg",model:"Jesko",year:2023,hp:1600,top:480,zero:2.5,weight:1420,rarity:"Epic",scarcity:"Hypercar limitée à 125 exemplaires",code:"KOENIGSEGG JESKO"},
  {id:187,make:"Pagani",model:"Utopia",year:2023,hp:864,top:350,zero:2.8,weight:1280,rarity:"Epic",scarcity:"Coupé limité à 99 exemplaires",code:"PAGANI UTOPIA"},
  {id:188,make:"Bugatti",model:"W16 Mistral",year:2024,hp:1600,top:420,zero:2.4,weight:1995,rarity:"Epic",scarcity:"Roadster ultime limité à 99 exemplaires",code:"BUGATTI MISTRAL"},
  {id:189,make:"Rimac",model:"Nevera",year:2023,hp:1914,top:412,zero:1.81,weight:2300,rarity:"Epic",scarcity:"Hypercar électrique limitée à 150 ex.",code:"RIMAC NEVERA"},
  {id:190,make:"Ford",model:"GT (2017)",year:2018,hp:656,top:347,zero:3.0,weight:1385,rarity:"Epic",scarcity:"Production totale d'environ 1 350 ex.",code:"FORD GT 2018"},
  {id:191,make:"Ferrari",model:"F50",year:1996,hp:520,top:325,zero:3.8,weight:1230,rarity:"Legendary",scarcity:"Icône V12 limitée à 349 exemplaires",code:"FERRARI F50"},
  {id:192,make:"Pagani",model:"Zonda Cinque",year:2009,hp:678,top:350,zero:3.4,weight:1210,rarity:"Legendary",scarcity:"Seulement 5 coupés construits",code:"ZONDA CINQUE"},
  {id:193,make:"Lamborghini",model:"Miura P400 SV",year:1971,hp:385,top:290,zero:5.5,weight:1245,rarity:"Legendary",scarcity:"Version finale limitée à 150 exemplaires",code:"MIURA P400 SV"},
  {id:194,make:"Lamborghini",model:"Countach LP400",year:1974,hp:375,top:309,zero:5.4,weight:1065,rarity:"Legendary",scarcity:"Première série produite à 157 exemplaires",code:"COUNTACH LP400"},
  {id:195,make:"Bugatti",model:"EB110 Super Sport",year:1993,hp:610,top:351,zero:3.3,weight:1418,rarity:"Legendary",scarcity:"Environ 30 exemplaires Super Sport",code:"BUGATTI EB110 SS"},
  {id:196,make:"Porsche",model:"911 GT1 Straßenversion",year:1998,hp:544,top:308,zero:3.9,weight:1150,rarity:"Legendary",scarcity:"Environ 20 à 25 voitures de route produites",code:"PORSCHE 911 GT1"},
  {id:197,make:"Bugatti",model:"La Voiture Noire",year:2019,hp:1500,top:420,zero:2.4,weight:1995,rarity:"Sacré",scarcity:"Exemplaire unique construit pour un collectionneur",code:"LA VOITURE NOIRE"},
  {id:198,make:"Rolls-Royce",model:"Boat Tail",year:2021,hp:571,top:250,zero:5.0,weight:2560,rarity:"Sacré",scarcity:"Seulement 3 coachbuilds fabriqués à la main",code:"RR BOAT TAIL"},
  {id:199,make:"Lamborghini",model:"Veneno Coupé",year:2013,hp:750,top:355,zero:2.8,weight:1450,rarity:"Sacré",scarcity:"Seulement 4 coupés produits au total",code:"VENENO COUPE"},
  {id:200,make:"Ferrari",model:"P4/5 by Pininfarina",year:2006,hp:660,top:362,zero:3.0,weight:1200,rarity:"Sacré",scarcity:"Pièce unique carrossée sur base Enzo",code:"FERRARI P4/5"}
].map(c => ({ ...c, glow: "#54758a", art: "photo" }));
cars.push(...moreCars);

// Extension du catalogue : modèles historiques, sportives et voitures de collection (IDs 201 à 240).
const expansionCars = [
 {id:201,make:"Renault",model:"5 E-Tech 150 ch",year:2025,hp:150,top:150,zero:8.0,weight:1450,rarity:"Common",scarcity:"Citadine électrique de grande série",code:"RENAULT 5 E-TECH"},
 {id:202,make:"Peugeot",model:"508 PSE",year:2023,hp:360,top:250,zero:5.2,weight:1850,rarity:"Uncommon",scarcity:"Version sportive hybride peu diffusée",code:"PEUGEOT 508 PSE"},
 {id:203,make:"Alpine",model:"A110",year:2023,hp:252,top:250,zero:4.5,weight:1102,rarity:"Uncommon",scarcity:"Coupé léger de production spécialisée",code:"ALPINE A110"},
 {id:204,make:"Toyota",model:"GR Yaris",year:2024,hp:280,top:230,zero:5.2,weight:1280,rarity:"Uncommon",scarcity:"Petite sportive à transmission intégrale",code:"TOYOTA GR YARIS"},
 {id:205,make:"Honda",model:"Civic Type R FL5",year:2023,hp:329,top:275,zero:5.4,weight:1429,rarity:"Uncommon",scarcity:"Compacte sportive produite en volumes mesurés",code:"HONDA CIVIC TYPE R"},
 {id:206,make:"Subaru",model:"WRX STI",year:2018,hp:300,top:255,zero:5.2,weight:1500,rarity:"Uncommon",scarcity:"Berline sportive arrêtée sur plusieurs marchés",code:"SUBARU WRX STI"},
 {id:207,make:"Mitsubishi",model:"Lancer Evolution IX",year:2006,hp:280,top:250,zero:5.7,weight:1410,rarity:"Uncommon",scarcity:"Icône rallye japonaise désormais recherchée",code:"LANCER EVO IX"},
 {id:208,make:"BMW",model:"M2 CS",year:2020,hp:450,top:280,zero:4.0,weight:1550,rarity:"Rare",scarcity:"Série limitée de la sportive compacte BMW",code:"BMW M2 CS"},
 {id:209,make:"Porsche",model:"911 Dakar",year:2023,hp:480,top:240,zero:3.4,weight:1605,rarity:"Rare",scarcity:"Série limitée à 2 500 exemplaires",code:"PORSCHE 911 DAKAR"},
 {id:210,make:"Lexus",model:"LFA",year:2012,hp:560,top:325,zero:3.7,weight:1480,rarity:"Legendary",scarcity:"Supercar V10 produite à 500 exemplaires",code:"LEXUS LFA"},
 {id:211,make:"Mercedes-Benz",model:"SLS AMG Black Series",year:2014,hp:631,top:315,zero:3.6,weight:1550,rarity:"Legendary",scarcity:"Version Black Series produite à faible volume",code:"SLS BLACK SERIES"},
 {id:212,make:"Aston Martin",model:"Valkyrie",year:2023,hp:1160,top:350,zero:2.5,weight:1270,rarity:"Epic",scarcity:"Hypercar routière produite en série très limitée",code:"ASTON VALKYRIE"},
 {id:213,make:"Gordon Murray",model:"T.50",year:2023,hp:663,top:350,zero:2.8,weight:986,rarity:"Epic",scarcity:"Production limitée à 100 exemplaires",code:"GMA T.50"},
 {id:214,make:"Koenigsegg",model:"Agera RS",year:2017,hp:1160,top:447,zero:2.8,weight:1395,rarity:"Legendary",scarcity:"Seulement 25 exemplaires produits",code:"KOENIGSEGG AGERA RS"},
 {id:215,make:"Ferrari",model:"Enzo",year:2004,hp:660,top:355,zero:3.6,weight:1365,rarity:"Legendary",scarcity:"Série limitée à 399 exemplaires plus prototypes",code:"FERRARI ENZO"},
 {id:216,make:"Jaguar",model:"XJ220",year:1993,hp:550,top:341,zero:3.6,weight:1470,rarity:"Legendary",scarcity:"Production totale d'environ 275 voitures",code:"JAGUAR XJ220"},
 {id:217,make:"Porsche",model:"Carrera GT",year:2005,hp:612,top:330,zero:3.9,weight:1380,rarity:"Legendary",scarcity:"Supercar V10 produite à 1 270 exemplaires",code:"PORSCHE CARRERA GT"},
 {id:218,make:"Ferrari",model:"288 GTO",year:1985,hp:400,top:305,zero:4.9,weight:1160,rarity:"Legendary",scarcity:"Homologation spéciale produite à 272 exemplaires",code:"FERRARI 288 GTO"},
 {id:219,make:"Lamborghini",model:"Reventón",year:2008,hp:650,top:340,zero:3.4,weight:1665,rarity:"Epic",scarcity:"Série limitée à 20 coupés",code:"LAMBO REVENTON"},
 {id:220,make:"Pagani",model:"Huayra BC",year:2017,hp:789,top:370,zero:3.0,weight:1218,rarity:"Epic",scarcity:"Série spéciale produite en très petit nombre",code:"PAGANI HUAYRA BC"},
 {id:221,make:"Ferrari",model:"Monza SP2",year:2020,hp:810,top:300,zero:2.9,weight:1520,rarity:"Epic",scarcity:"Icona limitée à 499 exemplaires avec SP1",code:"FERRARI MONZA SP2"},
 {id:222,make:"Porsche",model:"911 GT2 RS",year:2018,hp:700,top:340,zero:2.8,weight:1470,rarity:"Rare",scarcity:"Version radicale produite en quantité limitée",code:"PORSCHE GT2 RS"},
 {id:223,make:"Chevrolet",model:"Corvette ZR1 C7",year:2019,hp:755,top:341,zero:2.85,weight:1615,rarity:"Rare",scarcity:"Version extrême de la Corvette de génération C7",code:"CORVETTE ZR1 C7"},
 {id:224,make:"Dodge",model:"Viper ACR",year:2017,hp:645,top:285,zero:3.4,weight:1540,rarity:"Rare",scarcity:"Dernière génération d'une sportive arrêtée",code:"DODGE VIPER ACR"},
 {id:225,make:"Lotus",model:"Emira V6",year:2023,hp:400,top:290,zero:4.3,weight:1405,rarity:"Uncommon",scarcity:"Coupé sportif de niche",code:"LOTUS EMIRA V6"},
 {id:226,make:"Maserati",model:"MC20",year:2023,hp:630,top:325,zero:2.9,weight:1500,rarity:"Rare",scarcity:"Supercar à moteur V6 en diffusion limitée",code:"MASERATI MC20"},
 {id:227,make:"Alfa Romeo",model:"8C Competizione",year:2010,hp:450,top:292,zero:4.2,weight:1585,rarity:"Legendary",scarcity:"Coupé produit à environ 500 exemplaires",code:"ALFA 8C"},
 {id:228,make:"BMW",model:"3.0 CSL (G82)",year:2023,hp:560,top:300,zero:3.7,weight:1624,rarity:"Epic",scarcity:"Série anniversaire limitée à 50 exemplaires",code:"BMW 3.0 CSL"},
 {id:229,make:"Mercedes-AMG",model:"One",year:2023,hp:1063,top:352,zero:2.9,weight:1695,rarity:"Epic",scarcity:"Hypercar hybride limitée à 275 exemplaires",code:"MERCEDES AMG ONE"},
 {id:230,make:"Bugatti",model:"Divo",year:2020,hp:1500,top:380,zero:2.4,weight:1960,rarity:"Epic",scarcity:"Série limitée à 40 exemplaires",code:"BUGATTI DIVO"},
 {id:231,make:"Ferrari",model:"Daytona SP3",year:2023,hp:840,top:340,zero:2.85,weight:1485,rarity:"Epic",scarcity:"Icona limitée à 599 exemplaires",code:"FERRARI DAYTONA SP3"},
 {id:232,make:"McLaren",model:"Speedtail",year:2020,hp:1050,top:403,zero:2.9,weight:1430,rarity:"Epic",scarcity:"Hyper-GT limitée à 106 exemplaires",code:"MCLAREN SPEEDTAIL"},
 {id:233,make:"Ferrari",model:"FXX-K Evo",year:2018,hp:1050,top:350,zero:2.5,weight:1165,rarity:"Epic",scarcity:"Programme XX non homologué route et très limité",code:"FERRARI FXX-K EVO"},
 {id:234,make:"Lamborghini",model:"Sesto Elemento",year:2011,hp:570,top:350,zero:2.5,weight:999,rarity:"Epic",scarcity:"Seulement 20 exemplaires construits",code:"SESTO ELEMENTO"},
 {id:235,make:"Toyota",model:"2000GT",year:1967,hp:150,top:220,zero:8.6,weight:1120,rarity:"Legendary",scarcity:"Environ 351 exemplaires produits",code:"TOYOTA 2000GT"},
 {id:236,make:"Jaguar",model:"E-Type Series 1",year:1967,hp:265,top:240,zero:7.0,weight:1230,rarity:"Rare",scarcity:"Icône classique recherchée, production historique",code:"JAGUAR E-TYPE"},
 {id:237,make:"Shelby",model:"Cobra 427",year:1966,hp:425,top:266,zero:4.2,weight:1068,rarity:"Legendary",scarcity:"Production originale extrêmement réduite",code:"SHELBY COBRA 427"},
 {id:238,make:"Mercedes-Benz",model:"CLK GTR Straßenversion",year:1999,hp:612,top:320,zero:3.8,weight:1440,rarity:"Sacré",scarcity:"Seulement 25 versions routières environ",code:"CLK GTR ROAD"},
 {id:239,make:"Ferrari",model:"FXX",year:2006,hp:800,top:345,zero:2.8,weight:1155,rarity:"Legendary",scarcity:"Programme XX limité à 30 exemplaires environ",code:"FERRARI FXX"},
 {id:240,make:"Bugatti",model:"Bolide",year:2024,hp:1600,top:500,zero:2.2,weight:1450,rarity:"Sacré",scarcity:"Hypercar de piste limitée à 40 exemplaires",code:"BUGATTI BOLIDE"}
].map(c => ({...c, glow:"#54758a", art:"photo"}));
cars.push(...expansionCars);

const rarities=["Common","Uncommon","Rare","Epic","Legendary","Sacré"];
const rarityColors={Common:"#9aa6b2",Uncommon:"#42d68a",Rare:"#4ca8ff",Epic:"#b07aff",Legendary:"#f2b84b",Sacré:"#c77dff"};
const rarityMeta={
 Common:{rank:"I",pips:1},
 Uncommon:{rank:"II",pips:2},
 Rare:{rank:"III",pips:3},
 Epic:{rank:"IV",pips:4},
 Legendary:{rank:"V",pips:5},
 Sacré:{rank:"VI",pips:6}
};
let state=loadState(), pending=[], revealIndex=0, viewIndex=-1, specialPack=false, activeFilter="all";
let packSealed=false, currentPackType="starter", currentPackAdmin=false, currentPackSacred=false, packDuplicateFlags=[], packHoloFlags=[];
let revealTimers=[], isRevealingAnimation=false, currentRevealedCar=null;
function loadState(){
 const defaults={credits:1000,xp:0,level:1,packs:0,owned:{},holoOwned:{},obtainedAt:{},questData:null,freePacks:10,nextFreePackAt:null};
 try{
  const saved=JSON.parse(localStorage.getItem("cardextcg-save"))||{};
  delete saved.garageSlots; // ancienne donnée ignorée depuis le retrait de cette fonctionnalité
  return {...defaults,...saved,owned:saved.owned||{},holoOwned:saved.holoOwned||{},obtainedAt:saved.obtainedAt||{}};
 }catch{return defaults}
}
function save(){
 localStorage.setItem("cardextcg-save",JSON.stringify(state));
 renderStats();
 if(currentUser && cloudSyncReady) scheduleCloudSave();
}
function scheduleCloudSave(){
 clearTimeout(cloudSaveTimer);
 cloudSaveTimer=setTimeout(async()=>{
  if(!currentUser||!cloudSyncReady)return;
  const {error}=await supabaseClient.from("player_saves").upsert({user_id:currentUser.id,save_data:state,updated_at:new Date().toISOString()},{onConflict:"user_id"});
  if(error) console.error("Synchronisation CarDexTCG:",error.message);
 },700);
}
function setConnectionStatus(connected){
 const dot=document.getElementById("connectionDot"),label=document.getElementById("connectionLabel");
 if(dot)dot.style.background=connected?"#79d8a9":"#d5a45b";
 if(label)label.textContent=connected?"Synchronisé":"Sauvegarde locale";
}
function openAccount(){document.getElementById("accountModal").classList.remove("hidden");}
function closeAccount(){document.getElementById("accountModal").classList.add("hidden");}
function showAccountState(user){
 currentUser=user||null;
 document.getElementById("authFields").hidden=!!user;
 document.getElementById("signedInPanel").hidden=!user;
 document.getElementById("accountStatus").textContent=user?"Connecté : "+(user.email||"")+". Ton e-mail n'est jamais affiché dans le classement.":"Connecte-toi pour synchroniser ta progression.";
 document.getElementById("playerName").textContent=user?(user.user_metadata?.username||"Collectionneur"):"Joueur local";
 setConnectionStatus(!!user);
}
async function syncCloudOnLogin(user){
 if(!user)return;
 cloudSyncReady=false;
 const {data,error}=await supabaseClient.from("player_saves").select("save_data").eq("user_id",user.id).maybeSingle();
 if(error){console.error(error);toast("Impossible de charger la sauvegarde en ligne.");cloudSyncReady=true;return;}
 if(data?.save_data){
  const cloudSave={...data.save_data}; delete cloudSave.garageSlots;
  state={...state,...cloudSave,owned:data.save_data.owned||{},holoOwned:data.save_data.holoOwned||{},obtainedAt:data.save_data.obtainedAt||{},freePacks:Number.isFinite(data.save_data.freePacks)?data.save_data.freePacks:10,nextFreePackAt:data.save_data.nextFreePackAt||null};
  localStorage.setItem("cardextcg-save",JSON.stringify(state));
  ensureQuestPeriods();renderAll();renderQuests();
 }else{
  const {error:insertError}=await supabaseClient.from("player_saves").insert({user_id:user.id,save_data:state});
  if(insertError)console.error("Création sauvegarde:",insertError.message);
 }
 cloudSyncReady=true;setConnectionStatus(true);
}
async function handleSignIn(){
 const email=document.getElementById("authEmail").value.trim(),password=document.getElementById("authPassword").value;
 if(!email||!password){toast("Renseigne ton e-mail et ton mot de passe.");return;}
 const {error}=await supabaseClient.auth.signInWithPassword({email,password});
 if(error)toast("Connexion impossible : "+error.message);else{toast("Connexion réussie !");closeAccount();}
}
async function handleSignUp(){
 const email=document.getElementById("authEmail").value.trim(),password=document.getElementById("authPassword").value,pseudo=document.getElementById("authPseudo").value.trim();
 if(!pseudo||pseudo.length<3){toast("Choisis un pseudo de 3 à 20 caractères.");return;}
 if(!/^[a-zA-Z0-9 _-]{3,20}$/.test(pseudo)){toast("Pseudo : lettres, chiffres, espaces, _ ou - uniquement.");return;}
 if(!email||password.length<8){toast("Renseigne un e-mail et un mot de passe de 8 caractères minimum.");return;}
 const {error}=await supabaseClient.auth.signUp({email,password,options:{data:{username:pseudo}}});
 if(error)toast("Inscription impossible : "+error.message);else toast("Inscription envoyée ! Vérifie tes e-mails si la confirmation est activée.");
}
async function handleSignOut(){
 const {error}=await supabaseClient.auth.signOut();
 if(error){toast("Déconnexion impossible.");return;}
 cloudSyncReady=false;showAccountState(null);toast("Déconnecté. Ta sauvegarde locale est conservée.");closeAccount();
}
let activeLeaderboard="cars";
async function refreshLeaderboard(metric=activeLeaderboard){
 activeLeaderboard=metric;
 const target=document.getElementById("leaderboardRows");
 const heading=document.getElementById("leaderboardMetricHeading");
 if(!target)return;
 if(heading)heading.textContent=metric==="credits"?"CRÉDITS":"MODÈLES UNIQUES";
 document.querySelectorAll(".leaderboard-tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.leaderboard===metric));
 target.innerHTML='<p class="leaderboard-empty">Chargement du classement…</p>';
 const column=metric==="credits"?"credits":"unique_cars";
 const {data,error}=await supabaseClient.from("leaderboard_public").select("username,unique_cars,credits").order(column,{ascending:false}).limit(50);
 if(error){target.innerHTML='<p class="leaderboard-empty">Classement indisponible. Vérifie que le nouveau script SQL Supabase a été exécuté.</p>';console.error(error);return;}
 if(!data?.length){target.innerHTML='<p class="leaderboard-empty">Aucun joueur classé pour le moment.</p>';return;}
 target.innerHTML=data.map((row,i)=>`<div class="leaderboard-row"><span class="rank">#${i+1}</span><b></b><strong>${metric==="credits"?(Number(row.credits)||0).toLocaleString("fr-FR"):(Number(row.unique_cars)||0)}</strong></div>`).join("");
 [...target.querySelectorAll(".leaderboard-row b")].forEach((el,i)=>el.textContent=data[i].username);
}
async function initSupabaseAccount(){
 if(!supabaseClient){setConnectionStatus(false);return;}
 document.getElementById("accountOpen").addEventListener("click",openAccount);
 document.getElementById("accountClose").addEventListener("click",closeAccount);
 document.getElementById("accountModal").addEventListener("click",e=>{if(e.target.id==="accountModal")closeAccount();});
 document.getElementById("signInBtn").addEventListener("click",handleSignIn);
 document.getElementById("signUpBtn").addEventListener("click",handleSignUp);
 document.getElementById("signOutBtn").addEventListener("click",handleSignOut);
 document.getElementById("refreshLeaderboard").addEventListener("click",refreshLeaderboard);
 document.querySelectorAll(".leaderboard-tab").forEach(btn=>btn.addEventListener("click",()=>refreshLeaderboard(btn.dataset.leaderboard)));
 const {data:{session}}=await supabaseClient.auth.getSession();
 if(session){showAccountState(session.user);await syncCloudOnLogin(session.user);}else showAccountState(null);
 supabaseClient.auth.onAuthStateChange(async(_event,session)=>{
  if(session?.user){showAccountState(session.user);await syncCloudOnLogin(session.user);}
  else{cloudSyncReady=false;showAccountState(null);}
 });
}

const FREE_PACK_INTERVAL=10*60*1000, FREE_PACK_CAP=10;
function updateFreePackClock(persist=false){
 const now=Date.now(); let changed=false;
 state.freePacks=Math.max(0,Math.min(FREE_PACK_CAP,Number(state.freePacks??FREE_PACK_CAP)));
 if(state.freePacks>=FREE_PACK_CAP){state.nextFreePackAt=null;}
 else {
  if(!Number.isFinite(Number(state.nextFreePackAt))||!state.nextFreePackAt)state.nextFreePackAt=now+FREE_PACK_INTERVAL;
  while(state.freePacks<FREE_PACK_CAP && now>=Number(state.nextFreePackAt)){
   state.freePacks++; state.nextFreePackAt=Number(state.nextFreePackAt)+FREE_PACK_INTERVAL; changed=true;
  }
  if(state.freePacks>=FREE_PACK_CAP)state.nextFreePackAt=null;
 }
 const button=document.getElementById("freePackBtn"), count=document.getElementById("freePackCount"), timer=document.getElementById("freePackTimer"), fill=document.getElementById("freePackFill");
 if(count)count.textContent=`${state.freePacks} / ${FREE_PACK_CAP} boosters`;
 if(button){button.disabled=state.freePacks<=0;button.textContent=state.freePacks>0?"Ouvrir un booster gratuit":"Aucun booster disponible";}
 if(timer){if(state.freePacks>=FREE_PACK_CAP)timer.textContent="Stock maximum atteint";else{const left=Math.max(0,Number(state.nextFreePackAt)-now);const mm=String(Math.floor(left/60000)).padStart(2,"0"),ss=String(Math.floor((left%60000)/1000)).padStart(2,"0");timer.textContent=`Prochain booster dans ${mm}:${ss}`;}}
 if(fill)fill.style.width=`${Math.max(0,Math.min(100,state.freePacks/FREE_PACK_CAP*100))}%`;
 if(changed&&persist)save();
}
function consumeFreePack(){updateFreePackClock(false);if(state.freePacks<=0)return false;const wasFull=state.freePacks>=FREE_PACK_CAP;state.freePacks--;if(wasFull||!state.nextFreePackAt)state.nextFreePackAt=Date.now()+FREE_PACK_INTERVAL;save();updateFreePackClock(false);return true;}
function ownedCount(){return Object.values(state.owned).reduce((a,b)=>a+b,0)}
function uniqueCount(){return Object.keys(state.owned).length}
function renderStats(){
 document.getElementById("credits").textContent=state.credits.toLocaleString("fr-FR");updateFreePackClock(false);
 document.getElementById("statCards").textContent=ownedCount();document.getElementById("statModels").textContent=uniqueCount();document.getElementById("statTotal").textContent=cars.length;
 document.getElementById("statLevel").textContent=state.level;document.getElementById("levelSide").textContent=state.level;document.getElementById("statPacks").textContent=state.packs;
 document.getElementById("xpText").textContent=state.xp;document.getElementById("xpBar").style.width=Math.min(100,state.xp)+"%";
 document.getElementById("collectionCount").textContent=`${ownedCount()} carte${ownedCount()>1?"s":""} possédée${ownedCount()>1?"s":""}`;
}


/* ==========================================================================
   QUÊTES QUOTIDIENNES, HEBDOMADAIRES ET MENSUELLES
   ========================================================================== */
const QUEST_DEFINITIONS = {
 daily:[
  {id:"d_pack",title:"Un tour dans la collection",desc:"Ouvre 1 booster.",type:"packs",target:1,reward:120,xp:10},
  {id:"d_discover",title:"Nouvelle rencontre",desc:"Découvre 1 modèle que tu ne possèdes pas encore.",type:"newModels",target:1,reward:140,xp:12},
  {id:"d_cards",title:"La pochette se remplit",desc:"Récupère 5 cartes.",type:"cards",target:5,reward:100,xp:8},
  {id:"d_brands",title:"Curiosité automobile",desc:"Obtiens des cartes de 2 marques différentes aujourd’hui.",type:"brands",target:2,reward:120,xp:10},
  {id:"d_rare",title:"Belle trouvaille",desc:"Obtiens 1 carte Rare ou mieux.",type:"rareCards",target:1,reward:160,xp:14}
 ],
 weekly:[
  {id:"w_packs",title:"Rendez-vous dans la collection",desc:"Ouvre 6 boosters cette semaine.",type:"packs",target:6,reward:650,xp:45},
  {id:"w_models",title:"Élargir la collection",desc:"Découvre 5 nouveaux modèles.",type:"newModels",target:5,reward:700,xp:50},
  {id:"w_rare",title:"Chasseur de belles pièces",desc:"Obtiens 5 cartes Rares ou mieux.",type:"rareCards",target:5,reward:750,xp:55},
  {id:"w_brands",title:"Tour du monde automobile",desc:"Obtiens des cartes de 5 marques différentes cette semaine.",type:"brands",target:5,reward:600,xp:45},
  {id:"w_epic",title:"Pièce de choix",desc:"Obtiens 1 carte Épique ou mieux.",type:"epicCards",target:1,reward:900,xp:65}
 ],
 monthly:[
  {id:"m_packs",title:"Collectionneur assidu",desc:"Ouvre 20 boosters au cours du mois.",type:"packs",target:20,reward:2200,xp:150},
  {id:"m_models",title:"Une collection qui s'agrandit",desc:"Découvre 15 nouveaux modèles.",type:"newModels",target:15,reward:2400,xp:160},
  {id:"m_rare",title:"La chasse aux raretés",desc:"Obtiens 15 cartes Rares ou mieux.",type:"rareCards",target:15,reward:2500,xp:170},
  {id:"m_brands",title:"Passion sans frontières",desc:"Obtiens des cartes de 10 marques différentes ce mois-ci.",type:"brands",target:10,reward:2000,xp:140},
  {id:"m_epic",title:"Une pièce d’exception",desc:"Obtiens 2 cartes Épiques ou mieux au cours du mois.",type:"epicCards",target:2,reward:3000,xp:200}
 ]
};
function periodKey(kind,date=new Date()){
 const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");
 if(kind==="daily")return `${y}-${m}-${d}`;
 if(kind==="monthly")return `${y}-${m}`;
 const monday=new Date(y,date.getMonth(),date.getDate());
 monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
 return `${monday.getFullYear()}-${String(monday.getMonth()+1).padStart(2,"0")}-${String(monday.getDate()).padStart(2,"0")}`;
}
function makeQuestPeriod(kind){
 return {key:periodKey(kind),stats:{packs:0,newModels:0,cards:0,rareCards:0,epicCards:0,legendaryCards:0,brands:[]},items:QUEST_DEFINITIONS[kind].map(q=>({...q,claimed:false}))};
}
function ensureQuestPeriods(){
 if(!state.questData)state.questData={};
 ["daily","weekly","monthly"].forEach(kind=>{
  if(!state.questData[kind]||state.questData[kind].key!==periodKey(kind))state.questData[kind]=makeQuestPeriod(kind);
  if(!Array.isArray(state.questData[kind].stats.brands))state.questData[kind].stats.brands=[];
 });
}
function ownedBrandCount(){
 return new Set(cars.filter(c=>(state.owned[c.id]||0)>0).map(c=>c.make)).size;
}
function recordQuestActivity(cards,discovered){
 ensureQuestPeriods();
 const counts={
  packs:1,newModels:discovered.length,cards:cards.length,
  rareCards:cards.filter(c=>rarities.indexOf(c.rarity)>=2).length,
  epicCards:cards.filter(c=>rarities.indexOf(c.rarity)>=3).length,
  legendaryCards:cards.filter(c=>["Legendary","Sacré"].includes(c.rarity)).length
 };
 ["daily","weekly","monthly"].forEach(kind=>{
  const stats=state.questData[kind].stats;
  Object.keys(counts).forEach(k=>stats[k]=(stats[k]||0)+counts[k]);
  stats.brands=[...new Set([...(stats.brands||[]),...cards.map(c=>c.make)])];
 });
 save();
 renderQuests();
}
function questProgress(q,period){
 if(q.type==="brands")return Math.min(q.target,(period.stats.brands||[]).length);
 return Math.min(q.target,period.stats[q.type]||0);
}
function claimQuest(kind,id){
 ensureQuestPeriods();
 const period=state.questData[kind],q=period.items.find(x=>x.id===id);
 if(!q||q.claimed||questProgress(q,period)<q.target)return;
 q.claimed=true;state.credits+=q.reward;state.xp+=q.xp;
 if(state.xp>=100){
  const gained=Math.floor(state.xp/100);state.level+=gained;state.xp%=100;state.credits+=gained*100;
  SoundEngine.playLevelUp();
 }
 save();renderQuests();SoundEngine.playCollect();
 toast(`Récompense récupérée : +${q.reward.toLocaleString("fr-FR")} CR et +${q.xp} XP`);
}
function renderQuests(){
 const root=document.getElementById("questSections");if(!root)return;
 ensureQuestPeriods();
 const labels={daily:"Quotidiennes",weekly:"Hebdomadaires",monthly:"Mensuelles"};
 const subtitles={daily:"Des missions rapides pour ta session du jour.",weekly:"Fais évoluer ta collection au fil de tes ouvertures.",monthly:"Des objectifs de fond pour les collectionneurs réguliers."};
 const periods=["daily","weekly","monthly"];
 const total=periods.reduce((n,k)=>n+state.questData[k].items.length,0);
 const completed=periods.reduce((n,k)=>n+state.questData[k].items.filter(q=>q.claimed).length,0);
 const ready=periods.reduce((n,k)=>n+state.questData[k].items.filter(q=>!q.claimed&&questProgress(q,state.questData[k])>=q.target).length,0);
 root.innerHTML=`<div class="quest-overview">
   <div class="quest-overview-copy"><span class="eyebrow">CENTRE DE MISSIONS</span><h3>Ta progression <em>de collectionneur.</em></h3><p>Accomplis les objectifs, récupère tes crédits et fais grandir ta collection.</p></div>
   <div class="quest-overview-stats"><div><strong>${completed}<small>/${total}</small></strong><span>RÉCOMPENSES RÉCUPÉRÉES</span></div><div><strong>${ready}</strong><span>PRÊTES À RÉCUPÉRER</span></div></div>
   <div class="quest-total-track"><span style="width:${total?completed/total*100:0}%"></span></div>
  </div>`+periods.map(kind=>{
   const period=state.questData[kind];
   const done=period.items.filter(q=>q.claimed).length;
   const readyCount=period.items.filter(q=>!q.claimed&&questProgress(q,period)>=q.target).length;
   return `<section class="quest-group quest-${kind}">
    <div class="quest-group-head"><div class="quest-heading-main"><span class="quest-period-icon">${kind==="daily"?"◷":kind==="weekly"?"▦":"✦"}</span><div><div class="eyebrow">${kind==="daily"?"RESET QUOTIDIEN":kind==="weekly"?"RESET HEBDOMADAIRE":"RESET MENSUEL"}</div><h3>${labels[kind]}</h3><p>${subtitles[kind]}</p></div></div>
     <div class="quest-group-meta"><strong>${done} / ${period.items.length}</strong><span>récupérées</span><b>${readyCount?`${readyCount} prête${readyCount>1?"s":""}`:"EN COURS"}</b></div></div>
    <div class="quest-grid">${period.items.map(q=>{
     const progress=questProgress(q,period),doneNow=progress>=q.target,percent=Math.min(100,progress/q.target*100);
     return `<article class="quest-card ${doneNow?"is-complete":""} ${q.claimed?"is-claimed":""}">
      <div class="quest-card-top"><span class="quest-symbol">${q.claimed?"✓":doneNow?"★":"✦"}</span><span class="quest-reward">+${q.reward.toLocaleString("fr-FR")} CR</span></div>
      <h4>${q.title}</h4><p>${q.desc}</p>
      <div class="quest-progress-meta"><span>PROGRESSION</span><b>${Math.min(progress,q.target)} <i>/ ${q.target}</i></b></div>
      <div class="quest-progress-line"><span style="width:${percent}%"></span></div>
      <div class="quest-card-bottom"><small>✧ +${q.xp} XP</small>
      <button class="quest-claim" data-quest-kind="${kind}" data-quest-id="${q.id}" ${!doneNow||q.claimed?"disabled":""}>${q.claimed?"Récompense récupérée":doneNow?"Récupérer la récompense":"En cours"}</button></div>
     </article>`;
    }).join("")}</div></section>`;
  }).join("");
}

/* ==========================================================================
   MOTEUR AUDIO (Web Audio API : effets satisfaisants + musique épique Sacré)
   ========================================================================== */
const SoundEngine = (() => {
 const STORAGE_KEY = "cardextcg-audio";
 let prefs = { enabled: true, volume: 0.7 };
 try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (saved && typeof saved.enabled === "boolean" && typeof saved.volume === "number") {
   prefs = { enabled: saved.enabled, volume: Math.max(0, Math.min(1, saved.volume)) };
  }
 } catch {}

 let ctx = null, masterGain = null, reverbNode = null, activeThemeGain = null, activeThemeNodes = [];

 function savePrefs() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch {}
 }

 function ensureContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
   ctx = new AudioCtx();
   masterGain = ctx.createGain();
   masterGain.gain.value = prefs.enabled ? prefs.volume : 0;
   masterGain.connect(ctx.destination);
   reverbNode = createReverb(ctx, 2.3);
   const reverbGain = ctx.createGain();
   reverbGain.gain.value = 0.34;
   reverbNode.connect(reverbGain);
   reverbGain.connect(masterGain);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
 }

 function createReverb(audioCtx, duration = 2.2) {
  const rate = audioCtx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = audioCtx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
   const data = impulse.getChannelData(ch);
   for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
   }
  }
  const convolver = audioCtx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
 }

 function canPlay() {
  return prefs.enabled && prefs.volume > 0.001;
 }

 function playTone(freq, startOffset, duration, { type = "sine", gain = 0.14, freqEnd = null, filterFreq = null, reverb = false, targetGain = null } = {}) {
  const audioCtx = ensureContext();
  if (!audioCtx || !canPlay()) return null;
  const now = audioCtx.currentTime + startOffset;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(gain, now + Math.min(0.03, duration * 0.25));
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  let dest = targetGain || masterGain;
  if (filterFreq) {
   const filter = audioCtx.createBiquadFilter();
   filter.type = "lowpass";
   filter.frequency.setValueAtTime(filterFreq, now);
   osc.connect(filter);
   filter.connect(g);
  } else {
   osc.connect(g);
  }
  g.connect(dest);
  if (reverb && reverbNode) g.connect(reverbNode);

  osc.start(now);
  osc.stop(now + duration + 0.04);
  return osc;
 }

 function playNoise(startOffset, duration, { filterType = "bandpass", freqStart = 900, freqEnd = 2400, gain = 0.12, reverb = false, targetGain = null } = {}) {
  const audioCtx = ensureContext();
  if (!audioCtx || !canPlay()) return null;
  const now = audioCtx.currentTime + startOffset;
  const bufferSize = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

  const src = audioCtx.createBufferSource();
  src.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqStart, now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  filter.Q.value = 1.4;

  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(gain, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(g);
  g.connect(targetGain || masterGain);
  if (reverb && reverbNode) g.connect(reverbNode);

  src.start(now);
  src.stop(now + duration + 0.03);
  return src;
 }

 function stopTheme() {
  if (!ctx || !activeThemeGain) return;
  try {
   const now = ctx.currentTime;
   activeThemeGain.gain.cancelScheduledValues(now);
   activeThemeGain.gain.setValueAtTime(activeThemeGain.gain.value, now);
   activeThemeGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
  } catch {}
  const nodes = activeThemeNodes.slice();
  activeThemeNodes = [];
  setTimeout(() => nodes.forEach(n => { try { n.stop(); } catch {} }), 280);
  activeThemeGain = null;
 }

 function playClick() {
  playTone(760, 0, 0.045, { type: "triangle", gain: 0.055, freqEnd: 420 });
 }

 function playZoomOpen() {
  playTone(440, 0, 0.11, { type: "sine", gain: 0.07, freqEnd: 660, reverb: true });
 }

 function playError() {
  playTone(170, 0, 0.14, { type: "sawtooth", gain: 0.07, freqEnd: 110, filterFreq: 420 });
 }

 function playPackTear() {
  playNoise(0, 0.34, { filterType: "bandpass", freqStart: 700, freqEnd: 3600, gain: 0.18, reverb: true });
  playTone(130, 0.02, 0.22, { type: "sine", gain: 0.16, freqEnd: 52 });
  playTone(523.25, 0.16, 0.22, { type: "triangle", gain: 0.08, reverb: true });
  playTone(783.99, 0.22, 0.28, { type: "sine", gain: 0.07, reverb: true });
 }

 function playCardFlip(rarity) {
  playNoise(0, 0.14, { filterType: "highpass", freqStart: 1200, freqEnd: 3200, gain: 0.07 });
  playTone(280, 0, 0.09, { type: "triangle", gain: 0.07, freqEnd: 520 });
  if (rarity === "Uncommon") {
   playTone(587.33, 0.06, 0.22, { type: "sine", gain: 0.07, reverb: true });
  } else if (rarity === "Rare") {
   [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.06 + i * 0.055, 0.36, { type: "triangle", gain: 0.08, reverb: true }));
  } else if (rarity === "Epic") {
   [392.0, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => playTone(f, 0.05 + i * 0.05, 0.55, { type: "sawtooth", gain: 0.06, filterFreq: 2100, reverb: true }));
  }
 }

 function playLegendarySequence() {
  if (!canPlay()) return;
  // Phase 1 : montée en tension pendant le tremblement (0 -> 0.85s)
  playTone(110, 0, 0.86, { type: "sawtooth", gain: 0.09, freqEnd: 290, filterFreq: 950, reverb: true });
  playTone(55, 0, 0.86, { type: "sine", gain: 0.13, freqEnd: 95 });
  playNoise(0.15, 0.7, { filterType: "bandpass", freqStart: 400, freqEnd: 2400, gain: 0.07, reverb: true });
  // Phase 2 : impact doré au retournement (0.85s)
  playTone(150, 0.85, 0.5, { type: "sine", gain: 0.22, freqEnd: 46 });
  playNoise(0.85, 0.28, { filterType: "bandpass", freqStart: 1200, freqEnd: 4200, gain: 0.14, reverb: true });
  const goldChord = [261.63, 392.0, 493.88, 587.33, 783.99, 1046.5];
  goldChord.forEach((f, i) => {
   playTone(f, 0.86 + i * 0.045, 1.35, { type: i < 2 ? "sawtooth" : "triangle", gain: 0.085, filterFreq: 2600, reverb: true });
  });
 }

 function playSacredBossTheme() {
  const audioCtx = ensureContext();
  if (!audioCtx || !canPlay()) return;
  stopTheme();
  const themeGain = audioCtx.createGain();
  themeGain.gain.value = 1;
  themeGain.connect(masterGain);
  activeThemeGain = themeGain;
  const track = n => { if (n) activeThemeNodes.push(n); };

  const playKick = (t, g = 0.25) => {
   track(playTone(135, t, 0.16, { type: "sine", gain: g, freqEnd: 42, targetGain: themeGain }));
   track(playNoise(t, 0.03, { filterType: "lowpass", freqStart: 1200, freqEnd: 240, gain: g * 0.35, targetGain: themeGain }));
  };
  const playSnare = (t, g = 0.16) => {
   track(playTone(205, t, 0.11, { type: "triangle", gain: g * 0.8, freqEnd: 125, targetGain: themeGain }));
   track(playNoise(t, 0.14, { filterType: "bandpass", freqStart: 2200, freqEnd: 1400, gain: g, reverb: true, targetGain: themeGain }));
  };
  const playHat = (t, g = 0.045, dur = 0.04) => {
   track(playNoise(t, dur, { filterType: "highpass", freqStart: 7800, freqEnd: 9500, gain: g, targetGain: themeGain }));
  };

  // Phase 1 : Build-up DNB pendant le tremblement (0 -> 1.8s)
  track(playTone(36.71, 0, 1.82, { type: "sine", gain: 0.17, freqEnd: 73.42, targetGain: themeGain }));
  track(playTone(73.42, 0, 1.82, { type: "sawtooth", gain: 0.09, freqEnd: 146.83, filterFreq: 680, reverb: true, targetGain: themeGain }));
  track(playTone(220, 0.25, 1.55, { type: "sawtooth", gain: 0.06, freqEnd: 880, filterFreq: 2400, reverb: true, targetGain: themeGain }));
  const rollTimes = [0, 0.34, 0.68, 0.90, 1.08, 1.24, 1.36, 1.46, 1.54, 1.61, 1.67, 1.72];
  rollTimes.forEach((t, idx) => {
   playSnare(t, 0.06 + idx * 0.009);
  });

  // Phase 2 : DROP DRUM & BASS ~174 BPM (1.8s -> 12.8s, 8 mesures)
  const dropStart = 1.8;
  const beat = 60 / 180; // DNB rapide : 180 BPM
  const eighth = beat / 2;
  const sixteenth = beat / 4;

  // Impact massif au drop
  playKick(dropStart, 0.3);
  track(playNoise(dropStart, 0.55, { filterType: "bandpass", freqStart: 1200, freqEnd: 5200, gain: 0.18, reverb: true, targetGain: themeGain }));

  const bassBars = [
   { sub: 36.71, reese: 73.42, chord: [146.83, 220.0, 261.63, 349.23, 440.0], arp: [587.33, 698.46, 880.0, 1046.5] }, // Dm
   { sub: 36.71, reese: 73.42, chord: [146.83, 220.0, 261.63, 349.23, 523.25], arp: [587.33, 698.46, 880.0, 1174.66] },
   { sub: 58.27, reese: 116.54, chord: [116.54, 174.61, 233.08, 293.66, 466.16], arp: [466.16, 587.33, 698.46, 932.33] }, // Bb
   { sub: 58.27, reese: 116.54, chord: [116.54, 174.61, 233.08, 349.23, 466.16], arp: [466.16, 698.46, 783.99, 932.33] },
   { sub: 49.00, reese: 98.00, chord: [98.00, 196.0, 293.66, 349.23, 466.16], arp: [392.0, 587.33, 698.46, 783.99] }, // Gm
   { sub: 49.00, reese: 98.00, chord: [98.00, 196.0, 293.66, 392.0, 466.16], arp: [466.16, 587.33, 783.99, 932.33] },
   { sub: 55.00, reese: 110.0, chord: [110.0, 220.0, 277.18, 329.63, 440.0], arp: [440.0, 554.37, 659.25, 880.0] }, // A
   { sub: 55.00, reese: 110.0, chord: [110.0, 220.0, 277.18, 440.0, 554.37], arp: [554.37, 659.25, 880.0, 1108.73] }
  ];

  bassBars.forEach((bar, bIdx) => {
   const bStart = dropStart + bIdx * beat * 4;

   // Rythme Two-Step Drum & Bass (Kick 1 & 3.5, Snare 2 & 4 + ghost snares + hats)
   playKick(bStart, 0.24);
   playSnare(bStart + beat * 1, 0.165);
   playSnare(bStart + beat * 1.75, 0.055);
   playSnare(bStart + beat * 2.25, 0.048);
   playKick(bStart + beat * 2.5, 0.23);
   playSnare(bStart + beat * 3, 0.175);
   playSnare(bStart + beat * 3.75, 0.06);

   for (let e = 0; e < 8; e++) {
    playHat(bStart + e * eighth, e % 2 === 0 ? 0.05 : 0.032, e === 6 ? 0.09 : 0.035);
    if (e === 3 || e === 7) playHat(bStart + e * eighth + sixteenth, 0.025, 0.028);
   }

   // Sub & Reese Bass agressif + modulation
   const barDur = beat * 4;
   track(playTone(bar.sub, bStart, barDur * 0.96, { type: "sine", gain: 0.19, targetGain: themeGain }));
   track(playTone(bar.reese, bStart, barDur * 0.96, { type: "sawtooth", gain: 0.075, filterFreq: 520, targetGain: themeGain }));
   track(playTone(bar.reese * 1.008, bStart, barDur * 0.96, { type: "sawtooth", gain: 0.07, filterFreq: 680, targetGain: themeGain }));
   track(playTone(bar.reese * 2, bStart + beat * 2.5, beat * 1.2, { type: "sawtooth", gain: 0.06, filterFreq: 980, freqEnd: bar.reese * 1.98, targetGain: themeGain }));

   // Nappe épique toutes les 2 mesures
   if (bIdx % 2 === 0) {
    bar.chord.forEach((f, ci) => {
     track(playTone(f, bStart, barDur * 1.95, {
      type: ci < 2 ? "sawtooth" : "triangle",
      gain: 0.042,
      filterFreq: 1850,
      reverb: true,
      targetGain: themeGain
     }));
    });
   }

   // Arpège DNB rapide & lumineux
   for (let step = 0; step < 8; step++) {
    const note = bar.arp[step % bar.arp.length];
    track(playTone(note, bStart + step * eighth, eighth * 0.85, {
     type: "triangle",
     gain: 0.052,
     reverb: true,
     targetGain: themeGain
    }));
   }
   // Breakbeats syncopés et stabs de basse pour un drop plus nerveux.
   [0.5, 1.5, 2.75, 3.5].forEach((beatOffset, hit) => {
    const t=bStart+beat*beatOffset;
    if(hit===1||hit===3)playSnare(t,0.10);
    else playKick(t,0.14);
   });
   for(let s=0;s<16;s++){
    if(s%4===2||s%4===3)playHat(bStart+s*sixteenth,0.022,0.022);
   }
  });
 }

 function playCollect() {
  [523.25, 659.25, 783.99].forEach((f, i) => playTone(f, i * 0.055, 0.24, { type: "triangle", gain: 0.08, reverb: true }));
 }

 function playLevelUp() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => playTone(f, i * 0.075, 0.4, { type: "triangle", gain: 0.095, reverb: true }));
 }

 function setEnabled(val) {
  prefs.enabled = Boolean(val);
  if (masterGain && ctx) masterGain.gain.setValueAtTime(prefs.enabled ? prefs.volume : 0, ctx.currentTime);
  if (!prefs.enabled) stopTheme();
  savePrefs();
  syncControls();
 }

 function setVolume(vol) {
  prefs.volume = Math.max(0, Math.min(1, vol));
  if (prefs.volume > 0 && !prefs.enabled) prefs.enabled = true;
  if (masterGain && ctx) masterGain.gain.setValueAtTime(prefs.enabled ? prefs.volume : 0, ctx.currentTime);
  savePrefs();
  syncControls();
 }

 function syncControls() {
  const btn = document.getElementById("audioToggle");
  const slider = document.getElementById("volumeSlider");
  if (btn) {
   const muted = !prefs.enabled || prefs.volume === 0;
   btn.textContent = muted ? "🔇" : prefs.volume < 0.45 ? "🔉" : "🔊";
   btn.classList.toggle("is-muted", muted);
  }
  if (slider) slider.value = String(Math.round(prefs.volume * 100));
 }

 return {
  playClick, playZoomOpen, playError, playPackTear, playCardFlip,
  playLegendarySequence, playSacredBossTheme, playCollect, playLevelUp,
  stopTheme, setEnabled, setVolume, syncControls
 };
})();

/* ==========================================================================
   PHOTOS DES VOITURES (Wikipedia Lead Image + Commons filtré + Cache local)
   ========================================================================== */
const PHOTO_CACHE_KEY = "cardextcg-photo-cache-v2";
const TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const photoCache = new Map();
const photoPromises = new Map();
const failedPhotoIds = new Set();

(function hydratePhotoCache() {
 try {
  const raw = JSON.parse(localStorage.getItem(PHOTO_CACHE_KEY) || "{}");
  Object.entries(raw).forEach(([id, photo]) => {
   if (photo && typeof photo.url === "string" && typeof photo.page === "string") {
    photoCache.set(Number(id), photo);
   }
  });
 } catch {}
})();

function persistPhotoCache() {
 try {
  const obj = {};
  let count = 0;
  for (const [id, photo] of photoCache.entries()) {
   obj[id] = photo;
   if (++count >= 140) break;
  }
  localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(obj));
 } catch {}
}

function stripHtml(value) {
 const node = document.createElement("div");
 node.innerHTML = value || "";
 return node.textContent.trim();
}

function normalizeText(str) {
 return String(str || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, " ")
  .trim();
}

const BAD_IMAGE_RE = /\b(logo|badge|emblem|flag|map|icon|diagram|blueprint|sketch|drawing|interior|cockpit|dashboard|steering|wheel|rim|tyre|tire|engine|motor|seat|key|toy|diecast|hot wheels|lego|crash|wreck|headlight|taillight|exhaust|brake|placard|sign|wiki|stamp)\b/i;
const BAD_PAGE_RE = /\b(disambiguation|list of|company|corporation|motorsport|racing team|grand prix|museum|engine|factory)\b/i;

function isAcceptableLicense(license) {
 return Boolean(license) && !/non.?commercial|\bnc\b|no.?derivatives|\bnd\b/i.test(license);
}

function titleMatchesCar(title, car) {
 const normTitle = normalizeText(title);
 if (BAD_PAGE_RE.test(normTitle)) return false;
 const makeTokens = normalizeText(car.make).split(" ").filter(t => t.length >= 2);
 const modelTokens = normalizeText(car.model).split(" ").filter(t => t.length >= 2);
 const hasMake = makeTokens.some(t => normTitle.includes(t));
 const modelMatches = modelTokens.filter(t => normTitle.includes(t)).length;
 if (hasMake && modelMatches >= 1) return true;
 return modelTokens.length >= 2 && modelMatches >= 2;
}

async function fetchCommonsMetadataByFilename(filename) {
 const api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=" +
  encodeURIComponent("File:" + filename) +
  "&prop=imageinfo&iiprop=url%7Csize%7Cmime%7Cextmetadata&iiurlwidth=1200&origin=*";
 const res = await fetch(api);
 if (!res.ok) return null;
 const data = await res.json();
 const page = Object.values(data.query?.pages || {})[0];
 const info = page?.imageinfo?.[0];
 if (!info || !info.thumburl) return null;
 if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || "")) return null;
 if ((info.width || 0) < 620 || (info.width || 0) < (info.height || 1) * 1.06) return null;
 const meta = info.extmetadata || {};
 const license = stripHtml(meta.LicenseShortName?.value || "");
 if (!isAcceptableLicense(license)) return null;
 return {
  url: info.thumburl,
  page: info.descriptionurl || ("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(filename)),
  license,
  artist: stripHtml(meta.Artist?.value || "Auteur non indiqué")
 };
}

async function searchWikipediaPhoto(car, lang) {
 const query = `${car.make} ${car.model}`;
 const api = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&format=json&gsrsearch=` +
  encodeURIComponent(query) +
  "&gsrlimit=5&prop=pageimages%7Cinfo&piprop=thumbnail&pithumbsize=1200&pilicense=free&origin=*";
 const res = await fetch(api);
 if (!res.ok) return null;
 const data = await res.json();
 const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
 for (const page of pages) {
  if (!page.pageimage || !page.thumbnail) continue;
  if (!titleMatchesCar(page.title, car)) continue;
  if (BAD_IMAGE_RE.test(page.pageimage)) continue;
  const { width = 0, height = 0 } = page.thumbnail;
  if (width < 600 || width < height * 1.06) continue;
  const metaPhoto = await fetchCommonsMetadataByFilename(page.pageimage);
  if (metaPhoto) return metaPhoto;
 }
 return null;
}

async function searchCommonsPhoto(car) {
 const cleanModel = car.model.replace(/\([^)]*\)/g, "").trim();
 const terms = `${car.make} ${cleanModel}`;
 const api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&format=json&gsrnamespace=6&gsrlimit=14&gsrsearch=" +
  encodeURIComponent(terms) +
  "&prop=imageinfo&iiprop=url%7Csize%7Cmime%7Cextmetadata&iiurlwidth=1200&origin=*";
 const res = await fetch(api);
 if (!res.ok) return null;
 const data = await res.json();
 const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
 const makeTokens = normalizeText(car.make).split(" ").filter(t => t.length >= 2);
 const modelTokens = normalizeText(cleanModel).split(" ").filter(t => t.length >= 2);

 const scored = [];
 for (const page of pages) {
  const info = page.imageinfo?.[0];
  if (!info?.thumburl) continue;
  if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || "")) continue;
  if ((info.width || 0) < 680 || (info.height || 0) < 380) continue;
  const ratio = info.width / info.height;
  if (ratio < 1.12 || ratio > 2.4) continue;
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || "");
  if (!isAcceptableLicense(license)) continue;

  const desc = stripHtml(meta.ImageDescription?.value || "");
  if (BAD_IMAGE_RE.test(page.title) || BAD_IMAGE_RE.test(desc)) continue;

  const normFile = normalizeText(page.title);
  const makeHits = makeTokens.filter(t => normFile.includes(t)).length;
  const modelHits = modelTokens.filter(t => normFile.includes(t)).length;
  if (modelHits === 0 && makeHits === 0) continue;

  let score = makeHits * 4 + modelHits * 6;
  if (normFile.includes(String(car.year))) score += 2;
  if (ratio >= 1.3 && ratio <= 1.85) score += 2;
  score -= (page.index || 0) * 0.35;
  scored.push({ page, info, meta, license, score });
 }

 scored.sort((a, b) => b.score - a.score);
 const best = scored[0];
 if (!best) return null;
 return {
  url: best.info.thumburl,
  page: best.info.descriptionurl,
  license: best.license,
  artist: stripHtml(best.meta.Artist?.value || "Auteur non indiqué")
 };
}

function resolveCarPhoto(car) {
 if (photoCache.has(car.id)) return Promise.resolve(photoCache.get(car.id));
 if (failedPhotoIds.has(car.id)) return Promise.resolve(null);
 if (photoPromises.has(car.id)) return photoPromises.get(car.id);

 const promise = (async () => {
  try {
   let photo = await searchWikipediaPhoto(car, "en");
   if (!photo) photo = await searchWikipediaPhoto(car, "fr");
   if (!photo) photo = await searchCommonsPhoto(car);
   if (!photo) {
    failedPhotoIds.add(car.id);
    return null;
   }
   photoCache.set(car.id, photo);
   persistPhotoCache();
   return photo;
  } catch {
   failedPhotoIds.add(car.id);
   return null;
  } finally {
   photoPromises.delete(car.id);
  }
 })();

 photoPromises.set(car.id, promise);
 return promise;
}

function updateImagesForCar(carId, photo) {
 document.querySelectorAll(`img.car-photo[data-car-id="${carId}"]`).forEach(img => {
  if (photo) applyPhoto(img, photo);
  else markPhotoUnavailable(img);
 });
}

function markPhotoUnavailable(img) {
 const art = img.closest(".car-art");
 if (art) {
  art.classList.remove("is-loading", "is-loaded");
  art.classList.add("is-unavailable");
  const status = art.querySelector(".media-status");
  if (status) status.textContent = "APERÇU STUDIO";
 }
 img.classList.add("photo-fallback");
}

function applyPhoto(img, photo) {
 const finalize = () => {
  img.alt = "Photo réelle de " + img.dataset.carName;
  img.classList.add("photo-loaded");
  const art = img.closest(".car-art");
  if (art) {
   art.classList.remove("is-loading", "is-unavailable");
   art.classList.add("is-loaded");
   const credit = art.querySelector(".photo-credit");
   if (credit) {
    credit.href = photo.page;
    credit.textContent = `Photo : ${photo.artist} · ${photo.license}`;
    credit.hidden = false;
   }
  }
 };
 if (img.src === photo.url && img.complete && img.naturalWidth > 0) {
  finalize();
  return;
 }
 img.onload = finalize;
 img.onerror = () => markPhotoUnavailable(img);
 img.src = photo.url;
}

async function loadCarPhoto(img) {
 const car = cars.find(c => c.id === Number(img.dataset.carId));
 if (!car) return;
 if (photoCache.has(car.id)) {
  applyPhoto(img, photoCache.get(car.id));
  return;
 }
 const photo = await resolveCarPhoto(car);
 updateImagesForCar(car.id, photo);
}

function queueCarPhotos(root = document) {
 const imgs = [...root.querySelectorAll("img.car-photo[data-car-id]")];
 imgs.forEach(img => {
  const id = Number(img.dataset.carId);
  if (photoCache.has(id)) applyPhoto(img, photoCache.get(id));
  else if (failedPhotoIds.has(id)) markPhotoUnavailable(img);
 });
 const pendingImgs = imgs.filter(img => {
  const id = Number(img.dataset.carId);
  return !photoCache.has(id) && !failedPhotoIds.has(id);
 });
 if (!("IntersectionObserver" in window)) {
  pendingImgs.forEach(loadCarPhoto);
  return;
 }
 if (!window.carPhotoObserver) {
  window.carPhotoObserver = new IntersectionObserver(entries => entries.forEach(entry => {
   if (entry.isIntersecting) {
    window.carPhotoObserver.unobserve(entry.target);
    loadCarPhoto(entry.target);
   }
  }), { rootMargin: "220px" });
 }
 pendingImgs.forEach(img => window.carPhotoObserver.observe(img));
}

function cardHTML(car, count = 1, extraClass = "", packDuplicate = false, isHolo = false) {
 const photo = photoCache.get(car.id);
 const unavailable = !photo && failedPhotoIds.has(car.id);
 const artStateClass = photo ? "is-loaded" : unavailable ? "is-unavailable" : "is-loading";
 const src = photo ? photo.url : TRANSPARENT_PIXEL;
 const statusLabel = unavailable ? "APERÇU STUDIO" : "CHARGEMENT STUDIO…";
 const credit = photo
  ? `<a class="photo-credit" href="${photo.page}" target="_blank" rel="noopener">Photo : ${photo.artist} · ${photo.license}</a>`
  : `<a class="photo-credit" hidden target="_blank" rel="noopener"></a>`;
 const slug = car.rarity.toLowerCase().replace("é", "e");
 const isFullArt = ["Legendary", "Sacré"].includes(car.rarity);
 const meta = rarityMeta[car.rarity] || { rank: "I", pips: 1 };
 const num = String(car.id).padStart(3, "0");
 const pips = "◆".repeat(meta.pips);
 const isPackDuplicate = extraClass.includes("revealed-car") && packDuplicate;
 const weightText = Number.isFinite(car.weight) ? car.weight.toLocaleString("fr-FR") : "—";
 return `<article class="car-card rarity-${slug} ${isFullArt ? "full-art" : ""} ${isHolo ? "holo-card" : ""} ${extraClass}" data-holo="${isHolo?"true":"false"}" style="--rarity:${rarityColors[car.rarity]}" data-rarity="${car.rarity}" data-car-id="${car.id}">
  ${isPackDuplicate ? `<div class="already-owned-tag" aria-label="Déjà possédée">↻ DÉJÀ POSSÉDÉE</div>` : ""}
  <div class="card-foil" aria-hidden="true"></div>
  <div class="card-frame" aria-hidden="true"></div>
  <header class="card-top">
   <span class="card-number">#${num}</span>
   <span class="rarity-pill" title="${car.rarity}">
    <span class="rarity-pips" aria-hidden="true">${pips}</span>
    <span>${car.rarity}</span>
   </span>
   ${isHolo ? `<span class="holo-edition">✦ HOLO</span>` : ""}
  </header>
  <div class="car-art ${artStateClass}">
   <div class="car-media-fallback" aria-hidden="true">
    <span class="fallback-make">${car.make}</span>
    <b class="fallback-model">${car.model}</b>
    <small class="media-status">${statusLabel}</small>
   </div>
   <img class="car-photo ${photo ? "photo-loaded" : ""}" data-car-id="${car.id}" data-car-name="${car.make} ${car.model}" loading="lazy" decoding="async" src="${src}" alt="Photo de ${car.make} ${car.model}">
   <div class="art-vignette" aria-hidden="true"></div>
   ${credit}
  </div>
  <div class="car-body">
   <div class="car-heading">
    <div class="card-kicker"><span class="car-make">${car.make}</span><span class="car-year">${car.year}</span></div>
    <h3 class="car-model">${car.model}</h3>
    <p class="scarcity-note">${car.scarcity}</p>
   </div>
   <div class="car-stats" aria-label="Caractéristiques techniques">
    <div class="stat-cell"><small>PUISSANCE</small><b>${car.hp} <em>CH</em></b></div>
    <div class="stat-cell"><small>V. MAX</small><b>${car.top} <em>KM/H</em></b></div>
    <div class="stat-cell"><small>0–100</small><b>${car.zero} <em>S</em></b></div>
    <div class="stat-cell"><small>POIDS</small><b>${weightText} <em>KG</em></b></div>
   </div>
   <footer class="card-footer">
    <span class="card-serial">CDX-${num} · ${meta.rank}</span>
    ${count > 1 ? `<span class="count-pill">×${count}</span>` : `<span class="card-edition">SÉRIE 01</span>`}
   </footer>
  </div>
 </article>`;
}
function renderCollection(){
 const q=document.getElementById("searchCards").value.toLowerCase();
 const sortBy=document.getElementById("collectionSort")?.value||"number";
 const direction=document.getElementById("collectionOrder")?.value||"asc";
 const rarityOrder={Common:0,Uncommon:1,Rare:2,Epic:3,Legendary:4,Sacré:5};
 const found=cars.filter(c=>(state.owned[c.id]||0)>0&&(activeFilter==="all"||(activeFilter==="holo"?(state.holoOwned?.[c.id]||0)>0:c.rarity===activeFilter))&&`${c.make} ${c.model}`.toLowerCase().includes(q));
 found.sort((a,b)=>{
  let av,bv;
  switch(sortBy){
   case "make": av=a.make.toLocaleLowerCase("fr");bv=b.make.toLocaleLowerCase("fr");break;
   case "rarity": av=rarityOrder[a.rarity]??0;bv=rarityOrder[b.rarity]??0;break;
   case "date": av=state.obtainedAt[a.id]?Date.parse(state.obtainedAt[a.id])||0:0;bv=state.obtainedAt[b.id]?Date.parse(state.obtainedAt[b.id])||0:0;break;
   case "zero": av=a.zero;bv=b.zero;break;
   case "hp": av=a.hp;bv=b.hp;break;
   case "top": av=a.top;bv=b.top;break;
   case "weight": av=a.weight;bv=b.weight;break;
   default: av=a.id;bv=b.id;
  }
  const cmp=typeof av==="string"?av.localeCompare(bv,"fr"):av-bv;
  return direction==="desc"?-cmp:cmp;
 });
 document.getElementById("collectionGrid").innerHTML=found.map(c=>{
  const total=state.owned[c.id]||0, holo=Math.min(total,state.holoOwned?.[c.id]||0), normal=total-holo;
  if(activeFilter==="holo")return holo>0?cardHTML(c,holo,"",false,true):"";
  return (normal>0?cardHTML(c,normal):"")+(holo>0?cardHTML(c,holo,"",false,true):"");
 }).join("");
 const empty=document.getElementById("emptyCollection");
 empty.style.display=found.length===0?"block":"none";
 if(found.length===0&&ownedCount()>0){empty.querySelector("h3").textContent=activeFilter==="holo"?"Aucune carte holo pour le moment":"Aucun résultat";empty.querySelector("p").textContent=activeFilter==="holo"?"Les finitions holographiques peuvent apparaître sur les cartes Epic, Legendary et Sacré.":"Essaie une autre recherche ou un autre filtre.";}else if(ownedCount()===0){empty.querySelector("h3").textContent="Ton album est encore vide";empty.querySelector("p").textContent="Ouvre un booster pour obtenir tes premières voitures.";}
 queueCarPhotos(document.getElementById("collectionGrid"));
}
function renderAll(){renderStats();renderCollection()}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.page===id));const titles={home:"Tableau de bord",boosters:"Boosters",collection:"Collection",quests:"Quêtes",exchange:"Échanges",leaderboard:"Classement"};document.getElementById("pageTitle").textContent=titles[id]||"CarDexTCG";if(id==="collection")renderCollection();if(id==="boosters")updateFreePackClock(false);if(id==="quests")renderQuests();if(id==="leaderboard")refreshLeaderboard()}
function weightedRarity(weights){const n=Math.random()*100;let sum=0;for(const [r,w] of Object.entries(weights)){sum+=w;if(n<sum)return r}return "Common"}
function pickCar(rarity){const pool=cars.filter(c=>c.rarity===rarity);return pool[Math.floor(Math.random()*pool.length)]}
const regularWeights={Common:75,Uncommon:20,Rare:4,Epic:.8,Legendary:.18,Sacré:.02};
const finalWeights={Rare:92,Epic:7,Legendary:.9,Sacré:.1};
const performanceWeights={Common:58,Uncommon:28,Rare:10,Epic:3.2,Legendary:.75,Sacré:.05};
const performanceFinal={Rare:83,Epic:14,Legendary:2.7,Sacré:.3};
function rollPack(type,admin=false,sacred=false){
 const normal=type==="performance"?performanceWeights:regularWeights;const final=type==="performance"?performanceFinal:finalWeights;
 const result=[];for(let i=0;i<4;i++)result.push(pickCar(weightedRarity(normal)));
 result.push(pickCar(weightedRarity(final)));
 if(sacred){result[4]=pickCar("Sacré");}
 else if(admin&&!result.some(c=>["Legendary","Sacré"].includes(c.rarity))){result[3]=pickCar("Legendary");}
 // The highest rarity is always revealed last.
 result.sort((a,b)=>rarities.indexOf(a.rarity)-rarities.indexOf(b.rarity)||a.id-b.id);
 return result;
}

/* ==========================================================================
   ARÈNE D'OUVERTURE DE BOOSTER & ANIMATIONS LEGENDARY / SACRÉ
   ========================================================================== */
function clearRevealTimers() {
 revealTimers.forEach(id => clearTimeout(id));
 revealTimers = [];
 isRevealingAnimation = false;
}

function renderPackProgress(activeIdx = -1) {
 const el = document.getElementById("packProgress");
 if (!el) return;
 el.innerHTML = pending.map((car, i) => {
  const revealed = i < revealIndex;
  const isCurrent = i === activeIdx;
  const slug = car.rarity.toLowerCase().replace("é", "e");
  const color = rarityColors[car.rarity] || "#8fd3ff";
  return `<div class="progress-slot ${revealed ? `revealed rarity-${slug}` : ""} ${isCurrent ? "is-current" : ""}" style="--slot-color:${color}">
   <span>${revealed ? "◆" : i + 1}</span>
  </div>`;
 }).join("");
}

function updatePackNav() {
 const prevBtn = document.getElementById("prevCardBtn");
 const nextBtn = document.getElementById("nextCardBtn");
 const collectBtn = document.getElementById("collectBtn");
 if (prevBtn) {
  prevBtn.disabled = packSealed || isRevealingAnimation || viewIndex <= 0;
 }
 if (nextBtn) {
  const hasNext = packSealed || viewIndex < revealIndex - 1 || revealIndex < pending.length;
  nextBtn.disabled = isRevealingAnimation || !hasNext;
 }
 if (collectBtn && !isRevealingAnimation) {
  if (packSealed) collectBtn.textContent = "Déchirer le booster";
  else if (revealIndex < pending.length) collectBtn.textContent = `Carte suivante (${revealIndex + 1} / 5) →`;
  else collectBtn.textContent = "Récupérer mes 5 cartes";
  collectBtn.disabled = false;
 }
}

function showRevealedCardAt(idx) {
 if (isRevealingAnimation || packSealed || idx < 0 || idx >= revealIndex) return;
 const car = pending[idx];
 const stage = document.getElementById("stackStage");
 if (!stage || !car) return;
 viewIndex = idx;
 currentRevealedCar = car;
 const isLast = idx === pending.length - 1;
 const isDivine = car.rarity === "Sacré";
 const isLegendary = car.rarity === "Legendary";

 const modal = document.getElementById("packModal");
 modal.classList.remove("legendary-charging", "legendary-awakening", "divine-charging", "divine-awakening");
 if (isDivine) modal.classList.add("divine-mode", "divine-awakening");
 else if (isLegendary) modal.classList.add("legendary-awakening");

 stage.innerHTML = `<div class="flip-card flipped ${isLast ? "final-reveal" : ""} ${isLegendary ? "legendary-card-reveal" : ""} ${isDivine ? "divine-card-reveal" : ""}" id="flipCard">
  <div class="flip-inner">
   <div class="flip-front">
    <div class="card-back-pattern"><b>CARDEX</b><span>TCG</span><small>COLLECT • OPEN • DUEL</small></div>
   </div>
   <div class="flip-back">${cardHTML(car, 1, "revealed-car", packDuplicateFlags[idx], packHoloFlags[idx])}</div>
  </div>
 </div>`;
 queueCarPhotos(stage);

 document.getElementById("modalTitle").textContent = isDivine
  ? "✦ CARTE SACRÉ DÉBLOQUÉE ✦"
  : isLegendary
   ? "✧ RÉVÉLATION LÉGENDAIRE ✧"
   : isLast
    ? "Carte finale du booster"
    : `Carte ${idx + 1} sur 5`;
 document.getElementById("modalSubtitle").textContent = `${car.make} ${car.model} · ${car.rarity}`;
 document.getElementById("revealHint").hidden = false;
 renderPackProgress(viewIndex);
 updatePackNav();
 SoundEngine.playClick();
}


let isPreparingPack = false;
function waitForPackImage(url) {
 return new Promise(resolve => {
  if (!url) return resolve();
  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "high";
  image.onload = async () => { try { if (image.decode) await image.decode(); } catch {} resolve(); };
  image.onerror = resolve;
  image.src = url;
  if (image.complete) resolve();
 });
}
function preloadPackCar(car) {
 return resolveCarPhoto(car).then(photo => {
  if (photo) { updateImagesForCar(car.id, photo); return waitForPackImage(photo.url); }
  return undefined;
 }).catch(() => undefined);
}
function showPackPreloader(modal) {
 modal.classList.remove("divine-mode", "divine-charging", "divine-awakening", "legendary-charging", "legendary-awakening");
 modal.classList.add("is-preparing");
 document.getElementById("packEyebrow").textContent = "PRÉPARATION DU BOOSTER";
 document.getElementById("modalTitle").textContent = "Préparation de tes cartes";
 document.getElementById("modalSubtitle").textContent = "On précharge les images pour rendre la révélation plus fluide.";
 document.getElementById("xpEarned").textContent = "CARDEX TCG · CHARGEMENT";
 document.getElementById("revealHint").hidden = true;
 document.getElementById("revealGrid").innerHTML = `
  <div class="pack-preload-screen" role="status" aria-live="polite">
   <div class="pack-preload-stack"><span></span><span></span><span></span><b>CD</b></div>
   <strong>PRÉPARATION DE TON BOOSTER</strong>
   <p>Chargement des visuels des 5 cartes…</p>
   <div class="pack-preload-track"><i></i></div>
   <small>Encore un instant</small>
  </div>`;
 document.getElementById("collectBtn").disabled = true;
 document.getElementById("collectBtn").textContent = "Préparation…";
 document.getElementById("prevCardBtn").disabled = true;
 document.getElementById("nextCardBtn").disabled = true;
 modal.classList.remove("hidden");
}

async function beginPack(type, admin = false, sacred = false) {
 if (isPreparingPack) return;
 const isFree=type==="free";
 const cost = isFree ? 0 : type === "performance" ? 500 : 250;
 if(isFree&&!admin&&!consumeFreePack()){SoundEngine.playError();toast("Aucun booster gratuit disponible.");return;}
 if (!admin && !isFree && state.credits < cost) { SoundEngine.playError(); toast("Pas assez de crédits !"); return; }
 isPreparingPack = true;
 clearRevealTimers(); SoundEngine.stopTheme();
 if (!admin&&!isFree) state.credits -= cost;
 state.packs++;
 pending = rollPack(type==="free"?"starter":type, admin, sacred);
 packDuplicateFlags=[];packHoloFlags=[];
 const discoveredNow=[]; const obtainedStamp=new Date().toISOString(); const seenInThisPack=new Set();
 pending.forEach(c => {
  const holoEligible=["Epic","Legendary","Sacré"].includes(c.rarity);
  const isHolo=holoEligible&&!admin&&Math.random()<0.08;
  packHoloFlags.push(isHolo);
  if(isHolo){state.holoOwned[c.id]=(state.holoOwned[c.id]||0)+1;}
  packDuplicateFlags.push((state.owned[c.id]||0)>0 || seenInThisPack.has(c.id)); seenInThisPack.add(c.id);
  if(!(state.owned[c.id]||0)) discoveredNow.push(c);
  state.owned[c.id]=(state.owned[c.id]||0)+1;
  if(!state.obtainedAt[c.id]) state.obtainedAt[c.id]=obtainedStamp;
 });
 if(!admin) recordQuestActivity(pending,discoveredNow);
 state.xp += admin ? 0 : 30;
 if(state.xp>=100){const gained=Math.floor(state.xp/100);state.level+=gained;state.xp%=100;state.credits+=gained*100;SoundEngine.playLevelUp();toast("Niveau supérieur ! Récompense : +"+(gained*100)+" CR");}
 specialPack=admin; currentPackType=type; currentPackAdmin=admin; currentPackSacred=sacred;
 packSealed=true; revealIndex=0; viewIndex=-1; currentRevealedCar=null;
 save(); renderAll();
 const modal=document.getElementById("packModal");
 showPackPreloader(modal); SoundEngine.playClick();
 const startedAt=Date.now();
 const preloadWork=Promise.allSettled(pending.map(preloadPackCar));
 await Promise.race([preloadWork,new Promise(resolve=>setTimeout(resolve,1700))]);
 const elapsed=Date.now()-startedAt;
 if(elapsed<1350) await new Promise(resolve=>setTimeout(resolve,1350-elapsed));
 modal.classList.remove("is-preparing");
 document.getElementById("collectBtn").disabled=false;
 document.getElementById("collectBtn").textContent="Déchirer le booster";
 document.getElementById("prevCardBtn").disabled=true;
 document.getElementById("nextCardBtn").disabled=false;
 modal.classList.remove("divine-mode","divine-charging","divine-awakening","legendary-charging","legendary-awakening");
 modal.classList.toggle("divine-mode",sacred);
 document.getElementById("packEyebrow").textContent=sacred?"RELIQUE MYTHIQUE":admin?"ACCÈS ADMINISTRATEUR":type==="performance"?"BOOSTER PERFORMANCE":isFree?"BOOSTER GRATUIT":"BOOSTER STARTER";
 document.getElementById("modalTitle").textContent=sacred?"LE SCEAU DIVIN EST PRÊT":admin?"Booster spécial débloqué":type==="performance"?"Performance Pack":isFree?"Booster gratuit":"Starter Pack";
 document.getElementById("modalSubtitle").textContent="Un vrai paquet scellé CarDex. Clique sur le haut du paquet pour le déchirer.";
 document.getElementById("xpEarned").textContent=sacred?"BOOSTER DIVIN · SACRÉ GARANTI":admin?"BOOSTER SPÉCIAL · LEGENDARY GARANTI":"+30 XP";
 document.getElementById("revealHint").hidden=true;
 const packVariant=sacred?"pack-divine":admin?"pack-legendary":type==="performance"?"pack-performance":"pack-starter";
 const packTag=sacred?"DIVIN":admin?"SPÉCIAL":type==="performance"?"PERFORMANCE":isFree?"GRATUIT":"STARTER";
 const packAccent=sacred?"SÉRIE RELIQUE":admin?"ÉDITION SPÉCIALE":type==="performance"?"SÉRIE PERFORMANCE":isFree?"CADEAU COLLECTIONNEUR":"SÉRIE CLASSIQUE";
 document.getElementById("revealGrid").innerHTML=`
  <div class="sealed-pack ${packVariant}" id="sealedPack" role="button" tabindex="0" aria-label="Ouvrir le paquet ${packTag}">
   <div class="pack-wrapper">
    <div class="pack-foil-shine"></div><div class="pack-crimp pack-crimp-top"></div>
    <div class="pack-brand-row"><span class="pack-emblem">CD</span><span class="pack-brand-name">CARDEX<small>TRADING CARD GAME</small></span><span class="pack-card-count">05<br><small>CARTES</small></span></div>
    <div class="pack-series">${packAccent}</div>
    <div class="pack-hero-art" aria-hidden="true"><div class="pack-art-orbit"></div>
     <svg viewBox="0 0 320 150" role="presentation" focusable="false">
      <defs><linearGradient id="packCarPaint" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="var(--pack-edge)"/><stop offset="1" stop-color="var(--pack-main)"/></linearGradient></defs>
      <path d="M37 99 L53 83 L91 72 L119 39 Q127 29 144 28 L206 32 Q220 34 232 49 L256 76 L281 85 L292 101 L287 116 L24 116 L25 103Z" fill="url(#packCarPaint)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>
      <path d="M126 43 Q132 35 145 35 L199 39 Q210 40 220 54 L234 72 L104 72Z" fill="#07111b" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
      <path d="M32 98 L287 98" stroke="#fff" stroke-opacity=".8" stroke-width="3"/><path d="M42 91 L75 85 M249 84 L278 92" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="82" cy="113" r="20" fill="#080d13" stroke="#e9edf1" stroke-width="5"/><circle cx="82" cy="113" r="8" fill="var(--pack-edge)"/><circle cx="240" cy="113" r="20" fill="#080d13" stroke="#e9edf1" stroke-width="5"/><circle cx="240" cy="113" r="8" fill="var(--pack-edge)"/>
     </svg><span class="pack-art-label">${type==="performance"?"TRACK / SPORT / GT":sacred?"ONE OF A KIND":"COLLECT YOUR DREAM CAR"}</span>
    </div>
    <div class="pack-title-line"><strong>${packTag}<span> PACK</span></strong><b>CARDEX TCG</b></div>
    <div class="pack-bottom-line"><span>5 CARTES À COLLECTIONNER</span><span>ÉDITION 01</span></div>
    <div class="pack-crimp pack-crimp-bottom"></div><div class="pack-tear-flap"><span>✦ DÉCHIRER ICI ✦</span></div>
   </div><span class="sealed-pack-tap">CLIQUER POUR OUVRIR</span>
  </div>`;
 renderPackProgress(-1); updatePackNav();
 const sealedEl=document.getElementById("sealedPack");
 sealedEl.addEventListener("click",openSealedPack);
 sealedEl.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSealedPack();}});
 isPreparingPack=false;
}

function openSealedPack() {
 if (!packSealed || isRevealingAnimation) return;
 packSealed = false;
 isRevealingAnimation = true;
 const sealedEl = document.getElementById("sealedPack");
 const btn = document.getElementById("collectBtn");
 btn.disabled = true;
 btn.textContent = "Ouverture…";
 updatePackNav();
 SoundEngine.playPackTear();
 if (sealedEl) sealedEl.classList.add("is-tearing");

 revealTimers.push(setTimeout(() => {
  document.getElementById("revealGrid").innerHTML = `<div class="stack-stage" id="stackStage"></div>`;
  isRevealingAnimation = false;
  revealNext();
 }, 470));
}

function revealNext() {
 if (packSealed) { openSealedPack(); return; }
 if (isRevealingAnimation) return;
 if (viewIndex >= 0 && viewIndex < revealIndex - 1) {
  showRevealedCardAt(viewIndex + 1);
  return;
 }
 if (revealIndex >= pending.length) return;
 clearRevealTimers();

 const car = pending[revealIndex];
 const stage = document.getElementById("stackStage");
 if (!stage) return;

 const modal = document.getElementById("packModal");
 const btn = document.getElementById("collectBtn");
 const hint = document.getElementById("revealHint");
 const isLast = revealIndex === pending.length - 1;
 const isDivine = car.rarity === "Sacré";
 const isLegendary = car.rarity === "Legendary";

 currentRevealedCar = null;
 hint.hidden = true;
 modal.classList.remove("legendary-charging", "legendary-awakening", "divine-charging", "divine-awakening");
 renderPackProgress(revealIndex);

 stage.innerHTML = `<div class="flip-card ${isLast ? "final-reveal" : ""}" id="flipCard">
  <div class="flip-inner">
   <div class="flip-front">
    <div class="card-back-pattern"><b>CARDEX</b><span>TCG</span><small>COLLECT • OPEN • DUEL</small></div>
   </div>
   <div class="flip-back">${cardHTML(car, 1, "revealed-car", packDuplicateFlags[revealIndex], packHoloFlags[revealIndex])}</div>
  </div>
 </div>`;
 queueCarPhotos(stage);

 const flipCard = document.getElementById("flipCard");

 const finalizeFlip = () => {
  viewIndex = revealIndex;
  revealIndex++;
  currentRevealedCar = car;
  isRevealingAnimation = false;
  renderPackProgress(viewIndex);
  hint.hidden = false;
  updatePackNav();
  if (isDivine) toast("✦ CARTE SACRÉ : " + car.make + " " + car.model);
  else if (isLegendary) toast("✧ LÉGENDAIRE : " + car.make + " " + car.model);
  else if (isLast) toast(car.rarity + " : " + car.make + " " + car.model);
 };

 if (isDivine) {
  isRevealingAnimation = true;
  btn.disabled = true;
  btn.textContent = "Le sceau cède…";
  updatePackNav();
  modal.classList.add("divine-mode", "divine-charging");
  flipCard.classList.add("charge-divine");
  document.getElementById("modalTitle").textContent = "UNE PRÉSENCE MYTHIQUE S'ÉVEILLE…";
  document.getElementById("modalSubtitle").textContent = "Énergie violette détectée. Prépare-toi au retournement.";
  SoundEngine.playSacredBossTheme();

  revealTimers.push(setTimeout(() => {
   modal.classList.remove("divine-charging");
   modal.classList.add("divine-awakening");
   flipCard.classList.remove("charge-divine");
   flipCard.classList.add("divine-card-reveal", "flipped");
   document.getElementById("modalTitle").textContent = "✦ CARTE SACRÉ DÉBLOQUÉE ✦";
   document.getElementById("modalSubtitle").textContent = `${car.make} ${car.model} · Relique d'exception`;
   revealTimers.push(setTimeout(finalizeFlip, 650));
  }, 1800));
 } else if (isLegendary) {
  isRevealingAnimation = true;
  btn.disabled = true;
  btn.textContent = "Éveil doré…";
  updatePackNav();
  modal.classList.add("legendary-charging");
  flipCard.classList.add("charge-legendary");
  document.getElementById("modalTitle").textContent = "TENSION LÉGENDAIRE…";
  document.getElementById("modalSubtitle").textContent = "Une aura dorée traverse le paquet.";
  SoundEngine.playLegendarySequence();

  revealTimers.push(setTimeout(() => {
   modal.classList.remove("legendary-charging");
   modal.classList.add("legendary-awakening");
   flipCard.classList.remove("charge-legendary");
   flipCard.classList.add("legendary-card-reveal", "flipped");
   document.getElementById("modalTitle").textContent = "✧ RÉVÉLATION LÉGENDAIRE ✧";
   document.getElementById("modalSubtitle").textContent = `${car.make} ${car.model}`;
   revealTimers.push(setTimeout(finalizeFlip, 420));
  }, 850));
 } else {
  document.getElementById("modalTitle").textContent = isLast ? "Carte finale du booster" : `Carte ${revealIndex + 1} sur 5`;
  document.getElementById("modalSubtitle").textContent = `${car.make} ${car.model} · ${car.rarity}`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
   flipCard.classList.add("flipped");
   SoundEngine.playCardFlip(car.rarity);
   finalizeFlip();
  }));
 }
}

function closePackModal() {
 if (isPreparingPack) return;
 clearRevealTimers();
 SoundEngine.stopTheme();
 const modal = document.getElementById("packModal");
 modal.classList.add("hidden");
 modal.classList.remove("divine-mode", "divine-charging", "divine-awakening", "legendary-charging", "legendary-awakening");
}

function finishReveal() {
 if (isRevealingAnimation) return;
 closePackModal();
 SoundEngine.playCollect();
 showPage("collection");
 toast("5 cartes ajoutées à ta collection !");
}

/* ==========================================================================
   INSPECTEUR ZOOMÉ + EFFET 3D INTERACTIF AU SURVOL (UNIQUEMENT EN ZOOM)
   ========================================================================== */
function openCardZoom(car, isHolo=false) {
 if (!car) return;
 SoundEngine.playZoomOpen();
 const modal = document.getElementById("cardZoomModal");
 const slot = document.getElementById("zoomCardSlot");
 const tilt = document.getElementById("zoomCardTilt");
 tilt.style.setProperty("--rx", "0deg");
 tilt.style.setProperty("--ry", "0deg");
 tilt.style.setProperty("--mx", "50%");
 tilt.style.setProperty("--my", "50%");
 tilt.classList.remove("is-tilting");

 const total = state.owned[car.id] || 1;
 const count = isHolo ? (state.holoOwned?.[car.id] || 1) : Math.max(0,total-(state.holoOwned?.[car.id]||0));
 slot.innerHTML = cardHTML(car, count || 1, "zoomed-card", false, isHolo);
 queueCarPhotos(slot);
 if (!photoCache.has(car.id) && !failedPhotoIds.has(car.id)) {
  resolveCarPhoto(car).then(photo => updateImagesForCar(car.id, photo));
 }

 document.getElementById("zoomMakeYear").textContent = `${car.make.toUpperCase()} · ${car.year} · #${String(car.id).padStart(3, "0")}`;
 document.getElementById("zoomModelTitle").textContent = car.model;
 const badge = document.getElementById("zoomRarityBadge");
 badge.textContent = car.rarity+(isHolo?" · HOLO":"");
 badge.style.setProperty("--rarity", rarityColors[car.rarity]);
 document.getElementById("zoomScarcity").textContent = car.scarcity;
 document.getElementById("zoomOwned").textContent = `Dans ta collection : ${count} exemplaire${count > 1 ? "s" : ""}${isHolo?" · finition holographique":""}`;

 const weightText = Number.isFinite(car.weight) ? car.weight.toLocaleString("fr-FR") : "—";
 document.getElementById("zoomSpecs").innerHTML = `
  <div><small>PUISSANCE</small><b>${car.hp} CH</b></div>
  <div><small>VITESSE MAX</small><b>${car.top} KM/H</b></div>
  <div><small>0 À 100 KM/H</small><b>${car.zero} S</b></div>
  <div><small>POIDS À VIDE</small><b>${weightText} KG</b></div>`;

 const photo = photoCache.get(car.id);
 const link = document.getElementById("zoomPhotoLink");
 if (photo) {
  link.href = photo.page;
  link.textContent = `Source : ${photo.artist} (${photo.license}) ↗`;
  link.hidden = false;
 } else {
  link.hidden = true;
 }

 modal.classList.remove("hidden");
}

function closeCardZoom() {
 document.getElementById("cardZoomModal").classList.add("hidden");
}

(function bindZoomTilt() {
 const tilt = document.getElementById("zoomCardTilt");
 if (!tilt) return;
 tilt.addEventListener("mousemove", e => {
  const rect = tilt.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const px = x / rect.width - 0.5;
  const py = y / rect.height - 0.5;
  tilt.style.setProperty("--rx", `${(-py * 18).toFixed(2)}deg`);
  tilt.style.setProperty("--ry", `${(px * 18).toFixed(2)}deg`);
  tilt.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(1)}%`);
  tilt.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(1)}%`);
  tilt.classList.add("is-tilting");
 });
 tilt.addEventListener("mouseleave", () => {
  tilt.style.setProperty("--rx", "0deg");
  tilt.style.setProperty("--ry", "0deg");
  tilt.classList.remove("is-tilting");
 });
})();

function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function openAdmin(){SoundEngine.playClick();document.getElementById("adminCredits").textContent=state.credits.toLocaleString("fr-FR")+" CR";document.getElementById("adminModal").classList.remove("hidden")}
function closeAdmin(){document.getElementById("adminModal").classList.add("hidden")}

document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>{SoundEngine.playClick();showPage(b.dataset.page)}));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{SoundEngine.playClick();showPage(b.dataset.go)}));
document.querySelectorAll(".open-pack").forEach(b=>b.addEventListener("click",()=>beginPack(b.dataset.pack,false)));
document.getElementById("freePackBtn")?.addEventListener("click",()=>beginPack("free",false));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{SoundEngine.playClick();document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderCollection()}));
document.getElementById("searchCards").addEventListener("input",renderCollection);
document.getElementById("collectionSort").addEventListener("change",renderCollection);
document.getElementById("collectionOrder").addEventListener("change",renderCollection);
document.getElementById("questSections").addEventListener("click",e=>{
 const btn=e.target.closest("[data-quest-kind][data-quest-id]");
 if(btn)claimQuest(btn.dataset.questKind,btn.dataset.questId);
});
document.getElementById("closeModal").addEventListener("click",()=>{SoundEngine.playClick();closePackModal()});
document.getElementById("prevCardBtn").addEventListener("click",()=>{if(!isRevealingAnimation&&!packSealed&&viewIndex>0)showRevealedCardAt(viewIndex-1)});
document.getElementById("nextCardBtn").addEventListener("click",()=>{if(isRevealingAnimation)return;if(packSealed)openSealedPack();else if(viewIndex<revealIndex-1)showRevealedCardAt(viewIndex+1);else if(revealIndex<pending.length)revealNext()});
document.getElementById("collectBtn").addEventListener("click",()=>{if(packSealed)openSealedPack();else if(revealIndex<pending.length){viewIndex=revealIndex-1;revealNext()}else finishReveal()});
document.getElementById("packModal").addEventListener("click",e=>{if(e.target.id==="packModal")closePackModal()});
document.getElementById("collectionGrid").addEventListener("click",e=>{
 if(e.target.closest("a.photo-credit"))return;
 const cardEl=e.target.closest(".car-card[data-car-id]");
 if(!cardEl)return;
 const car=cars.find(c=>c.id===Number(cardEl.dataset.carId));
 if(car)openCardZoom(car,cardEl.dataset.holo==="true");
});
document.getElementById("revealGrid").addEventListener("click",e=>{
 if(e.target.closest("a.photo-credit"))return;
 const cardEl=e.target.closest(".car-card.revealed-car[data-car-id]");
 if(!cardEl||isRevealingAnimation)return;
 const car=cars.find(c=>c.id===Number(cardEl.dataset.carId));
 if(car)openCardZoom(car,cardEl.dataset.holo==="true");
});
document.getElementById("closeZoom").addEventListener("click",()=>{SoundEngine.playClick();closeCardZoom()});
document.getElementById("cardZoomModal").addEventListener("click",e=>{if(e.target.id==="cardZoomModal")closeCardZoom()});
document.getElementById("audioToggle").addEventListener("click",()=>{
 const muted=document.getElementById("audioToggle").classList.contains("is-muted");
 SoundEngine.setEnabled(muted);
 if(muted)SoundEngine.playClick();
});
document.getElementById("volumeSlider").addEventListener("input",e=>SoundEngine.setVolume(Number(e.target.value)/100));
document.getElementById("closeAdmin").addEventListener("click",closeAdmin);
document.getElementById("addCredits").addEventListener("click",()=>{const n=Math.floor(Number(document.getElementById("creditAmount").value));if(!Number.isFinite(n)||n<1){SoundEngine.playError();toast("Entre un montant valide.");return}state.credits+=n;save();SoundEngine.playCollect();document.getElementById("adminCredits").textContent=state.credits.toLocaleString("fr-FR")+" CR";toast("+"+n.toLocaleString("fr-FR")+" crédits ajoutés.")});
document.getElementById("grantLegendary").addEventListener("click",()=>{closeAdmin();beginPack("performance",true)});
function runAdminCommand(){const raw=document.getElementById("adminCommand").value.trim().toLowerCase();const m=raw.match(/^credits\s+(\d+)$/);if(m){state.credits+=Number(m[1]);save();SoundEngine.playCollect();document.getElementById("adminCredits").textContent=state.credits.toLocaleString("fr-FR")+" CR";toast("Commande exécutée : crédits ajoutés.")}else if(raw==="legendary-pack"){closeAdmin();beginPack("performance",true)}else if(raw==="divine-pack"){closeAdmin();beginPack("performance",true,true)}else{SoundEngine.playError();toast("Commande inconnue. Consulte les commandes affichées.")}}
document.getElementById("runCommand").addEventListener("click",runAdminCommand);document.getElementById("adminCommand").addEventListener("keydown",e=>{if(e.key==="Enter")runAdminCommand()});
document.addEventListener("keydown",e=>{
 if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==="a"){e.preventDefault();openAdmin()}
 if(e.key==="Escape"){closeCardZoom();closeAdmin();closePackModal()}
 const packOpen=!document.getElementById("packModal").classList.contains("hidden");
 const zoomClosed=document.getElementById("cardZoomModal").classList.contains("hidden");
 if(packOpen&&zoomClosed&&!isRevealingAnimation){
  if(e.key==="ArrowLeft"&&!packSealed&&viewIndex>0){e.preventDefault();showRevealedCardAt(viewIndex-1)}
  else if(e.key==="ArrowRight"){e.preventDefault();if(packSealed)openSealedPack();else if(viewIndex<revealIndex-1)showRevealedCardAt(viewIndex+1);else if(revealIndex<pending.length)revealNext()}
 }
});
SoundEngine.syncControls();
ensureQuestPeriods();
renderAll();
renderQuests();
initSupabaseAccount().catch(err=>{console.error(err);setConnectionStatus(false)});
setInterval(()=>updateFreePackClock(true),1000);
let questPeriodSnapshot=["daily","weekly","monthly"].map(k=>state.questData[k].key).join("|");
setInterval(()=>{
 updateFreePackClock(true);
 ensureQuestPeriods();
 const nextSnapshot=["daily","weekly","monthly"].map(k=>state.questData[k].key).join("|");
 if(nextSnapshot!==questPeriodSnapshot){questPeriodSnapshot=nextSnapshot;save();renderQuests();}
},60000);
