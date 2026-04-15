// Seed data for the DBMS project. All INR prices.
// Categories: 1 Mobiles, 2 Fashion, 3 Everyday, 4 Fresh, 5 Electronics, 6 Beauty, 7 Furniture, 8 Appliances

export const customers = [
  [1, "Aarav Sharma",   "aarav.sharma@example.in",   "+91 98200 11122", "12, MG Road, Bengaluru, KA 560001"],
  [2, "Diya Patel",     "diya.patel@example.in",     "+91 98765 43210", "44, Satellite, Ahmedabad, GJ 380015"],
  [3, "Rohan Verma",    "rohan.verma@example.in",    "+91 99880 22233", "8, Park Street, Kolkata, WB 700016"],
  [4, "Ishita Reddy",   "ishita.reddy@example.in",   "+91 91234 56789", "21, Banjara Hills, Hyderabad, TS 500034"],
  [5, "Karan Mehta",    "karan.mehta@example.in",    "+91 90909 80808", "5, Marine Drive, Mumbai, MH 400020"],
];

export const categories = [
  [1, "Mobiles"],
  [2, "Fashion"],
  [3, "Everyday Needs"],
  [4, "Fresh"],
  [5, "Electronics"],
  [6, "Beauty"],
  [7, "Furniture"],
  [8, "Appliances"],
];

export const sellers = [
  [1,  "TechBazaar India",      4.7],
  [2,  "MobileHub",             4.3],
  [3,  "GadgetGalaxy",          4.5],
  [4,  "FashionPoint",          4.2],
  [5,  "StyleStreet",           4.6],
  [6,  "DailyNeeds Mart",       4.4],
  [7,  "FreshFarm Direct",      4.8],
  [8,  "GreenBasket",           4.5],
  [9,  "ElectroWorld",          4.3],
  [10, "GlamCart",              4.6],
  [11, "BeautyBay India",       4.1],
  [12, "HomeStyle Living",      4.4],
  [13, "FurniCraft",            4.0],
  [14, "ApplianceKart",         4.7],
  [15, "PowerToolsHub",         4.2],
];

