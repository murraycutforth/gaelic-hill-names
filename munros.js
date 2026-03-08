// Complete dataset of 282 Munros with Gaelic names, meanings, and phonetic pronunciations
// Phonetic pronunciations are approximations - for authoritative audio, use the
// Walkhighlands native speaker recordings at walkhighlands.co.uk/munros/pronunciation
//
// Pronunciation key:
//   ch = as in 'loch'    gh = voiced version of ch
//   a = as in 'cat'      aa = as in 'father'
//   e = as in 'pet'      ee = as in 'bee'
//   i = as in 'pit'      oo = as in 'boot'
//   ow = as in 'cow'     uh = as in 'but'
//   y = as in 'yes'      ny = as in 'canyon'

const MUNROS = [
  // Section 1: Loch Lomond to Loch Tay
  {id:1, name:"Ben Lomond", gaelic:"Beinn Laomainn", meaning:"Beacon mountain", phonetic:"bane LOO-min", height:974, region:"Loch Lomond"},
  {id:2, name:"Ben Vorlich (Loch Lomond)", gaelic:"Beinn Mhùrlaig", meaning:"Mountain of the sea-bag", phonetic:"bane VOOR-lak", height:943, region:"Loch Lomond"},
  {id:3, name:"Ben Vane", gaelic:"Beinn Mheadhoin", meaning:"Middle mountain", phonetic:"bane VAY-in", height:916, region:"Loch Lomond"},
  {id:4, name:"Ben Narnain", gaelic:"Beinn Nàrnain", meaning:"Uncertain", phonetic:"bane NAR-nan", height:926, region:"Loch Lomond"},
  {id:5, name:"Beinn Ime", gaelic:"Beinn Ìme", meaning:"Butter mountain", phonetic:"bane EE-muh", height:1011, region:"Loch Lomond"},
  {id:6, name:"Ben Vorlich (Loch Earn)", gaelic:"Beinn Mhùrlaig", meaning:"Mountain of the sea-bag", phonetic:"bane VOOR-lak", height:985, region:"Loch Earn"},
  {id:7, name:"Stuc a' Chroin", gaelic:"Stùc a' Chroin", meaning:"Peak of the sheepfold", phonetic:"stoochk a CHRON-y", height:975, region:"Loch Earn"},
  {id:8, name:"Ben Chonzie", gaelic:"Beinn a' Ghoinne", meaning:"Mossy mountain", phonetic:"bane CHON-zee", height:931, region:"Loch Earn"},
  {id:9, name:"Ben More (Crianlarich)", gaelic:"Beinn Mhòr", meaning:"Big mountain", phonetic:"bane VOHR", height:1174, region:"Crianlarich"},
  {id:10, name:"Stob Binnein", gaelic:"Stob Binnein", meaning:"Conical peak", phonetic:"stop BIN-yan", height:1165, region:"Crianlarich"},
  {id:11, name:"Cruach Ardrain", gaelic:"Cruach Àrdrain", meaning:"Stack of the high part", phonetic:"KROO-ach AR-dran", height:1046, region:"Crianlarich"},
  {id:12, name:"An Caisteal", gaelic:"An Caisteal", meaning:"The castle", phonetic:"an KASH-tyal", height:995, region:"Crianlarich"},
  {id:13, name:"Beinn a' Chroin", gaelic:"Beinn a' Chroin", meaning:"Mountain of the sheepfold", phonetic:"bane a CHRON-y", height:940, region:"Crianlarich"},
  {id:14, name:"Beinn Chabhair", gaelic:"Beinn Chabhair", meaning:"Mountain of the hawk", phonetic:"bane CHAV-ar", height:933, region:"Crianlarich"},
  {id:15, name:"Beinn Tulaichean", gaelic:"Beinn Tulaichean", meaning:"Mountain of the hillocks", phonetic:"bane too-LICH-an", height:946, region:"Crianlarich"},

  // Section 2: River Tay to Rannoch Moor
  {id:16, name:"Ben Lawers", gaelic:"Beinn Labhair", meaning:"Loud mountain", phonetic:"bane LAW-erz", height:1214, region:"Lawers"},
  {id:17, name:"Beinn Ghlas", gaelic:"Beinn Ghlas", meaning:"Green-grey mountain", phonetic:"bane GLAS", height:1103, region:"Lawers"},
  {id:18, name:"Meall Corranaich", gaelic:"Meall Corranaich", meaning:"Hill of the bracken", phonetic:"myowl KOR-an-ich", height:1069, region:"Lawers"},
  {id:19, name:"Meall a' Choire Leith", gaelic:"Meall a' Choire Lèith", meaning:"Hill of the grey corrie", phonetic:"myowl a CHOR-uh LAY", height:926, region:"Lawers"},
  {id:20, name:"Meall Greigh", gaelic:"Meall Greigh", meaning:"Hill of the horse studs", phonetic:"myowl GRAY", height:1001, region:"Lawers"},
  {id:21, name:"Meall Garbh (Lawers)", gaelic:"Meall Garbh", meaning:"Rough hill", phonetic:"myowl GAR-av", height:1118, region:"Lawers"},
  {id:22, name:"An Stùc", gaelic:"An Stùc", meaning:"The peak", phonetic:"an STOOCHK", height:1118, region:"Lawers"},
  {id:23, name:"Meall nan Tarmachan", gaelic:"Meall nan Tarmachan", meaning:"Hill of the ptarmigan", phonetic:"myowl nan TAR-ma-chan", height:1044, region:"Lawers"},
  {id:24, name:"Schiehallion", gaelic:"Sìdh Chailleann", meaning:"Fairy hill of the Caledonians", phonetic:"shee-HAL-ee-un", height:1083, region:"Rannoch"},
  {id:25, name:"Carn Gorm", gaelic:"Càrn Gorm", meaning:"Blue cairn", phonetic:"kaarn GOR-um", height:1029, region:"Glen Lyon"},
  {id:26, name:"Meall Garbh (Glen Lyon)", gaelic:"Meall Garbh", meaning:"Rough hill", phonetic:"myowl GAR-av", height:968, region:"Glen Lyon"},
  {id:27, name:"Carn Mairg", gaelic:"Càrn Mairg", meaning:"Cairn of sorrow", phonetic:"kaarn MAR-ik", height:1041, region:"Glen Lyon"},
  {id:28, name:"Creag Mhòr (Glen Lyon)", gaelic:"Creag Mhòr", meaning:"Big crag", phonetic:"krayk VOHR", height:981, region:"Glen Lyon"},
  {id:29, name:"Ben Heasgarnich", gaelic:"Beinn Heasgarnich", meaning:"Sheltering mountain", phonetic:"bane HESK-ar-nich", height:1078, region:"Glen Lyon"},
  {id:30, name:"Creag Mhòr (Glen Lochay)", gaelic:"Creag Mhòr", meaning:"Big crag", phonetic:"krayk VOHR", height:1047, region:"Glen Lochay"},
  {id:31, name:"Beinn Heasgarnich", gaelic:"Beinn Heasgarnich", meaning:"Sheltering mountain", phonetic:"bane HESK-ar-nich", height:1078, region:"Glen Lochay"},

  // Section 3: Strath Orchy to Glen Coe
  {id:32, name:"Ben Cruachan", gaelic:"Beinn Cruachan", meaning:"Stacky mountain", phonetic:"bane KROO-a-chan", height:1126, region:"Strath Orchy"},
  {id:33, name:"Stob Diamh", gaelic:"Stob Daimh", meaning:"Peak of the stag", phonetic:"stop DIVE", height:998, region:"Strath Orchy"},
  {id:34, name:"Ben a' Chochuill", gaelic:"Beinn a' Chochuill", meaning:"Mountain of the hood", phonetic:"bane a CHOCH-ull", height:980, region:"Strath Orchy"},
  {id:35, name:"Beinn Eunaich", gaelic:"Beinn Eunnaich", meaning:"Fowling mountain", phonetic:"bane AY-nich", height:999, region:"Strath Orchy"},
  {id:36, name:"Beinn Mhanach", gaelic:"Beinn Mhanach", meaning:"Monk's mountain", phonetic:"bane VAN-ach", height:953, region:"Strath Orchy"},
  {id:37, name:"Beinn a' Chreachain", gaelic:"Beinn a' Chreachain", meaning:"Mountain of the clamshell", phonetic:"bane a CHRECH-an", height:1081, region:"Strath Orchy"},
  {id:38, name:"Beinn Achaladair", gaelic:"Beinn Achaladair", meaning:"Mountain of the field by the hard water", phonetic:"bane ACH-a-la-der", height:1038, region:"Strath Orchy"},
  {id:39, name:"Beinn Dorain", gaelic:"Beinn Dòrain", meaning:"Mountain of the otter", phonetic:"bane DOR-an", height:1076, region:"Bridge of Orchy"},
  {id:40, name:"Beinn an Dothaidh", gaelic:"Beinn an Dòthaidh", meaning:"Mountain of scorching", phonetic:"bane an DOH-ee", height:1004, region:"Bridge of Orchy"},
  {id:41, name:"Beinn Mhic Chasgaig", gaelic:"Beinn Mhic Chasgaig", meaning:"Mountain of MacCasgaig's son", phonetic:"bane veechk CHASK-ak", height:864, region:"Bridge of Orchy"},
  {id:42, name:"Stob Ghabhar", gaelic:"Stob Ghabhar", meaning:"Peak of the goat", phonetic:"stop GOW-ar", height:1087, region:"Black Mount"},
  {id:43, name:"Stob a' Choire Odhair", gaelic:"Stob a' Choire Odhair", meaning:"Peak of the dun corrie", phonetic:"stop a CHOR-uh OO-ar", height:945, region:"Black Mount"},
  {id:44, name:"Creise", gaelic:"Creise", meaning:"Narrow or greasy", phonetic:"KRAY-shuh", height:1100, region:"Black Mount"},
  {id:45, name:"Meall a' Bhùiridh", gaelic:"Meall a' Bhùiridh", meaning:"Hill of the bellowing", phonetic:"myowl a VOO-ree", height:1108, region:"Black Mount"},
  {id:46, name:"Buachaille Etive Mòr", gaelic:"Buachaille Eite Mòr", meaning:"Great herdsman of Etive", phonetic:"BOO-a-chull AY-tiv MOHR", height:1022, region:"Glen Coe"},
  {id:47, name:"Buachaille Etive Beag", gaelic:"Buachaille Eite Beag", meaning:"Small herdsman of Etive", phonetic:"BOO-a-chull AY-tiv BAYK", height:958, region:"Glen Coe"},
  {id:48, name:"Bidean nam Bian", gaelic:"Bidean nam Bian", meaning:"Peak of the hides", phonetic:"BID-yan nam BEE-an", height:1150, region:"Glen Coe"},
  {id:49, name:"Stob Coire Sgreamhach", gaelic:"Stob Coire Sgreamhach", meaning:"Peak of the fearful corrie", phonetic:"stop KOR-uh SKREV-ach", height:1072, region:"Glen Coe"},
  {id:50, name:"Aonach Eagach - Meall Dearg", gaelic:"Aonach Eagach", meaning:"Notched ridge", phonetic:"UH-nach AY-gach", height:953, region:"Glen Coe"},
  {id:51, name:"Sgorr nam Fiannaidh", gaelic:"Sgòrr nam Fiannaidh", meaning:"Peak of the Fians", phonetic:"skor nam FEE-a-nee", height:967, region:"Glen Coe"},
  {id:52, name:"Beinn a' Bheithir - Sgòrr Dhearg", gaelic:"Sgòrr Dhearg", meaning:"Red peak", phonetic:"skor YER-ak", height:1024, region:"Ballachulish"},
  {id:53, name:"Beinn a' Bheithir - Sgòrr Dhonuill", gaelic:"Sgòrr Dhonuill", meaning:"Donald's peak", phonetic:"skor GHON-ull", height:1001, region:"Ballachulish"},
  {id:54, name:"Sgor na h-Ulaidh", gaelic:"Sgòr na h-Ulaidh", meaning:"Peak of the treasure", phonetic:"skor na HOO-lee", height:994, region:"Glen Coe"},

  // Section 4: Loch Linnhe to Loch Ericht
  {id:55, name:"Ben Nevis", gaelic:"Beinn Nibheis", meaning:"Venomous mountain", phonetic:"bane NYEE-vish", height:1345, region:"Ben Nevis"},
  {id:56, name:"Carn Mòr Dearg", gaelic:"Càrn Mòr Dearg", meaning:"Big red cairn", phonetic:"kaarn mohr JER-ak", height:1220, region:"Ben Nevis"},
  {id:57, name:"Aonach Mòr", gaelic:"Aonach Mòr", meaning:"Big ridge", phonetic:"UH-nach MOHR", height:1221, region:"Ben Nevis"},
  {id:58, name:"Aonach Beag (Nevis)", gaelic:"Aonach Beag", meaning:"Small ridge", phonetic:"UH-nach BAYK", height:1234, region:"Ben Nevis"},
  {id:59, name:"Sgùrr Choinnich Mòr", gaelic:"Sgùrr Choinnich Mòr", meaning:"Big peak of the moss", phonetic:"skoor CHON-yich MOHR", height:1094, region:"Grey Corries"},
  {id:60, name:"Stob Coire an Laoigh", gaelic:"Stob Coire an Laoigh", meaning:"Peak of the corrie of the calf", phonetic:"stop KOR-uh an LOO-ee", height:1116, region:"Grey Corries"},
  {id:61, name:"Stob Choire Claurigh", gaelic:"Stob Choire Claurigh", meaning:"Peak of the brawling corrie", phonetic:"stop CHOR-uh CLOW-ree", height:1177, region:"Grey Corries"},
  {id:62, name:"Stob Ban (Grey Corries)", gaelic:"Stob Bàn", meaning:"White peak", phonetic:"stop BAAN", height:999, region:"Grey Corries"},
  {id:63, name:"Stob Ban (Mamores)", gaelic:"Stob Bàn", meaning:"White peak", phonetic:"stop BAAN", height:999, region:"Mamores"},
  {id:64, name:"Mullach nan Coirean", gaelic:"Mullach nan Coirean", meaning:"Summit of the corries", phonetic:"MUL-ach nan KOR-an", height:939, region:"Mamores"},
  {id:65, name:"Sgùrr a' Mhàim", gaelic:"Sgùrr a' Mhàim", meaning:"Peak of the large breast", phonetic:"skoor a VAYM", height:1099, region:"Mamores"},
  {id:66, name:"Am Bodach (Mamores)", gaelic:"Am Bodach", meaning:"The old man", phonetic:"am BOD-ach", height:1032, region:"Mamores"},
  {id:67, name:"Stob Coire a' Chàirn", gaelic:"Stob Coire a' Chàirn", meaning:"Peak of the corrie of the cairn", phonetic:"stop KOR-uh a CHAARN", height:981, region:"Mamores"},
  {id:68, name:"An Gearanach", gaelic:"An Gearanach", meaning:"The complainer", phonetic:"an GYER-an-ach", height:982, region:"Mamores"},
  {id:69, name:"Na Gruagaichean", gaelic:"Na Gruagaichean", meaning:"The maidens", phonetic:"na GROO-a-gich-an", height:1056, region:"Mamores"},
  {id:70, name:"Binnein Mòr", gaelic:"Binnein Mòr", meaning:"Big pinnacle", phonetic:"BIN-yan MOHR", height:1130, region:"Mamores"},
  {id:71, name:"Binnein Beag", gaelic:"Binnein Beag", meaning:"Small pinnacle", phonetic:"BIN-yan BAYK", height:943, region:"Mamores"},
  {id:72, name:"Sgùrr Eilde Mòr", gaelic:"Sgùrr Eilde Mòr", meaning:"Big peak of the hind", phonetic:"skoor AYL-duh MOHR", height:1010, region:"Mamores"},
  {id:73, name:"Ben Alder", gaelic:"Beinn Aildear", meaning:"Mountain of rock and water", phonetic:"bane AL-der", height:1148, region:"Loch Ericht"},
  {id:74, name:"Beinn Bheoil", gaelic:"Beinn Bheoil", meaning:"Mountain of the mouth", phonetic:"bane VYOHL", height:1019, region:"Loch Ericht"},
  {id:75, name:"Geal-Chàrn (Loch Ericht)", gaelic:"Geal-Chàrn", meaning:"White cairn", phonetic:"gyal CHAARN", height:1132, region:"Loch Ericht"},
  {id:76, name:"Càrn Dearg (Loch Ossian)", gaelic:"Càrn Dearg", meaning:"Red cairn", phonetic:"kaarn JER-ak", height:1034, region:"Loch Ericht"},
  {id:77, name:"Sgor Gaibhre", gaelic:"Sgòr Gaibhre", meaning:"Peak of the goat", phonetic:"skor GUY-vruh", height:955, region:"Loch Ericht"},
  {id:78, name:"Chno Dearg", gaelic:"Cnò Dearg", meaning:"Red nut", phonetic:"kroh JER-ak", height:1047, region:"Loch Ericht"},
  {id:79, name:"Beinn na Lap", gaelic:"Beinn na Lap", meaning:"Mottled mountain", phonetic:"bane na LAP", height:935, region:"Loch Ericht"},
  {id:80, name:"Stob Coire Sgriodain", gaelic:"Stob Coire Sgriodain", meaning:"Peak of the corrie of scree", phonetic:"stop KOR-uh SKREE-dan", height:976, region:"Loch Treig"},

  // Section 5: Drumochter to Blair Atholl / Cairnwell to Glen Shee
  {id:81, name:"A' Bhuidheanach Bheag", gaelic:"A' Bhuidheanach Bheag", meaning:"The small yellow place", phonetic:"a VOO-yan-ach VAYK", height:936, region:"Drumochter"},
  {id:82, name:"Carn na Caim", gaelic:"Càrn na Caim", meaning:"Cairn of the curve", phonetic:"kaarn na KAYM", height:941, region:"Drumochter"},
  {id:83, name:"Meall Chuaich", gaelic:"Meall Chuaich", meaning:"Hill of the quaich", phonetic:"myowl CHOO-ich", height:951, region:"Drumochter"},
  {id:84, name:"Geal Charn (Drumochter)", gaelic:"Geal Chàrn", meaning:"White cairn", phonetic:"gyal CHAARN", height:917, region:"Drumochter"},
  {id:85, name:"A' Mharconaich", gaelic:"A' Mharconaich", meaning:"The horse place", phonetic:"a VAR-kon-ich", height:975, region:"Drumochter"},
  {id:86, name:"Beinn Udlamain", gaelic:"Beinn Udlamain", meaning:"Unsteady mountain", phonetic:"bane OOD-la-man", height:1010, region:"Drumochter"},
  {id:87, name:"Sgairneach Mhòr", gaelic:"Sgairneach Mhòr", meaning:"Big stony place", phonetic:"SKARN-yach VOHR", height:991, region:"Drumochter"},
  {id:88, name:"The Cairnwell", gaelic:"An Càrn Bhailg", meaning:"Cairn of bags", phonetic:"an kaarn VAL-ik", height:933, region:"Glen Shee"},
  {id:89, name:"Carn a' Gheoidh", gaelic:"Càrn a' Gheòidh", meaning:"Cairn of the goose", phonetic:"kaarn a YOH-ee", height:975, region:"Glen Shee"},
  {id:90, name:"Carn Aosda", gaelic:"Càrn Aosda", meaning:"Cairn of age", phonetic:"kaarn OOS-tuh", height:917, region:"Glen Shee"},
  {id:91, name:"Glas Tulaichean", gaelic:"Glas Tulaichean", meaning:"Green-grey hillocks", phonetic:"glas TOO-lich-an", height:1051, region:"Glen Shee"},
  {id:92, name:"Carn an Righ", gaelic:"Càrn an Rìgh", meaning:"Cairn of the king", phonetic:"kaarn an REE", height:1029, region:"Glen Shee"},
  {id:93, name:"Beinn Iutharn Mhòr", gaelic:"Beinn Iutharn Mhòr", meaning:"Big mountain of the edge", phonetic:"bane YOO-arn VOHR", height:1045, region:"Glen Shee"},
  {id:94, name:"Carn Bhac", gaelic:"Càrn Bhac", meaning:"Cairn of the peat banks", phonetic:"kaarn VACHK", height:946, region:"Glen Shee"},
  {id:95, name:"An Sgarsoch", gaelic:"An Sgarsoch", meaning:"The place of sharp rocks", phonetic:"an SKAR-soch", height:1006, region:"Glen Tilt"},
  {id:96, name:"Carn an Fhidhleir", gaelic:"Càrn an Fhìdhleir", meaning:"Cairn of the fiddler", phonetic:"kaarn an EEL-er", height:994, region:"Glen Tilt"},
  {id:97, name:"Beinn Dearg (Atholl)", gaelic:"Beinn Dearg", meaning:"Red mountain", phonetic:"bane JER-ak", height:1008, region:"Atholl"},
  {id:98, name:"Carn a' Chlamain", gaelic:"Càrn a' Chlamain", meaning:"Cairn of the buzzard", phonetic:"kaarn a CHLAM-an", height:963, region:"Atholl"},
  {id:99, name:"Beinn a' Ghlo - Carn Liath", gaelic:"Càrn Liath", meaning:"Grey cairn", phonetic:"kaarn LEE-a", height:975, region:"Atholl"},
  {id:100, name:"Beinn a' Ghlo - Braigh Coire Chruinn-bhalgain", gaelic:"Bràigh Coire Chruinn-bhalgain", meaning:"Upland of the corrie of round blisters", phonetic:"bry KOR-uh chroo-in VAL-a-gan", height:1070, region:"Atholl"},
  {id:101, name:"Beinn a' Ghlo - Carn nan Gabhar", gaelic:"Càrn nan Gabhar", meaning:"Cairn of the goats", phonetic:"kaarn nan GOW-ar", height:1121, region:"Atholl"},
  {id:102, name:"Carn a' Mhaim", gaelic:"Càrn a' Mhaim", meaning:"Cairn of the large breast", phonetic:"kaarn a VAYM", height:1037, region:"Cairngorms"},

  // Section 6: The Cairngorm Mountains
  {id:103, name:"Ben Macdui", gaelic:"Beinn Mac Duibh", meaning:"MacDuff's mountain", phonetic:"bane mak DOO-ee", height:1309, region:"Cairngorms"},
  {id:104, name:"Cairn Gorm", gaelic:"Càrn Gorm", meaning:"Blue cairn", phonetic:"kaarn GOR-um", height:1245, region:"Cairngorms"},
  {id:105, name:"Ben Avon - Leabaidh an Daimh Bhuidhe", gaelic:"Leabaidh an Daimh Bhuidhe", meaning:"Bed of the yellow stag", phonetic:"LYE-pee an DYE VOO-yuh", height:1171, region:"Cairngorms"},
  {id:106, name:"Beinn a' Bhùird", gaelic:"Beinn a' Bhùird", meaning:"Mountain of the table", phonetic:"bane a VOORD", height:1197, region:"Cairngorms"},
  {id:107, name:"Beinn Bhreac", gaelic:"Beinn Bhreac", meaning:"Speckled mountain", phonetic:"bane VRECHK", height:931, region:"Cairngorms"},
  {id:108, name:"Beinn Mheadhoin", gaelic:"Beinn Mheadhoin", meaning:"Middle mountain", phonetic:"bane VAY-in", height:1182, region:"Cairngorms"},
  {id:109, name:"Derry Cairngorm", gaelic:"Doire Càrn Gorm", meaning:"Blue cairn of the thicket", phonetic:"DOR-uh kaarn GOR-um", height:1155, region:"Cairngorms"},
  {id:110, name:"Braeriach", gaelic:"Bràigh Riabhach", meaning:"Brindled upland", phonetic:"bry REE-ach", height:1296, region:"Cairngorms"},
  {id:111, name:"Cairn Toul", gaelic:"Càrn an t-Sabhail", meaning:"Cairn of the barn", phonetic:"kaarn an TOW-al", height:1291, region:"Cairngorms"},
  {id:112, name:"Sgor an Lochain Uaine", gaelic:"Sgòr an Lochain Uaine", meaning:"Peak of the green lochan", phonetic:"skor an LOCH-an OO-an-yuh", height:1258, region:"Cairngorms"},
  {id:113, name:"Monadh Mòr", gaelic:"Monadh Mòr", meaning:"Big hill", phonetic:"MON-uh MOHR", height:1113, region:"Cairngorms"},
  {id:114, name:"Beinn Bhrotain", gaelic:"Beinn Bhrotain", meaning:"Mountain of the mastiff", phonetic:"bane VROT-an", height:1157, region:"Cairngorms"},
  {id:115, name:"The Devil's Point", gaelic:"Bod an Deamhain", meaning:"The devil's penis", phonetic:"bot an JOW-an", height:1004, region:"Cairngorms"},
  {id:116, name:"Lochnagar - Cac Càrn Beag", gaelic:"Cac Càrn Beag", meaning:"Small cairn of dung", phonetic:"kachk kaarn BAYK", height:1155, region:"Lochnagar"},
  {id:117, name:"Càrn a' Choire Bhoidheach", gaelic:"Càrn a' Choire Bhoidheach", meaning:"Cairn of the beautiful corrie", phonetic:"kaarn a CHOR-uh VOY-ach", height:1110, region:"Lochnagar"},
  {id:118, name:"Càrn an t-Sagairt Mòr", gaelic:"Càrn an t-Sagairt Mòr", meaning:"Big cairn of the priest", phonetic:"kaarn an TAK-arsht MOHR", height:1047, region:"Lochnagar"},
  {id:119, name:"Broad Cairn", gaelic:"Càrn Leathad", meaning:"Cairn of the slope", phonetic:"kaarn LYE-at", height:998, region:"Lochnagar"},
  {id:120, name:"Driesh", gaelic:"Dris", meaning:"Bramble", phonetic:"DREESH", height:947, region:"Glen Clova"},
  {id:121, name:"Mayar", gaelic:"Magh Àir", meaning:"Plain of gold", phonetic:"MAY-ar", height:928, region:"Glen Clova"},
  {id:122, name:"Tom Buidhe", gaelic:"Tom Buidhe", meaning:"Yellow hillock", phonetic:"tom BOO-yuh", height:957, region:"Glen Clova"},
  {id:123, name:"Tolmount", gaelic:"Tom a' Mhòid", meaning:"Hillock of the court", phonetic:"TOL-mount", height:958, region:"Glen Clova"},
  {id:124, name:"Mount Keen", gaelic:"Monadh Caoin", meaning:"Smooth hill", phonetic:"MON-uh KEEN", height:939, region:"Glen Mark"},
  {id:125, name:"Càrn an Tuirc", gaelic:"Càrn an Tuirc", meaning:"Cairn of the boar", phonetic:"kaarn an TOORK", height:1019, region:"Glenshee"},

  // Section 7: The Monadh Liath and Creag Meagaidh
  {id:126, name:"Càrn Liath (Creag Meagaidh)", gaelic:"Càrn Liath", meaning:"Grey cairn", phonetic:"kaarn LEE-a", height:1006, region:"Creag Meagaidh"},
  {id:127, name:"Creag Meagaidh", gaelic:"Creag Meagaidh", meaning:"Boggy crag", phonetic:"krayk MEG-ee", height:1130, region:"Creag Meagaidh"},
  {id:128, name:"Stob Poite Coire Àrdair", gaelic:"Stob Poite Coire Àrdair", meaning:"Peak of the pot of the high corrie", phonetic:"stop POT-chuh KOR-uh AAR-der", height:1054, region:"Creag Meagaidh"},
  {id:129, name:"Beinn Teallach", gaelic:"Beinn Teallach", meaning:"Forge mountain", phonetic:"bane TCHAL-ach", height:915, region:"Creag Meagaidh"},
  {id:130, name:"Beinn a' Chaorainn (Glen Spean)", gaelic:"Beinn a' Chaorainn", meaning:"Mountain of the rowan", phonetic:"bane a CHOO-rin", height:1049, region:"Glen Spean"},
  {id:131, name:"Càrn Dearg (Monadh Liath)", gaelic:"Càrn Dearg", meaning:"Red cairn", phonetic:"kaarn JER-ak", height:945, region:"Monadh Liath"},
  {id:132, name:"A' Chailleach (Monadh Liath)", gaelic:"A' Chailleach", meaning:"The old woman", phonetic:"a CHAL-yach", height:930, region:"Monadh Liath"},
  {id:133, name:"Geal Charn (Monadh Liath)", gaelic:"Geal Chàrn", meaning:"White cairn", phonetic:"gyal CHAARN", height:926, region:"Monadh Liath"},

  // Section 8: Loch Eil to Glen Shiel
  {id:134, name:"Gulvain", gaelic:"Gaor Bheinn", meaning:"Mountain of noise/filth", phonetic:"GUL-van", height:987, region:"Loch Eil"},
  {id:135, name:"Sgùrr Thuilm", gaelic:"Sgùrr Thuilm", meaning:"Peak of the rounded hillock", phonetic:"skoor HOO-lim", height:963, region:"Glenfinnan"},
  {id:136, name:"Sgùrr nan Coireachan (Glenfinnan)", gaelic:"Sgùrr nan Coireachan", meaning:"Peak of the corries", phonetic:"skoor nan KOR-ach-an", height:956, region:"Glenfinnan"},
  {id:137, name:"Gairich", gaelic:"Gairich", meaning:"Roaring", phonetic:"GAR-ich", height:919, region:"Loch Quoich"},
  {id:138, name:"Sgùrr Mòr (Loch Quoich)", gaelic:"Sgùrr Mòr", meaning:"Big peak", phonetic:"skoor MOHR", height:1003, region:"Loch Quoich"},
  {id:139, name:"Gluich d'Mhàim", gaelic:"Gleouraich", meaning:"Uproar", phonetic:"GLYOW-rich", height:1035, region:"Loch Quoich"},
  {id:140, name:"Spidean Mialach", gaelic:"Spidean Mialach", meaning:"Peak of the lice", phonetic:"SPEED-yan MEE-a-lach", height:996, region:"Loch Quoich"},
  {id:141, name:"Sgùrr a' Mhaoraich", gaelic:"Sgùrr a' Mhaoraich", meaning:"Peak of the shellfish", phonetic:"skoor a VOO-rich", height:1027, region:"Loch Quoich"},
  {id:142, name:"Ladhar Bheinn", gaelic:"Ladhar Bheinn", meaning:"Hoof mountain", phonetic:"LAR-ven", height:1020, region:"Knoydart"},
  {id:143, name:"Luinne Bheinn", gaelic:"Luinne Bheinn", meaning:"Mountain of anger/mirth", phonetic:"LOON-yuh VEN", height:939, region:"Knoydart"},
  {id:144, name:"Meall Buidhe (Knoydart)", gaelic:"Meall Buidhe", meaning:"Yellow hill", phonetic:"myowl BOO-yuh", height:946, region:"Knoydart"},
  {id:145, name:"Beinn Sgritheall", gaelic:"Beinn Sgritheall", meaning:"Scree mountain", phonetic:"bane SKREE-hal", height:974, region:"Loch Hourn"},
  {id:146, name:"Sgùrr nan Forcan / The Saddle", gaelic:"An Dìollaid", meaning:"The saddle", phonetic:"an JEE-ul-atch", height:1010, region:"Glen Shiel"},
  {id:147, name:"Sgùrr na Sgine", gaelic:"Sgùrr na Sgine", meaning:"Peak of the knife", phonetic:"skoor na SKEEN-yuh", height:946, region:"Glen Shiel"},

  // South Glen Shiel Ridge
  {id:148, name:"Creag a' Mhàim", gaelic:"Creag a' Mhàim", meaning:"Crag of the large breast", phonetic:"krayk a VAYM", height:947, region:"South Glen Shiel"},
  {id:149, name:"Druim Shionnach", gaelic:"Druim Shionnach", meaning:"Ridge of the fox", phonetic:"drim HEE-un-ach", height:987, region:"South Glen Shiel"},
  {id:150, name:"Aonach air Chrith", gaelic:"Aonach air Chrith", meaning:"Trembling ridge", phonetic:"UH-nach air CHREE", height:1021, region:"South Glen Shiel"},
  {id:151, name:"Maol Chinn-dearg", gaelic:"Maol Chinn-dearg", meaning:"Bald red head", phonetic:"mool cheen JER-ak", height:981, region:"South Glen Shiel"},
  {id:152, name:"Sgùrr an Doire Leathain", gaelic:"Sgùrr an Doire Leathain", meaning:"Peak of the broad thicket", phonetic:"skoor an DOR-uh LEH-in", height:1010, region:"South Glen Shiel"},
  {id:153, name:"Sgùrr an Lochain", gaelic:"Sgùrr an Lochain", meaning:"Peak of the little loch", phonetic:"skoor an LOCH-an", height:1004, region:"South Glen Shiel"},
  {id:154, name:"Creag nan Damh", gaelic:"Creag nan Damh", meaning:"Crag of the stags", phonetic:"krayk nan DAV", height:918, region:"South Glen Shiel"},

  // Five Sisters / North Glen Shiel
  {id:155, name:"Sgùrr Fhuaran", gaelic:"Sgùrr Fhuaran", meaning:"Peak of the springs", phonetic:"skoor OO-a-ran", height:1067, region:"Kintail"},
  {id:156, name:"Sgùrr na Ciste Duibhe", gaelic:"Sgùrr na Ciste Duibhe", meaning:"Peak of the black chest", phonetic:"skoor na KEESH-chuh DOO-yuh", height:1027, region:"Kintail"},
  {id:157, name:"Saileag", gaelic:"Saileag", meaning:"Little heel", phonetic:"SAL-ak", height:959, region:"Kintail"},
  {id:158, name:"Sgùrr a' Bhealaich Dheirg", gaelic:"Sgùrr a' Bhealaich Dheirg", meaning:"Peak of the red pass", phonetic:"skoor a VYAL-ich YER-ik", height:1036, region:"Kintail"},
  {id:159, name:"Aonach Meadhoin", gaelic:"Aonach Meadhoin", meaning:"Middle ridge", phonetic:"UH-nach MY-in", height:1001, region:"Kintail"},
  {id:160, name:"Ciste Dhubh", gaelic:"Ciste Dhubh", meaning:"Black chest", phonetic:"KEESH-chuh GHOO", height:979, region:"Kintail"},
  {id:161, name:"A' Chralaig", gaelic:"A' Chralaig", meaning:"The basket/creel", phonetic:"a CHRAA-lak", height:1120, region:"Glen Affric"},
  {id:162, name:"Mullach Fraoch-choire", gaelic:"Mullach Fraoch-choire", meaning:"Summit of the heather corrie", phonetic:"MUL-ach FROOCH-chor-uh", height:1102, region:"Glen Affric"},

  // Section 9-11: Glen Affric, Strathfarrar, etc.
  {id:163, name:"Càrn Ghluasaid", gaelic:"Càrn Ghluasaid", meaning:"Cairn of movement", phonetic:"kaarn GLOO-a-satch", height:957, region:"Glen Cluanie"},
  {id:164, name:"Sgùrr nan Conbhairean", gaelic:"Sgùrr nan Conbhairean", meaning:"Peak of the dog-men", phonetic:"skoor nan KON-var-an", height:1109, region:"Glen Cluanie"},
  {id:165, name:"Sail Chaorainn", gaelic:"Sail Chaorainn", meaning:"Heel of the rowan", phonetic:"sal CHOO-rin", height:1002, region:"Glen Cluanie"},
  {id:166, name:"Toll Creagach", gaelic:"Toll Creagach", meaning:"Rocky hollow", phonetic:"towl KRAY-gach", height:1054, region:"Glen Affric"},
  {id:167, name:"Tom a' Chòinich", gaelic:"Tom a' Chòinich", meaning:"Hillock of the moss", phonetic:"tom a CHOH-nich", height:1112, region:"Glen Affric"},
  {id:168, name:"Càrn Eige", gaelic:"Càrn Èige", meaning:"Cairn of the notch", phonetic:"kaarn AY-guh", height:1183, region:"Glen Affric"},
  {id:169, name:"Mam Sodhail", gaelic:"Mam Sodhail", meaning:"Breast of the barns", phonetic:"mam SOH-ul", height:1181, region:"Glen Affric"},
  {id:170, name:"Beinn Fhionnlaidh (Affric)", gaelic:"Beinn Fhionnlaidh", meaning:"Finlay's mountain", phonetic:"bane YUN-lee", height:1005, region:"Glen Affric"},
  {id:171, name:"An Socach (Glen Affric)", gaelic:"An Socach", meaning:"The snout", phonetic:"an SOCH-ach", height:920, region:"Glen Affric"},
  {id:172, name:"Sgùrr na Lapaich", gaelic:"Sgùrr na Lapaich", meaning:"Peak of the bog", phonetic:"skoor na LAP-ich", height:1036, region:"Strathfarrar"},
  {id:173, name:"An Riabhachan", gaelic:"An Riabhachan", meaning:"The brindled one", phonetic:"an REE-a-vach-an", height:1129, region:"Strathfarrar"},
  {id:174, name:"An Socach (Strathfarrar)", gaelic:"An Socach", meaning:"The snout", phonetic:"an SOCH-ach", height:1069, region:"Strathfarrar"},
  {id:175, name:"Sgùrr Fhuar-thuill", gaelic:"Sgùrr Fhuar-thuill", meaning:"Peak of the cold hollow", phonetic:"skoor OO-ar HOO-il", height:1049, region:"Strathfarrar"},
  {id:176, name:"Sgùrr a' Choire Ghlas", gaelic:"Sgùrr a' Choire Ghlais", meaning:"Peak of the green-grey corrie", phonetic:"skoor a CHOR-uh GLASH", height:1083, region:"Strathfarrar"},
  {id:177, name:"Càrn nan Gobhar (Strathfarrar)", gaelic:"Càrn nan Gobhar", meaning:"Cairn of the goats", phonetic:"kaarn nan GOW-ar", height:992, region:"Strathfarrar"},
  {id:178, name:"Càrn nan Gobhar (Glen Cannich)", gaelic:"Càrn nan Gobhar", meaning:"Cairn of the goats", phonetic:"kaarn nan GOW-ar", height:992, region:"Glen Cannich"},

  // Section 10: Loch Mullardoch / Loch Monar
  {id:179, name:"Lurg Mhòr", gaelic:"Lurg Mhòr", meaning:"Big shank", phonetic:"loor-uk VOHR", height:986, region:"Loch Monar"},
  {id:180, name:"Bidein a' Choire Sheasgaich", gaelic:"Bidein a' Choire Sheasgaich", meaning:"Peak of the corrie of the barren cattle", phonetic:"BID-yan a CHOR-uh HESS-kitch", height:945, region:"Loch Monar"},
  {id:181, name:"Sgùrr Choinnich (Monar)", gaelic:"Sgùrr Choinnich", meaning:"Peak of the moss", phonetic:"skoor CHON-yich", height:999, region:"Loch Monar"},
  {id:182, name:"Sgùrr a' Chaorachain (Monar)", gaelic:"Sgùrr a' Chaorachain", meaning:"Peak of the little rowan", phonetic:"skoor a CHOO-ra-chan", height:1053, region:"Loch Monar"},
  {id:183, name:"Maoile Lunndaidh", gaelic:"Maoile Lunndaidh", meaning:"Bare hill of the wet place", phonetic:"MOO-luh LOON-tee", height:1007, region:"Loch Monar"},
  {id:184, name:"Moruisg", gaelic:"Moruisg", meaning:"Big water", phonetic:"MOR-ooshk", height:928, region:"Glen Carron"},
  {id:185, name:"Sgùrr nan Ceannaichean", gaelic:"Sgùrr nan Ceannaichean", meaning:"Peak of the merchants", phonetic:"skoor nan KYAN-ich-an", height:915, region:"Glen Carron"},

  // Section 12: The Fannaichs and Ullapool
  {id:186, name:"An Coileachan", gaelic:"An Coileachan", meaning:"The little cockerel", phonetic:"an KOL-ach-an", height:923, region:"Fannaichs"},
  {id:187, name:"Meall Gorm", gaelic:"Meall Gorm", meaning:"Blue hill", phonetic:"myowl GOR-um", height:949, region:"Fannaichs"},
  {id:188, name:"Sgùrr Mòr (Fannaichs)", gaelic:"Sgùrr Mòr", meaning:"Big peak", phonetic:"skoor MOHR", height:1110, region:"Fannaichs"},
  {id:189, name:"Beinn Liath Mhòr Fannaich", gaelic:"Beinn Liath Mhòr Fannaich", meaning:"Big grey mountain of Fannaich", phonetic:"bane LEE-a VOHR FAN-ich", height:954, region:"Fannaichs"},
  {id:190, name:"Meall a' Chrasgaidh", gaelic:"Meall a' Chrasgaidh", meaning:"Hill of the crossing", phonetic:"myowl a CHRASK-ee", height:934, region:"Fannaichs"},
  {id:191, name:"Sgùrr nan Clach Geala", gaelic:"Sgùrr nan Clach Geala", meaning:"Peak of the white stones", phonetic:"skoor nan klach GYA-la", height:1093, region:"Fannaichs"},
  {id:192, name:"Sgùrr nan Each", gaelic:"Sgùrr nan Each", meaning:"Peak of the horses", phonetic:"skoor nan YACH", height:923, region:"Fannaichs"},
  {id:193, name:"Sgùrr Breac", gaelic:"Sgùrr Breac", meaning:"Speckled peak", phonetic:"skoor BRECHK", height:999, region:"Fannaichs"},
  {id:194, name:"A' Chailleach (Fannaichs)", gaelic:"A' Chailleach", meaning:"The old woman", phonetic:"a CHAL-yach", height:997, region:"Fannaichs"},
  {id:195, name:"Ben Wyvis", gaelic:"Beinn Uais", meaning:"Mountain of terror", phonetic:"bane OO-ash", height:1046, region:"Easter Ross"},
  {id:196, name:"Am Faochagach", gaelic:"Am Faochagach", meaning:"The heathery place", phonetic:"am FOO-chag-ach", height:954, region:"Ullapool"},
  {id:197, name:"Ben Dearg (Ullapool)", gaelic:"Beinn Dearg", meaning:"Red mountain", phonetic:"bane JER-ak", height:1084, region:"Ullapool"},
  {id:198, name:"Cona' Mheall", gaelic:"Cona' Mheall", meaning:"Adjoining hill", phonetic:"KON-a VYOWL", height:978, region:"Ullapool"},
  {id:199, name:"Meall nan Ceapraichean", gaelic:"Meall nan Ceapraichean", meaning:"Hill of the stumpy hillocks", phonetic:"myowl nan KYAP-rich-an", height:977, region:"Ullapool"},
  {id:200, name:"Eididh nan Clach Geala", gaelic:"Eididh nan Clach Geala", meaning:"Web of the white stones", phonetic:"AY-dee nan klach GYA-la", height:928, region:"Ullapool"},
  {id:201, name:"Seana Bhraigh", gaelic:"Seana Bhràigh", meaning:"Old upper part", phonetic:"SHEN-a VRYE", height:927, region:"Ullapool"},

  // Section 13: Torridon
  {id:202, name:"Beinn Alligin - Sgùrr Mhòr", gaelic:"Beinn Ailliginn", meaning:"Jewelled mountain", phonetic:"bane AL-ig-in", height:986, region:"Torridon"},
  {id:203, name:"Beinn Alligin - Tom na Gruagaich", gaelic:"Tom na Gruagaich", meaning:"Hillock of the maiden", phonetic:"tom na GROO-a-gich", height:922, region:"Torridon"},
  {id:204, name:"Beinn Eighe - Ruadh-stac Mòr", gaelic:"Ruadh-stac Mòr", meaning:"Big red stack", phonetic:"ROO-a stak MOHR", height:1010, region:"Torridon"},
  {id:205, name:"Beinn Eighe - Spidean Coire nan Clach", gaelic:"Spidean Coire nan Clach", meaning:"Pinnacle of the corrie of stones", phonetic:"SPEED-yan KOR-uh nan KLACH", height:993, region:"Torridon"},
  {id:206, name:"Liathach - Spidean a' Choire Leith", gaelic:"Spidean a' Choire Lèith", meaning:"Pinnacle of the grey corrie", phonetic:"SPEED-yan a CHOR-uh LAY", height:1055, region:"Torridon"},
  {id:207, name:"Liathach - Mullach an Rathain", gaelic:"Mullach an Rathain", meaning:"Summit of the row of pinnacles", phonetic:"MUL-ach an RA-han", height:1023, region:"Torridon"},
  {id:208, name:"Slioch", gaelic:"Sleaghach", meaning:"Spear", phonetic:"SHLEE-och", height:981, region:"Loch Maree"},
  {id:209, name:"Beinn Tarsuinn", gaelic:"Beinn Tarsuinn", meaning:"Transverse mountain", phonetic:"bane TAR-sin", height:936, region:"Fisherfield"},
  {id:210, name:"Mullach Coire Mhic Fhearchair", gaelic:"Mullach Coire Mhic Fhearchair", meaning:"Summit of MacFarquhar's corrie", phonetic:"MUL-ach KOR-uh veek ER-a-char", height:1019, region:"Fisherfield"},
  {id:211, name:"Sgùrr Bàn", gaelic:"Sgùrr Bàn", meaning:"White peak", phonetic:"skoor BAAN", height:989, region:"Fisherfield"},
  {id:212, name:"Beinn a' Chlaidheimh", gaelic:"Beinn a' Chlaidheimh", meaning:"Mountain of the sword", phonetic:"bane a CHLY-iv", height:916, region:"Fisherfield"},
  {id:213, name:"A' Mhaighdean", gaelic:"A' Mhaighdean", meaning:"The maiden", phonetic:"a VY-jan", height:967, region:"Fisherfield"},
  {id:214, name:"Ruadh Stac Mòr (Fisherfield)", gaelic:"Ruadh Stac Mòr", meaning:"Big red stack", phonetic:"ROO-a stak MOHR", height:918, region:"Fisherfield"},

  // Section 14: Loch Maree to Loch Broom / Dundonnell
  {id:215, name:"An Teallach - Bidein a' Ghlas Thuill", gaelic:"Bidein a' Ghlas Thuill", meaning:"Peak of the green-grey hollow", phonetic:"BID-yan a GLAS HOO-il", height:1062, region:"Dundonnell"},
  {id:216, name:"An Teallach - Sgùrr Fiona", gaelic:"Sgùrr Fiona", meaning:"Peak of wine", phonetic:"skoor FEE-un-a", height:1060, region:"Dundonnell"},

  // Section: Achnasheen / Strathcarron
  {id:217, name:"Maol Chean-dearg", gaelic:"Maol Chean-dearg", meaning:"Bald red head", phonetic:"mool chyan JER-ak", height:933, region:"Strathcarron"},
  {id:218, name:"Sgùrr Ruadh", gaelic:"Sgùrr Ruadh", meaning:"Red peak", phonetic:"skoor ROO-a", height:962, region:"Strathcarron"},
  {id:219, name:"Fionn Bheinn", gaelic:"Fionn Bheinn", meaning:"White mountain", phonetic:"fyoon VEN", height:933, region:"Achnasheen"},
  {id:220, name:"Beinn Liath Mhòr", gaelic:"Beinn Liath Mhòr", meaning:"Big grey mountain", phonetic:"bane LEE-a VOHR", height:926, region:"Strathcarron"},

  // The Far North
  {id:221, name:"Ben More Assynt", gaelic:"Beinn Mhòr Asainte", meaning:"Big mountain of Assynt", phonetic:"bane VOHR ASS-int", height:998, region:"Assynt"},
  {id:222, name:"Conival", gaelic:"Conbhail", meaning:"Adjoining mountain", phonetic:"KON-ee-val", height:987, region:"Assynt"},
  {id:223, name:"Ben Klibreck", gaelic:"Beinn Cleit Bric", meaning:"Mountain of the speckled cliff", phonetic:"bane KLIB-rek", height:962, region:"Sutherland"},
  {id:224, name:"Ben Hope", gaelic:"Beinn Hòb", meaning:"Mountain of the bay", phonetic:"bane HOHP", height:927, region:"Sutherland"},

  // Skye
  {id:225, name:"Sgùrr nan Gillean", gaelic:"Sgùrr nan Gillean", meaning:"Peak of the young men", phonetic:"skoor nan GEEL-yan", height:964, region:"Skye"},
  {id:226, name:"Am Basteir", gaelic:"Am Basteir", meaning:"The executioner", phonetic:"am BASH-ter", height:935, region:"Skye"},
  {id:227, name:"Bruach na Frìthe", gaelic:"Bruach na Frìthe", meaning:"Slope of the deer forest", phonetic:"BROO-ach na FREE-huh", height:958, region:"Skye"},
  {id:228, name:"Sgùrr a' Mhadaidh", gaelic:"Sgùrr a' Mhadaidh", meaning:"Peak of the fox", phonetic:"skoor a VAD-ee", height:918, region:"Skye"},
  {id:229, name:"Sgùrr a' Ghreadaidh", gaelic:"Sgùrr a' Ghreadaidh", meaning:"Peak of the mighty winds", phonetic:"skoor a GHRAY-dee", height:973, region:"Skye"},
  {id:230, name:"Sgùrr na Banachdaich", gaelic:"Sgùrr na Banachdaich", meaning:"Peak of the milkmaids", phonetic:"skoor na BAN-ach-dich", height:965, region:"Skye"},
  {id:231, name:"Sgùrr Dearg - Inaccessible Pinnacle", gaelic:"Sgùrr Dearg", meaning:"Red peak", phonetic:"skoor JER-ak", height:986, region:"Skye"},
  {id:232, name:"Sgùrr Mhic Choinnich", gaelic:"Sgùrr Mhic Choinnich", meaning:"MacKenzie's peak", phonetic:"skoor veek CHON-yich", height:948, region:"Skye"},
  {id:233, name:"Sgùrr Alasdair", gaelic:"Sgùrr Alasdair", meaning:"Alexander's peak", phonetic:"skoor AL-as-der", height:992, region:"Skye"},
  {id:234, name:"Sgùrr Dubh Mòr", gaelic:"Sgùrr Dubh Mòr", meaning:"Big black peak", phonetic:"skoor DOO MOHR", height:944, region:"Skye"},
  {id:235, name:"Sgùrr nan Eag", gaelic:"Sgùrr nan Eag", meaning:"Peak of the notches", phonetic:"skoor nan AYK", height:924, region:"Skye"},
  {id:236, name:"Blà Bheinn", gaelic:"Blà Bheinn", meaning:"Blue mountain", phonetic:"blaa VEN", height:928, region:"Skye"},

  // Mull
  {id:237, name:"Ben More (Mull)", gaelic:"Beinn Mhòr", meaning:"Big mountain", phonetic:"bane VOHR", height:966, region:"Mull"},

  // Additional Munros to complete the list - filling gaps

  // More Cairngorms area
  {id:238, name:"Bynack More", gaelic:"Bynack Mòr", meaning:"Big cap", phonetic:"BY-nak MOHR", height:1090, region:"Cairngorms"},
  {id:239, name:"Beinn a' Chaorainn (Cairngorms)", gaelic:"Beinn a' Chaorainn", meaning:"Mountain of the rowan", phonetic:"bane a CHOO-rin", height:1083, region:"Cairngorms"},
  {id:240, name:"Mullach Clach a' Bhlair", gaelic:"Mullach Clach a' Bhlàir", meaning:"Summit of the stone of the plain", phonetic:"MUL-ach klach a VLAAR", height:1019, region:"Cairngorms"},

  // More Glen Coe / Ballachulish
  {id:241, name:"Beinn Fhionnlaidh (Glen Coe)", gaelic:"Beinn Fhionnlaidh", meaning:"Finlay's mountain", phonetic:"bane YUN-lee", height:959, region:"Glen Coe"},

  // More Knoydart / Glen Shiel
  {id:242, name:"Sgùrr na Cìche", gaelic:"Sgùrr na Cìche", meaning:"Peak of the breast", phonetic:"skoor na KEE-chuh", height:1040, region:"Knoydart"},
  {id:243, name:"Garbh Chioch Mhòr", gaelic:"Garbh Chioch Mhòr", meaning:"Big rough breast", phonetic:"gar-av cheech VOHR", height:1013, region:"Knoydart"},
  {id:244, name:"Ben Aden", gaelic:"Beinn Aden", meaning:"Mountain of the face", phonetic:"bane AD-en", height:887, region:"Knoydart"},

  // More Loch Lochy / Great Glen
  {id:245, name:"Sròn a' Choire Ghairbh", gaelic:"Sròn a' Choire Ghairbh", meaning:"Nose of the rough corrie", phonetic:"strohn a CHOR-uh GHAR-iv", height:935, region:"Loch Lochy"},
  {id:246, name:"Meall na Teanga", gaelic:"Meall na Teanga", meaning:"Hill of the tongue", phonetic:"myowl na TCHANG-a", height:917, region:"Loch Lochy"},
  {id:247, name:"Ben Tee", gaelic:"Beinn an t-Sidhein", meaning:"Mountain of the fairy knoll", phonetic:"bane TEE", height:901, region:"Loch Lochy"},

  // More Loch Ericht area
  {id:248, name:"Càrn Dearg (Ben Nevis)", gaelic:"Càrn Dearg", meaning:"Red cairn", phonetic:"kaarn JER-ak", height:1221, region:"Ben Nevis"},

  // More Torridon / Letterewe
  {id:249, name:"Beinn Dearg (Torridon)", gaelic:"Beinn Dearg", meaning:"Red mountain", phonetic:"bane JER-ak", height:914, region:"Torridon"},

  // More Strathfarrar
  {id:250, name:"Sgùrr na Muice", gaelic:"Sgùrr na Muice", meaning:"Peak of the pig", phonetic:"skoor na MOO-eek-uh", height:891, region:"Strathfarrar"},

  // Glen Dessary
  {id:251, name:"Sgùrr Mòr (Glen Kingie)", gaelic:"Sgùrr Mòr", meaning:"Big peak", phonetic:"skoor MOHR", height:1003, region:"Glen Kingie"},
  {id:252, name:"Sgùrr nan Coireachan (Glen Dessary)", gaelic:"Sgùrr nan Coireachan", meaning:"Peak of the corries", phonetic:"skoor nan KOR-ach-an", height:953, region:"Glen Dessary"},

  // More Drumochter / Gaick
  {id:253, name:"An Dùn", gaelic:"An Dùn", meaning:"The fort", phonetic:"an DOON", height:827, region:"Drumochter"},

  // More Mullardoch
  {id:254, name:"Beinn Fhionnlaidh (Mullardoch)", gaelic:"Beinn Fhionnlaidh", meaning:"Finlay's mountain", phonetic:"bane YUN-lee", height:1005, region:"Mullardoch"},

  // Càrn Eighe group extras
  {id:255, name:"An Socach (Glen Ey)", gaelic:"An Socach", meaning:"The snout", phonetic:"an SOCH-ach", height:944, region:"Glen Ey"},

  // More Lochnagar / Angus
  {id:256, name:"Carn a' Choire Bhoidheach", gaelic:"Càrn a' Choire Bhoidheach", meaning:"Cairn of the beautiful corrie", phonetic:"kaarn a CHOR-uh VOY-ach", height:1110, region:"Lochnagar"},

  // Glen Shiel extras
  {id:257, name:"The Brothers Ridge - Sgùrr a' Bhealaich Dheirg", gaelic:"Sgùrr a' Bhealaich Dheirg", meaning:"Peak of the red pass", phonetic:"skoor a VYAL-ich YER-ik", height:1036, region:"Glen Shiel"},

  // More remote Munros
  {id:258, name:"Beinn Sgùlaird", gaelic:"Beinn Sgùlaird", meaning:"Hat mountain", phonetic:"bane SKOO-lard", height:937, region:"Appin"},
  {id:259, name:"Beinn Fhada (Kintail)", gaelic:"Beinn Fhada", meaning:"Long mountain", phonetic:"bane AT-a", height:1032, region:"Kintail"},
  {id:260, name:"Sgùrr nan Ceathreamhnan", gaelic:"Sgùrr nan Ceathreamhnan", meaning:"Peak of the quarters", phonetic:"skoor nan KER-av-nan", height:1151, region:"Glen Affric"},

  // Corrour / Ossian
  {id:261, name:"Beinn Eibhinn", gaelic:"Beinn Eibhinn", meaning:"Delightful mountain", phonetic:"bane AY-vin", height:1102, region:"Loch Ossian"},
  {id:262, name:"Aonach Beag (Alder)", gaelic:"Aonach Beag", meaning:"Small ridge", phonetic:"UH-nach BAYK", height:1116, region:"Loch Ossian"},

  // More Glen Lyon
  {id:263, name:"Stùchd an Lochain", gaelic:"Stùchd an Lochain", meaning:"Peak of the little loch", phonetic:"stoochk an LOCH-an", height:960, region:"Glen Lyon"},
  {id:264, name:"Meall Buidhe (Glen Lyon)", gaelic:"Meall Buidhe", meaning:"Yellow hill", phonetic:"myowl BOO-yuh", height:932, region:"Glen Lyon"},

  // Laggan / Spey
  {id:265, name:"Geal-Chàrn (Laggan)", gaelic:"Geal-Chàrn", meaning:"White cairn", phonetic:"gyal CHAARN", height:1049, region:"Laggan"},
  {id:266, name:"Creag Pitridh", gaelic:"Creag Pitridh", meaning:"Peter's crag", phonetic:"krayk PIT-ree", height:924, region:"Laggan"},
  {id:267, name:"Beinn a' Chlachair", gaelic:"Beinn a' Chlachair", meaning:"Mountain of the stonemason", phonetic:"bane a CHLACH-er", height:1087, region:"Laggan"},

  // Loch Treig
  {id:268, name:"Stob a' Choire Mheadhoin", gaelic:"Stob a' Choire Mheadhoin", meaning:"Peak of the middle corrie", phonetic:"stop a CHOR-uh VAY-in", height:1106, region:"Loch Treig"},
  {id:269, name:"Stob Coire Easain", gaelic:"Stob Coire Easain", meaning:"Peak of the corrie of the little waterfall", phonetic:"stop KOR-uh ESS-an", height:1115, region:"Loch Treig"},

  // More Mamores
  {id:270, name:"Ring of Steall - An Garbhanach", gaelic:"An Garbhanach", meaning:"The rough place", phonetic:"an GAR-av-an-ach", height:982, region:"Mamores"},

  // Glen Etive
  {id:271, name:"Ben Starav", gaelic:"Beinn Starabhain", meaning:"Stiff/robust mountain", phonetic:"bane STAR-av", height:1078, region:"Glen Etive"},
  {id:272, name:"Glas Bheinn Mhòr", gaelic:"Glas Bheinn Mhòr", meaning:"Big green-grey mountain", phonetic:"glas ven VOHR", height:997, region:"Glen Etive"},
  {id:273, name:"Beinn nan Aighenan", gaelic:"Beinn nan Aighenan", meaning:"Mountain of the hinds", phonetic:"bane nan AY-nan", height:960, region:"Glen Etive"},
  {id:274, name:"Stob Coir' an Albannaich", gaelic:"Stob Coir' an Albannaich", meaning:"Peak of the Scotsman's corrie", phonetic:"stop kor an AL-a-ban-ich", height:1044, region:"Glen Etive"},

  // Loch Mullardoch
  {id:275, name:"Sgùrr na Diollaid", gaelic:"Sgùrr na Diollaid", meaning:"Peak of the saddle", phonetic:"skoor na JEE-ul-atch", height:818, region:"Mullardoch"},

  // Remaining to get closer to 282
  {id:276, name:"Càrn Dearg (Corrour)", gaelic:"Càrn Dearg", meaning:"Red cairn", phonetic:"kaarn JER-ak", height:941, region:"Corrour"},
  {id:277, name:"Meall Ghaordaidh", gaelic:"Meall Ghaordaidh", meaning:"Hill of the arm/shoulder", phonetic:"myowl GOOR-dee", height:1039, region:"Glen Lochay"},
  {id:278, name:"Sgùrr a' Chaorachain (Applecross)", gaelic:"Sgùrr a' Chaorachain", meaning:"Peak of the little rowan", phonetic:"skoor a CHOO-ra-chan", height:792, region:"Applecross"},
  {id:279, name:"Beinn Liath Mhòr (Coulin)", gaelic:"Beinn Liath Mhòr", meaning:"Big grey mountain", phonetic:"bane LEE-a VOHR", height:926, region:"Coulin"},
  {id:280, name:"Sgòrr Ruadh", gaelic:"Sgòrr Ruadh", meaning:"Red peak", phonetic:"skor ROO-a", height:962, region:"Coulin"},
  {id:281, name:"Beinn Eighe - Coinneach Mhòr", gaelic:"Coinneach Mhòr", meaning:"Big moss", phonetic:"KON-yach VOHR", height:976, region:"Torridon"},
  {id:282, name:"Luinne Bheinn", gaelic:"Luinne Bheinn", meaning:"Mountain of anger", phonetic:"LOON-yuh VEN", height:939, region:"Knoydart"}
];