// products: [id, name, brand, category_id, seller_id, price, dimensions, description]
export const products = [
  // ---------- Mobiles (1-20) ----------
  [1,  "iPhone 17",                "Apple",     1, 1, 79900, "147x71x7.8 mm", "6.1 inch OLED, A19 chip, 48MP camera"],
  [2,  "iPhone 17 Pro",            "Apple",     1, 1, 119900,"149x71x8.2 mm", "6.1 inch ProMotion, Titanium frame"],
  [3,  "Samsung Galaxy S26",       "Samsung",   1, 2, 74999, "147x70x7.6 mm", "Snapdragon 8 Gen 5, 50MP triple cam"],
  [4,  "Samsung Galaxy S26 Ultra", "Samsung",   1, 2, 129999,"162x79x8.6 mm", "200MP camera with S Pen"],
  [5,  "Redmi Note 15",            "Redmi",     1, 3, 18999, "162x76x8.0 mm", "120Hz AMOLED, 108MP camera"],
  [6,  "Redmi Note 15 Pro",        "Redmi",     1, 3, 24999, "162x76x8.1 mm", "Dimensity 7300, 6000mAh battery"],
  [7,  "OnePlus 12",               "OnePlus",   1, 1, 64999, "164x76x9.2 mm", "Snapdragon 8 Gen 3, Hasselblad cam"],
  [8,  "OnePlus Nord 4",           "OnePlus",   1, 2, 29999, "162x75x8.0 mm", "Metal body, 100W SuperVOOC"],
  [9,  "Realme GT 6",              "Realme",    1, 3, 39999, "162x75x8.7 mm", "Snapdragon 8s Gen 3, 50MP OIS"],
  [10, "Vivo V30",                 "Vivo",      1, 2, 32999, "164x75x7.5 mm", "AURA Light Portrait camera"],
  [11, "Vivo X100",                "Vivo",      1, 1, 64999, "164x75x8.5 mm", "ZEISS optics, Dimensity 9300"],
  [12, "Oppo Reno 12",             "Oppo",      1, 3, 32999, "162x74x7.7 mm", "AI editing tools, 6.7 inch AMOLED"],
  [13, "Motorola Edge 50",         "Motorola",  1, 2, 27999, "161x73x7.9 mm", "Vegan leather, pOLED display"],
  [14, "Google Pixel 9",           "Google",    1, 1, 79999, "152x72x8.5 mm", "Tensor G4, Magic Editor"],
  [15, "Google Pixel 9 Pro",       "Google",    1, 1, 109999,"152x72x8.5 mm", "Triple cam with 5x telephoto"],
  [16, "Nothing Phone 2a",         "Nothing",   1, 3, 23999, "162x76x8.5 mm", "Glyph interface, MTK 7200 Pro"],
  [17, "iQOO Neo 9",               "iQOO",      1, 2, 31999, "163x76x8.4 mm", "Snapdragon 8 Gen 2, 144Hz AMOLED"],
  [18, "Poco X6",                  "Poco",      1, 3, 19999, "161x75x7.9 mm", "Snapdragon 7s Gen 2, 64MP cam"],
  [19, "Samsung Galaxy M35",       "Samsung",   1, 2, 17999, "162x77x9.1 mm", "6000mAh, Super AMOLED"],
  [20, "Honor 200",                "Honor",     1, 1, 34999, "162x75x7.7 mm", "Studio Harcourt portraits, OIS"],

  // ---------- Fashion (21-40) ----------
  [21, "Nike Air Force 1",         "Nike",      2, 4, 7995,  "Sizes 6-12 UK", "Iconic white leather sneaker"],
  [22, "Adidas Ultraboost 22",     "Adidas",    2, 4, 16999, "Sizes 6-12 UK", "Boost cushioning running shoe"],
  [23, "Puma Smash V2",            "Puma",      2, 5, 3499,  "Sizes 6-11 UK", "Classic court sneaker"],
  [24, "Levi's 511 Slim Jeans",    "Levi's",    2, 5, 2999,  "Waist 28-38",   "Slim fit stretch denim"],
  [25, "Allen Solly Formal Shirt", "Allen Solly",2,4, 1499,  "S, M, L, XL",   "100% cotton easy-iron shirt"],
  [26, "Peter England Slim Shirt", "Peter England",2,5,1299, "S, M, L, XL",   "Office wear slim fit"],
  [27, "Van Heusen Trouser",       "Van Heusen",2, 5, 1799,  "Waist 30-40",   "Wrinkle free formal trouser"],
  [28, "Zara Floral Dress",        "Zara",      2, 4, 3990,  "XS, S, M, L",   "Summer midi dress"],
  [29, "H&M Cotton T-Shirt",       "H&M",       2, 5, 799,   "S, M, L, XL",   "Crew neck regular fit tee"],
  [30, "Tanishq Gold Ring 22K",    "Tanishq",   2, 4, 28999, "Sizes 8-22",    "Hallmarked 22K gold ring"],
  [31, "CaratLane Necklace",       "CaratLane", 2, 5, 14999, "16 inch",       "Diamond pendant necklace"],
  [32, "Titan Edge Watch",         "Titan",     2, 4, 8995,  "40mm dial",     "Slimmest analog watch"],
  [33, "Fastrack Sunglasses",      "Fastrack",  2, 5, 1295,  "One size",      "UV protected aviator"],
  [34, "Ray-Ban Aviator Classic",  "Ray-Ban",   2, 4, 9990,  "58mm",          "Genuine green G15 lens"],
  [35, "Wildcraft Backpack 35L",   "Wildcraft", 2, 5, 1799,  "35L capacity",  "Padded laptop sleeve"],
  [36, "Skybags Trolley 65cm",     "Skybags",   2, 4, 4499,  "65cm large",    "8 wheels, hardshell"],
  [37, "Woodland Leather Boots",   "Woodland",  2, 5, 4995,  "Sizes 6-11 UK", "Rugged leather boots"],
  [38, "Bata Slip-on Loafers",     "Bata",      2, 5, 1499,  "Sizes 6-11 UK", "Comfortable office wear"],
  [39, "Biba Cotton Kurti",        "Biba",      2, 4, 1499,  "S, M, L, XL",   "Hand block printed kurti"],
  [40, "Fabindia Saree",           "Fabindia",  2, 5, 3999,  "5.5 m",         "Handloom cotton saree"],

  // ---------- Everyday Needs (41-60) ----------
  [41, "Colgate Strong Teeth 200g","Colgate",   3, 6, 145,  "200g",  "Daily fluoride toothpaste"],
  [42, "Sensodyne Fresh Mint 150g","Sensodyne", 3, 6, 199,  "150g",  "For sensitive teeth"],
  [43, "Dettol Original Soap 125g","Dettol",    3, 6, 49,   "125g",  "Antibacterial bath soap"],
  [44, "Lux Soft Touch 150g",      "Lux",       3, 6, 65,   "150g",  "Floral perfume soap"],
  [45, "Surf Excel Matic 1kg",     "Surf Excel",3, 6, 320,  "1kg",   "Front load detergent powder"],
  [46, "Ariel Matic Liquid 1L",    "Ariel",     3, 6, 449,  "1L",    "Tough on stains liquid"],
  [47, "Vim Dishwash Gel 750ml",   "Vim",       3, 6, 199,  "750ml", "Lemon dishwash gel"],
  [48, "Harpic Power Plus 1L",     "Harpic",    3, 6, 199,  "1L",    "Toilet bowl cleaner"],
  [49, "Lizol Floor Cleaner 975ml","Lizol",     3, 6, 215,  "975ml", "Disinfectant floor cleaner"],
  [50, "Tata Salt 1kg",            "Tata",      3, 6, 28,   "1kg",   "Iodized table salt"],
  [51, "Tata Sampann Atta 5kg",    "Tata Sampann",3,6,275,  "5kg",   "100% MP wheat atta"],
  [52, "Aashirvaad Atta 10kg",     "Aashirvaad",3, 6, 525,  "10kg",  "Multigrain whole wheat"],
  [53, "Fortune Sunflower Oil 1L", "Fortune",   3, 6, 165,  "1L",    "Refined sunflower oil"],
  [54, "Saffola Gold Oil 1L",      "Saffola",   3, 6, 199,  "1L",    "Heart healthy blended oil"],
  [55, "Maggi 2-Min Noodles 12pk", "Maggi",     3, 6, 168,  "12x70g","Masala flavor pack"],
  [56, "Kissan Mixed Fruit Jam",   "Kissan",    3, 6, 175,  "500g",  "Real fruit jam"],
  [57, "Amul Butter 500g",         "Amul",      3, 6, 270,  "500g",  "Pasteurised salted butter"],
  [58, "Britannia Brown Bread",    "Britannia", 3, 6, 50,   "400g",  "Whole wheat brown bread"],
  [59, "Parle-G Biscuits 800g",    "Parle",     3, 6, 75,   "800g",  "Glucose biscuits family pack"],
  [60, "Britannia Good Day Cashew","Britannia", 3, 6, 60,   "200g",  "Buttery cashew cookies"],

  // ---------- Fresh (61-80) ----------
  [61, "Apple Shimla 1kg",         "FreshFarm", 4, 7, 220, "1kg",  "Fresh red apples from Shimla"],
  [62, "Banana Robusta 1 dozen",   "FreshFarm", 4, 7, 60,  "12 pcs","Ripe yellow bananas"],
  [63, "Mango Alphonso 1kg",       "FreshFarm", 4, 7, 450, "1kg",  "Premium Ratnagiri Alphonso"],
  [64, "Orange Nagpur 1kg",        "FreshFarm", 4, 7, 90,  "1kg",  "Juicy Nagpur oranges"],
  [65, "Grapes Green 500g",        "FreshFarm", 4, 7, 75,  "500g", "Seedless green grapes"],
  [66, "Watermelon",               "GreenBasket",4,8, 80,  "3-4kg","Fresh whole watermelon"],
  [67, "Pomegranate 1kg",          "FreshFarm", 4, 7, 180, "1kg",  "Sweet juicy anar"],
  [68, "Pineapple",                "GreenBasket",4,8, 70,  "1 pc", "Whole ripe pineapple"],
  [69, "Tomato Local 1kg",         "GreenBasket",4,8, 40,  "1kg",  "Fresh local tomatoes"],
  [70, "Onion 1kg",                "GreenBasket",4,8, 35,  "1kg",  "Fresh red onions"],
  [71, "Potato 1kg",               "GreenBasket",4,8, 30,  "1kg",  "Farm fresh potatoes"],
  [72, "Carrot 500g",              "GreenBasket",4,8, 35,  "500g", "Red farm carrots"],
  [73, "Cabbage",                  "GreenBasket",4,8, 30,  "1 pc", "Fresh green cabbage"],
  [74, "Cauliflower",              "GreenBasket",4,8, 40,  "1 pc", "Fresh cauliflower"],
  [75, "Spinach Bunch",            "GreenBasket",4,8, 25,  "250g", "Fresh palak bunch"],
  [76, "Capsicum 500g",            "GreenBasket",4,8, 50,  "500g", "Mixed colour capsicum"],
  [77, "Cucumber 500g",            "GreenBasket",4,8, 30,  "500g", "Fresh salad cucumber"],
  [78, "Beetroot 500g",            "GreenBasket",4,8, 35,  "500g", "Fresh red beetroot"],
  [79, "Ginger 250g",              "GreenBasket",4,8, 40,  "250g", "Fresh ginger root"],
  [80, "Garlic 250g",              "GreenBasket",4,8, 60,  "250g", "Fresh garlic pods"],

  // ---------- Electronics (81-100) ----------
  [81, "boAt Stone 650 Speaker",   "boAt",      5, 9, 2499, "Bluetooth", "10W BT speaker, IPX5"],
  [82, "JBL Flip 6 Speaker",       "JBL",       5, 9, 11999,"Bluetooth", "Portable waterproof speaker"],
  [83, "Sony WH-1000XM5",          "Sony",      5, 1, 29990,"Over-ear",  "Industry leading ANC headphones"],
  [84, "boAt Rockerz 450",         "boAt",      5, 9, 1499, "Over-ear",  "Wireless headphones, 15h"],
  [85, "Apple AirPods Pro 2",      "Apple",     5, 1, 24900,"In-ear",    "Active noise cancellation"],
  [86, "Samsung Galaxy Buds 3",    "Samsung",   5, 2, 14999,"In-ear",    "AI translation buds"],
  [87, "OnePlus Buds 3",           "OnePlus",   5, 9, 5499, "In-ear",    "Hi-Res 49dB ANC"],
  [88, "Mi Power Bank 20000mAh",   "Mi",        5, 9, 1799, "20000 mAh", "22.5W fast charging"],
  [89, "Anker PowerCore 10000",    "Anker",     5, 9, 2299, "10000 mAh", "PD 20W power bank"],
  [90, "Logitech MX Master 3S",    "Logitech",  5, 9, 8995, "Mouse",     "Wireless precision mouse"],
  [91, "HP Wireless Keyboard K200","HP",        5, 9, 1299, "Keyboard",  "Spill resistant wireless KB"],
  [92, "Dell 24 Monitor S2421H",   "Dell",      5, 9, 13999,"24 inch",   "Full HD IPS 75Hz"],
  [93, "LG 27 UltraGear",          "LG",        5, 9, 22999,"27 inch",   "144Hz gaming monitor"],
  [94, "Canon EOS 1500D DSLR",     "Canon",     5, 1, 32999,"DSLR",      "24.1MP APS-C camera"],
  [95, "GoPro Hero 12 Black",      "GoPro",     5, 1, 41990,"Action cam","5.3K60 with HyperSmooth 6"],
  [96, "Fire-Boltt Phoenix",       "Fire-Boltt",5, 9, 1799, "Smartwatch","BT calling, 1.39 inch"],
  [97, "Noise ColorFit Pulse 2",   "Noise",     5, 9, 1499, "Smartwatch","1.85 inch HD display"],
  [98, "Apple Watch SE 2",         "Apple",     5, 1, 29900,"40mm",      "GPS smartwatch"],
  [99, "Samsung Galaxy Watch 6",   "Samsung",   5, 2, 27999,"40mm",      "AMOLED smartwatch"],
  [100,"Garmin Forerunner 55",     "Garmin",    5, 9, 17990,"42mm",      "GPS running watch"],

  // ---------- Beauty (101-120) ----------
  [101,"Lakme 9to5 Lipstick",      "Lakme",     6, 10, 599, "3.6g",  "Matte primer + lipstick"],
  [102,"Maybelline Lash Sensational","Maybelline",6,10,799, "9.5ml", "Volumizing mascara"],
  [103,"MAC Ruby Woo Lipstick",    "MAC",       6, 10, 2100,"3g",    "Iconic retro matte red"],
  [104,"Nykaa SkinShield Foundation","Nykaa",   6, 11, 599, "30ml",  "24HR matte foundation"],
  [105,"L'Oreal Total Repair 5",   "L'Oreal",   6, 11, 220, "340ml", "Anti hair-fall shampoo"],
  [106,"Dove Intense Repair 340ml","Dove",      6, 11, 245, "340ml", "Keratin actives shampoo"],
  [107,"Head & Shoulders 650ml",   "H&S",       6, 11, 545, "650ml", "Anti dandruff shampoo"],
  [108,"Pantene Conditioner 175ml","Pantene",   6, 11, 175, "175ml", "Silky smooth conditioner"],
  [109,"Nivea Body Lotion 400ml",  "Nivea",     6, 11, 295, "400ml", "Cocoa nourish lotion"],
  [110,"Vaseline Lotion 400ml",    "Vaseline",  6, 11, 285, "400ml", "Deep restore lotion"],
  [111,"Pond's Cold Cream 100ml",  "Pond's",    6, 11, 185, "100ml", "Winter moisture cream"],
  [112,"Olay Total Effects 50g",   "Olay",      6, 10, 749, "50g",   "7-in-1 anti aging cream"],
  [113,"Garnier Bright Face Wash", "Garnier",   6, 11, 175, "100ml", "Vitamin C face wash"],
  [114,"Himalaya Neem Face Wash",  "Himalaya",  6, 11, 165, "150ml", "Purifying neem face wash"],
  [115,"Mamaearth Onion Hair Oil", "Mamaearth", 6, 10, 399, "150ml", "Onion + redensyl oil"],
  [116,"Parachute Coconut Oil 500ml","Parachute",6,11,205, "500ml", "100% pure coconut oil"],
  [117,"Biotique Bio Rose Toner",  "Biotique",  6, 10, 220, "120ml", "Refreshing rose toner"],
  [118,"Plum Green Tea Toner",     "Plum",      6, 10, 390, "200ml", "Alcohol free toner"],
  [119,"Forest Essentials Kajal",  "Forest Essentials",6,10,995,"3g","Soundarya kajal"],
  [120,"Sugar Stroke of Genius",   "Sugar",     6, 10, 599, "1.5ml", "Liquid eyeliner"],

  // ---------- Furniture (121-140) ----------
  [121,"Wakefit Orthopedic Mattress Q","Wakefit",7,12, 14999,"Queen 78x60", "Memory foam orthopedic"],
  [122,"Sleepyhead Original Q",    "Sleepyhead",7,12, 12999,"Queen 78x60", "3-layer foam mattress"],
  [123,"Urban Ladder Apollo Sofa", "Urban Ladder",7,12,32999,"3 seater",   "Fabric 3 seater sofa"],
  [124,"Pepperfry Dining Table 6", "Pepperfry", 7, 12, 28999,"6 seater",   "Sheesham wood dining set"],
  [125,"Godrej Slimline 3-Door",   "Godrej",    7, 13, 23999,"3 door",     "Steel wardrobe with mirror"],
  [126,"Nilkamal Plastic Chair",   "Nilkamal",  7, 13, 999,  "Standard",   "Stackable garden chair"],
  [127,"IKEA POÄNG Armchair",      "IKEA",      7, 12, 11999,"Standard",   "Birch veneer armchair"],
  [128,"Wakefit Study Table",      "Wakefit",   7, 12, 5999, "120x60 cm",  "Engineered wood desk"],
  [129,"HomeTown Bookshelf 5T",    "HomeTown",  7, 13, 7999, "5 tier",     "Open bookshelf"],
  [130,"Durian Recliner Single",   "Durian",    7, 13, 24999,"1 seater",   "Manual recliner chair"],
  [131,"Spaces Bedsheet King",     "Spaces",    7, 12, 1499, "King 108x108","Cotton printed sheet"],
  [132,"Bombay Dyeing Curtains",   "Bombay Dyeing",7,12,999, "5x7 ft",     "Pair of door curtains"],
  [133,"Philips LED Table Lamp",   "Philips",   7, 13, 1499, "LED",        "Adjustable study lamp"],
  [134,"Wipro Floor Lamp",         "Wipro",     7, 13, 2499, "Floor",      "Modern floor lamp"],
  [135,"Centuary Single Cot",      "Centuary",  7, 13, 8999, "Single",     "Sheesham wood cot"],
  [136,"Coffee Table Walnut",      "FurniCraft",7, 13, 4999, "90x50 cm",   "Walnut finish coffee table"],
  [137,"TV Unit Modern",           "FurniCraft",7, 13, 6999, "120 cm",     "Engineered wood TV unit"],
  [138,"Shoe Rack 4 Tier",         "FurniCraft",7, 13, 1999, "4 tier",     "Metal mesh shoe rack"],
  [139,"Computer Desk Compact",    "FurniCraft",7, 13, 3999, "100x50 cm",  "Compact home office desk"],
  [140,"Office Chair Mesh Back",   "FurniCraft",7, 13, 5499, "Standard",   "Ergo mesh office chair"],

  // ---------- Appliances (141-160) ----------
  [141,"LG 1.5T 5★ Split AC",      "LG",        8, 14, 41999,"1.5 Ton",    "Dual inverter, AI convertible"],
  [142,"Voltas 1.5T 3★ AC",        "Voltas",    8, 14, 32999,"1.5 Ton",    "All weather inverter AC"],
  [143,"Samsung 253L Fridge",      "Samsung",   8, 14, 24999,"253L",       "Double door frost free"],
  [144,"Whirlpool 240L Fridge",    "Whirlpool", 8, 14, 22999,"240L",       "IntelliFresh double door"],
  [145,"IFB 7kg Front Load WM",    "IFB",       8, 14, 28999,"7 kg",       "Front load fully automatic"],
  [146,"LG 7kg Top Load WM",       "LG",        8, 14, 19999,"7 kg",       "Smart inverter washing machine"],
  [147,"Bajaj Mixer Grinder 750W", "Bajaj",     8, 14, 2799, "750W",       "3 jar mixer grinder"],
  [148,"Prestige Pressure Cooker 5L","Prestige",8,14,  1499, "5L",         "Aluminium induction base"],
  [149,"Philips Air Fryer HD9252", "Philips",   8, 14, 9999, "4.1L",       "Rapid air technology"],
  [150,"Inalsa OTG 23L",           "Inalsa",    8, 14, 4999, "23L",        "Bake/Grill/Toast"],
  [151,"Morphy Richards Toaster",  "Morphy Richards",8,14,1999,"2 slice", "Pop-up bread toaster"],
  [152,"Bosch Dishwasher 12 PS",   "Bosch",     8, 14, 38999,"12 settings","Free standing dishwasher"],
  [153,"Eureka Forbes Vacuum",     "Eureka Forbes",8,14,7999,"Wet & Dry", "Forbes Trendy DX vacuum"],
  [154,"Havells Ceiling Fan 1200", "Havells",   8, 15, 1999, "1200mm",     "Decorative ceiling fan"],
  [155,"Crompton Hill Briz Fan",   "Crompton",  8, 15, 1799, "1200mm",     "High air delivery fan"],
  [156,"Bajaj Steam Iron",         "Bajaj",     8, 15, 1199, "1200W",      "Non-stick soleplate iron"],
  [157,"Philips Beard Trimmer",    "Philips",   8, 15, 1499, "BT3231",     "Cordless beard trimmer"],
  [158,"Bosch GSB 550 Drill",      "Bosch",     8, 15, 3499, "550W",       "Impact drill machine"],
  [159,"Stanley Claw Hammer 16oz", "Stanley",   8, 15, 599,  "16oz",       "Fiberglass handle hammer"],
  [160,"Black+Decker KA320E Sander","Black+Decker",8,15,4999,"240W",       "1/3 sheet orbital sander"],
];

// Extra keywords beyond the obvious words from the product name.
// product_id => array of additional keywords (lowercase, no spaces issues)
export const extraKeywords = {
  // Category-wide keywords applied to every product in that category
  default_category: {
    1: ["phone","mobile","smartphone","cellphone","handset","android","cell","telephone","5g","4g","camera","selfie","dual sim","battery","fast charging","amoled","display","oled","touchscreen"],
    2: ["clothing","wear","apparel","accessory","style","outfit","shoes","jewellery","jewelry","fashion","trendy","designer","casual","formal","ethnic","western","footwear","cloth","dress","garment"],
    3: ["grocery","groceries","household","kitchen","daily","essentials","essential","need","needs","home","supply","supplies","monthly","ration","cleaning","hygiene","food","staple"],
    4: ["fruit","fruits","vegetable","vegetables","veggies","veggie","produce","organic","fresh","farm","raw","sabzi","vegan","healthy","green"],
    5: ["gadget","device","tech","electronic","electronics","accessory","accessories","wireless","bluetooth","portable","smart","gaming","computer","laptop","pc"],
    6: ["cosmetic","cosmetics","skincare","haircare","makeup","grooming","beauty","face","skin","hair","cream","lotion","care","personal care","glow","fragrance"],
    7: ["furniture","home","decor","interior","house","room","living","wooden","wood","comfort","living room","bedroom"],
    8: ["appliance","appliances","kitchen","home","tool","powertool","power tool","electric","electrical","household","domestic","cooking","cleaning"],
  },
  // Per-product extra keywords (lowercase). These get added to that product on top of name tokens + category words.
  per_product: {
    // Mobiles — make every phone findable by "android phone", "iphone", color/brand synonyms
    1:  ["ios","iphone","apple phone","premium","iphone 17"],
    2:  ["ios","iphone","apple phone","pro","premium","titanium","iphone 17"],
    3:  ["android","galaxy","flagship","s26"],
    4:  ["android","galaxy","ultra","s pen","flagship","200mp","s26"],
    5:  ["android","redmi","budget","note","xiaomi"],
    6:  ["android","redmi","budget","note","xiaomi","6000mah"],
    7:  ["android","oneplus","flagship","12"],
    8:  ["android","oneplus","nord","midrange"],
    9:  ["android","realme","gt","gaming"],
    10: ["android","vivo","midrange","portrait"],
    11: ["android","vivo","x","flagship","zeiss"],
    12: ["android","oppo","reno","midrange"],
    13: ["android","motorola","moto","edge","midrange"],
    14: ["android","pixel","google","flagship"],
    15: ["android","pixel","google","pro","flagship","telephoto"],
    16: ["android","nothing","glyph","midrange"],
    17: ["android","iqoo","gaming","midrange","144hz"],
    18: ["android","poco","budget","xiaomi"],
    19: ["android","samsung","galaxy","budget","m series"],
    20: ["android","honor","midrange","portrait"],
    // Fashion
    21: ["sneaker","shoe","white","leather","casual","mens","womens"],
    22: ["sneaker","shoe","running","sport","mens","womens"],
    23: ["sneaker","shoe","casual","court"],
    24: ["jeans","denim","mens","slim","pants","trouser"],
    25: ["shirt","formal","office","mens","cotton"],
    26: ["shirt","formal","office","mens","slim"],
    27: ["trouser","pants","formal","mens","office"],
    28: ["dress","womens","midi","summer","floral"],
    29: ["t shirt","tee","tshirt","cotton","casual","mens","womens"],
    30: ["jewellery","jewelry","gold","ring","wedding","womens"],
    31: ["jewellery","jewelry","diamond","necklace","womens","pendant"],
    32: ["watch","analog","mens","womens","slim","wrist"],
    33: ["sunglasses","shades","aviator","uv","mens","womens"],
    34: ["sunglasses","shades","aviator","premium","mens"],
    35: ["bag","backpack","laptop","college","school","travel"],
    36: ["luggage","suitcase","trolley","travel","large"],
    37: ["boots","leather","mens","outdoor","trekking"],
    38: ["loafer","slip on","mens","office","comfort"],
    39: ["kurti","ethnic","womens","indian","cotton"],
    40: ["saree","ethnic","womens","indian","handloom","cotton"],
    // Everyday
    41: ["toothpaste","oral","dental","colgate"],
    42: ["toothpaste","oral","dental","sensitive"],
    43: ["soap","bath","bathing","antibacterial","hygiene"],
    44: ["soap","bath","bathing","floral","hygiene"],
    45: ["detergent","washing","laundry","powder","clothes"],
    46: ["detergent","washing","laundry","liquid","clothes"],
    47: ["dishwash","dish","utensil","cleaning","kitchen"],
    48: ["toilet","cleaner","bathroom","hygiene"],
    49: ["floor","cleaner","disinfectant","mopping","cleaning"],
    50: ["salt","cooking","kitchen","iodised","iodized"],
    51: ["atta","flour","wheat","cooking","roti","chapati"],
    52: ["atta","flour","wheat","multigrain","roti","chapati"],
    53: ["oil","cooking","sunflower","kitchen","refined"],
    54: ["oil","cooking","blended","kitchen","heart"],
    55: ["noodles","instant","maggi","snack","food"],
    56: ["jam","spread","fruit","breakfast"],
    57: ["butter","dairy","amul","spread","breakfast"],
    58: ["bread","brown","wheat","breakfast","bakery"],
    59: ["biscuit","cookies","snack","tea time","glucose"],
    60: ["biscuit","cookies","snack","tea time","cashew"],
    // Fresh
    61: ["apple","fruit","red","fresh"],
    62: ["banana","fruit","yellow","fresh"],
    63: ["mango","fruit","alphonso","summer","fresh"],
    64: ["orange","fruit","citrus","fresh"],
    65: ["grapes","fruit","green","seedless","fresh"],
    66: ["watermelon","fruit","summer","fresh"],
    67: ["pomegranate","anar","fruit","fresh"],
    68: ["pineapple","fruit","tropical","fresh"],
    69: ["tomato","vegetable","fresh","sabzi"],
    70: ["onion","vegetable","fresh","sabzi"],
    71: ["potato","aloo","vegetable","fresh","sabzi"],
    72: ["carrot","gajar","vegetable","fresh","sabzi"],
    73: ["cabbage","patta gobhi","vegetable","fresh"],
    74: ["cauliflower","gobhi","vegetable","fresh"],
    75: ["spinach","palak","leafy","vegetable","fresh"],
    76: ["capsicum","shimla mirch","vegetable","fresh"],
    77: ["cucumber","kheera","salad","vegetable","fresh"],
    78: ["beetroot","chukandar","vegetable","fresh"],
    79: ["ginger","adrak","vegetable","fresh","spice"],
    80: ["garlic","lehsun","vegetable","fresh","spice"],
    // Electronics
    81: ["speaker","bluetooth","wireless","portable","audio","music"],
    82: ["speaker","bluetooth","wireless","portable","premium","audio"],
    83: ["headphones","headphone","anc","wireless","premium","audio","music"],
    84: ["headphones","headphone","wireless","budget","audio","music"],
    85: ["earbuds","tws","wireless","airpods","anc","audio"],
    86: ["earbuds","tws","wireless","anc","audio"],
    87: ["earbuds","tws","wireless","anc","audio","budget"],
    88: ["powerbank","power bank","charging","portable","battery"],
    89: ["powerbank","power bank","charging","portable","battery","pd"],
    90: ["mouse","wireless","computer","pc","laptop","accessory"],
    91: ["keyboard","wireless","computer","pc","laptop","accessory"],
    92: ["monitor","display","screen","computer","pc","ips"],
    93: ["monitor","display","screen","gaming","144hz","computer","pc"],
    94: ["camera","dslr","photography","canon"],
    95: ["camera","action","gopro","video","vlog"],
    96: ["smartwatch","watch","wearable","fitness","bt calling"],
    97: ["smartwatch","watch","wearable","fitness","budget"],
    98: ["smartwatch","watch","wearable","apple","fitness","gps"],
    99: ["smartwatch","watch","wearable","samsung","fitness"],
    100:["smartwatch","watch","wearable","running","fitness","gps"],
    // Beauty
    101:["lipstick","lip","makeup","matte","womens"],
    102:["mascara","eye","makeup","womens"],
    103:["lipstick","lip","makeup","matte","red","premium","womens"],
    104:["foundation","face","makeup","matte","womens"],
    105:["shampoo","hair","haircare","womens","mens"],
    106:["shampoo","hair","haircare","keratin"],
    107:["shampoo","hair","haircare","dandruff"],
    108:["conditioner","hair","haircare"],
    109:["lotion","body","skincare","moisturizer"],
    110:["lotion","body","skincare","moisturizer"],
    111:["cream","face","skincare","winter","moisturizer"],
    112:["cream","face","skincare","anti aging","womens"],
    113:["face wash","facewash","cleanser","skincare","vitamin c"],
    114:["face wash","facewash","cleanser","skincare","neem"],
    115:["hair oil","oil","hair","haircare","onion"],
    116:["hair oil","oil","hair","haircare","coconut"],
    117:["toner","face","skincare","rose"],
    118:["toner","face","skincare","green tea"],
    119:["kajal","eye","makeup","womens"],
    120:["eyeliner","eye","makeup","liquid","womens"],
    // Furniture
    121:["mattress","bed","queen","sleep","memory foam"],
    122:["mattress","bed","queen","sleep","foam"],
    123:["sofa","couch","living room","seater"],
    124:["dining","table","wooden","sheesham","seater"],
    125:["wardrobe","cupboard","almirah","steel","storage"],
    126:["chair","plastic","garden","stackable"],
    127:["armchair","chair","ikea","living room"],
    128:["desk","study table","table","wooden","office"],
    129:["bookshelf","shelf","storage","books"],
    130:["recliner","chair","comfort","living room"],
    131:["bedsheet","sheet","cotton","bedding","king"],
    132:["curtain","curtains","window","door","fabric"],
    133:["lamp","table lamp","light","study","led"],
    134:["lamp","floor lamp","light","modern","led"],
    135:["bed","cot","wooden","sheesham","sleep","single"],
    136:["coffee table","table","walnut","living room"],
    137:["tv unit","tv stand","entertainment","wooden"],
    138:["shoe rack","rack","shoe storage","metal"],
    139:["computer desk","desk","table","office","study"],
    140:["office chair","chair","ergonomic","mesh","work from home"],
    // Appliances
    141:["ac","air conditioner","split","cooling","summer","inverter"],
    142:["ac","air conditioner","split","cooling","summer","inverter"],
    143:["fridge","refrigerator","cooling","double door","frost free"],
    144:["fridge","refrigerator","cooling","double door"],
    145:["washing machine","washer","laundry","front load"],
    146:["washing machine","washer","laundry","top load"],
    147:["mixer","grinder","mixie","kitchen","blender"],
    148:["pressure cooker","cooker","kitchen","cooking","induction"],
    149:["air fryer","fryer","kitchen","oil free","healthy"],
    150:["otg","oven","baking","grill","kitchen"],
    151:["toaster","bread","kitchen","breakfast"],
    152:["dishwasher","kitchen","cleaning","utensil"],
    153:["vacuum","cleaner","cleaning","wet dry"],
    154:["fan","ceiling fan","cooling","summer","electric"],
    155:["fan","ceiling fan","cooling","summer","electric"],
    156:["iron","steam iron","clothes","laundry"],
    157:["trimmer","beard trimmer","shaving","grooming","mens"],
    158:["drill","power tool","tool","diy","bosch"],
    159:["hammer","hand tool","tool","diy"],
    160:["sander","power tool","tool","diy","wood"],
  }
};