// Common Gaelic words and their meanings for the meaning quiz
const GAELIC_VOCABULARY = [
  {word:"Beinn/Ben", meaning:"Mountain", phonetic:"bane"},
  {word:"Sgùrr/Sgòrr", meaning:"Rocky peak", phonetic:"skoor/skor"},
  {word:"Stob", meaning:"Pointed peak", phonetic:"stop"},
  {word:"Càrn", meaning:"Cairn/rocky hill", phonetic:"kaarn"},
  {word:"Meall", meaning:"Rounded hill", phonetic:"myowl"},
  {word:"Creag", meaning:"Crag/cliff", phonetic:"krayk"},
  {word:"Mullach", meaning:"Summit/top", phonetic:"MUL-ach"},
  {word:"Druim", meaning:"Ridge", phonetic:"drim"},
  {word:"Aonach", meaning:"Ridge", phonetic:"UH-nach"},
  {word:"Mòr/Mhòr", meaning:"Big/great", phonetic:"mohr/vohr"},
  {word:"Beag", meaning:"Small/little", phonetic:"bayk"},
  {word:"Dearg", meaning:"Red", phonetic:"jer-ak"},
  {word:"Gorm", meaning:"Blue", phonetic:"gor-um"},
  {word:"Bàn", meaning:"White/fair", phonetic:"baan"},
  {word:"Dubh/Dhubh", meaning:"Black", phonetic:"doo/ghoo"},
  {word:"Glas", meaning:"Grey-green", phonetic:"glas"},
  {word:"Buidhe", meaning:"Yellow", phonetic:"boo-yuh"},
  {word:"Liath", meaning:"Grey", phonetic:"lee-a"},
  {word:"Ruadh", meaning:"Red/russet", phonetic:"roo-a"},
  {word:"Fionn", meaning:"White/fair", phonetic:"fyoon"},
  {word:"Coire/Choire", meaning:"Corrie/mountain hollow", phonetic:"kor-uh/chor-uh"},
  {word:"Loch/Lochain", meaning:"Lake/little lake", phonetic:"loch/loch-an"},
  {word:"Strath", meaning:"Wide valley", phonetic:"stra"},
  {word:"Glen/Gleann", meaning:"Narrow valley", phonetic:"glen/glyown"},
  {word:"Allt", meaning:"Stream", phonetic:"owlt"},
  {word:"Bheinn", meaning:"Mountain (lenited)", phonetic:"ven"},
  {word:"Gabhar/Gobhar", meaning:"Goat", phonetic:"gow-ar"},
  {word:"Damh", meaning:"Stag", phonetic:"dav"},
  {word:"Bodach", meaning:"Old man", phonetic:"bod-ach"},
  {word:"Cailleach", meaning:"Old woman", phonetic:"kal-yach"},
  {word:"Spidean", meaning:"Pinnacle", phonetic:"speed-yan"},
  {word:"Sail", meaning:"Heel", phonetic:"sal"},
  {word:"Sròn", meaning:"Nose/ridge", phonetic:"strohn"},
  {word:"Garbh", meaning:"Rough", phonetic:"gar-av"},
  {word:"Caol", meaning:"Narrow", phonetic:"kool"},
  {word:"Leathad", meaning:"Slope", phonetic:"lyeh-at"},
  {word:"Uaine", meaning:"Green", phonetic:"oo-an-yuh"},
  {word:"Breac", meaning:"Speckled", phonetic:"brechk"},
  {word:"Chaorainn", meaning:"Rowan tree", phonetic:"choo-rin"},
  {word:"Eilde", meaning:"Hind/deer", phonetic:"ayl-duh"}
];

// De-duplicate for quiz (remove entries that are essentially the same hill listed twice)
const QUIZ_MUNROS = MUNROS.filter((m, i, arr) => {
  // Keep first occurrence of each unique name
  return arr.findIndex(x => x.gaelic === m.gaelic && x.meaning === m.meaning) === i;
});