// helper: deterministic pseudo-random number generator
function rng(seed) {
  let x = seed | 0;
  return () => {
    x = (x * 1664525 + 1013904223) | 0;
    return ((x >>> 0) % 1000) / 1000;
  };
}

const reviewerPool = [
  "Aman K","Priya S","Rahul J","Sneha P","Vikas M","Neha T","Arjun R","Pooja D",
  "Sandeep G","Ritika V","Manoj L","Anjali B","Suresh N","Kavita H","Deepak Y","Meera C",
  "Nikhil A","Shreya I","Harish E","Lavanya O"
];

const commentPools = {
  positive: [
    "Excellent product, totally worth the price!",
    "Very satisfied with the quality.",
    "Highly recommended, will buy again.",
    "Exactly as described, fast delivery.",
    "Great value for money."
  ],
  neutral: [
    "Decent product for the price.",
    "Works fine, nothing special.",
    "Average experience overall.",
    "Met my expectations."
  ],
  negative: [
    "Could be better, expected more.",
    "Quality is just okay."
  ]
};

export function generateReviews() {
  const out = []; // [review_id, product_id, reviewer, rating, comment]
  let rid = 1;
  for (const p of products) {
    const pid = p[0];
    const r = rng(pid * 7919 + 31);
    const count = 5 + Math.floor(r() * 4); // 5..8
    for (let i = 0; i < count; i++) {
      const name = reviewerPool[Math.floor(r() * reviewerPool.length)];
      // weighted toward positive so legit-looking
      const roll = r();
      let rating;
      if (roll < 0.55) rating = 5;
      else if (roll < 0.85) rating = 4;
      else if (roll < 0.95) rating = 3;
      else rating = 2;
      // small fractional jitter so AVG looks like 4.3 / 4.6 etc
      rating = Math.min(5, rating + (Math.floor(r() * 5) / 10));
      const pool = rating >= 4.5 ? commentPools.positive
                  : rating >= 3.5 ? commentPools.neutral
                  : commentPools.negative;
      const comment = pool[Math.floor(r() * pool.length)];
      out.push([rid++, pid, name, Number(rating.toFixed(1)), comment]);
    }
  }
  return out;
}

// Build keywords from product name tokens + extra category words
export function generateKeywords() {
  const out = []; // [product_id, keyword]
  const stop = new Set(["the","and","with","for","of","a","in","on","to","by"]);
  for (const p of products) {
    const [pid, name, brand, cat] = p;
    const tokens = (name + " " + brand).toLowerCase().split(/[^a-z0-9]+/i).filter(t => t && !stop.has(t) && t.length > 1);
    const set = new Set(tokens);
    const cats = extraKeywords.default_category[cat] || [];
    cats.forEach(k => set.add(k));
    const extras = (extraKeywords.per_product && extraKeywords.per_product[pid]) || [];
    extras.forEach(k => set.add(k));
    set.forEach(k => out.push([pid, k]));
  }
  return out;
}

// Pre-seeded orders so each user has buying history → recommendations work on first load.
// Each: [order_id, customer_id, order_date, delivered_date, status, [ [product_id, qty], ... ] ]
// Each customer has buying history spanning 4-5 different categories so the
// recommendation engine returns a diverse, realistic mix instead of one niche.
export const seededOrders = [
  // Customer 1 — Aarav: phone, electronics, everyday, fashion, fresh
  [1, 1, "2026-01-12", "2026-01-12", "Delivered", [[5,1],[88,1]]],          // mobile + powerbank
  [2, 1, "2026-02-04", "2026-02-04", "Delivered", [[24,1],[29,2]]],          // jeans + tee
  [3, 1, "2026-02-22", "2026-02-22", "Delivered", [[50,2],[55,1],[57,1]]],   // salt, maggi, butter
  [4, 1, "2026-03-08", "2026-03-08", "Delivered", [[61,1],[69,2]]],          // apples, tomato
  [5, 1, "2026-03-25", "2026-03-25", "Delivered", [[84,1]]],                 // headphones

  // Customer 2 — Diya: fashion, beauty, fresh, everyday, appliances
  [6, 2, "2026-01-18", "2026-01-18", "Delivered", [[28,1],[39,1]]],          // dress + kurti
  [7, 2, "2026-02-02", "2026-02-02", "Delivered", [[101,1],[106,1],[113,1]]],// lipstick, shampoo, facewash
  [8, 2, "2026-02-20", "2026-02-20", "Delivered", [[63,1],[65,1],[75,2]]],   // mango, grapes, spinach
  [9, 2, "2026-03-05", "2026-03-05", "Delivered", [[41,1],[45,1]]],          // toothpaste, detergent
  [10,2, "2026-03-22", "2026-03-22", "Delivered", [[156,1]]],                // iron

  // Customer 3 — Rohan: everyday, fresh, mobiles, appliances, electronics
  [11,3, "2026-01-15", "2026-01-15", "Delivered", [[50,2],[51,1],[53,1]]],   // salt, atta, oil
  [12,3, "2026-02-01", "2026-02-01", "Delivered", [[61,1],[70,2],[71,2]]],   // apple, onion, potato
  [13,3, "2026-02-19", "2026-02-19", "Delivered", [[18,1]]],                 // poco phone
  [14,3, "2026-03-04", "2026-03-04", "Delivered", [[147,1],[148,1]]],        // mixer, cooker
  [15,3, "2026-03-21", "2026-03-21", "Delivered", [[81,1]]],                 // boat speaker

  // Customer 4 — Ishita: appliances, furniture, beauty, fashion, fresh
  [16,4, "2026-01-20", "2026-01-20", "Delivered", [[143,1]]],                // fridge
  [17,4, "2026-02-06", "2026-02-06", "Delivered", [[131,2],[133,1],[136,1]]],// bedsheet, lamp, coffee table
  [18,4, "2026-02-23", "2026-02-23", "Delivered", [[109,1],[112,1]]],        // lotion + cream
  [19,4, "2026-03-10", "2026-03-10", "Delivered", [[32,1],[34,1]]],          // watch + raybans
  [20,4, "2026-03-26", "2026-03-26", "Delivered", [[63,1],[67,1]]],          // mango + pomegranate

  // Customer 5 — Karan: electronics, mobiles, everyday, fashion, furniture
  [21,5, "2026-01-14", "2026-01-14", "Delivered", [[81,1],[96,1]]],          // speaker + smartwatch
  [22,5, "2026-02-03", "2026-02-03", "Delivered", [[16,1]]],                 // nothing phone
  [23,5, "2026-02-21", "2026-02-21", "Delivered", [[55,1],[59,1],[57,1]]],   // maggi, parle-g, amul
  [24,5, "2026-03-09", "2026-03-09", "Delivered", [[21,1],[35,1]]],          // sneakers + backpack
  [25,5, "2026-03-24", "2026-03-24", "Delivered", [[128,1]]],                // study desk
];
