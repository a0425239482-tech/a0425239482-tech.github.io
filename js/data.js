// 南投景點、美食、推薦行程與旅行實用資料庫
const NANTOU_DATA = {
  regions: [
    { id: 'all', name: '全部區域' },
    { id: 'sunmoonlake', name: '日月潭 / 魚池' },
    { id: 'cingjing', name: '清境 / 仁愛' },
    { id: 'hehuanshan', name: '合歡山 / 奧萬大' },
    { id: 'puli', name: '埔里市區' },
    { id: 'xitou', name: '溪頭 / 杉林溪 / 鹿谷' },
    { id: 'jiji', name: '集集 / 車埕 / 水里' }
  ],
  categories: [
    { id: 'all', name: '全部類別', icon: '🌟' },
    { id: 'nature', name: '湖光山色', icon: '🌲' },
    { id: 'food', name: '在地美食', icon: '🍜' },
    { id: 'photo', name: '網美打卡', icon: '📸' },
    { id: 'family', name: '親子休閒', icon: '🐑' },
    { id: 'hiking', name: '步道登山', icon: '🥾' },
    { id: 'culture', name: '人文手作', icon: '🍵' }
  ],
  spots: [
    {
      id: 'sml-bikeway',
      name: '日月潭水上自行車道',
      region: 'sunmoonlake',
      category: 'nature',
      tags: ['CNN評選全球最美', '租單車', '向山遊客中心'],
      rating: 4.8,
      stayMinutes: 120,
      costEstimate: 200,
      coordinates: [23.8522, 120.9015],
      address: '南投縣魚池鄉中山路599號',
      openHours: '全天開放（租車店 08:00-17:30）',
      description: '架空於湖面上的夢幻自行車道，沿途經過永結同心橋、向山落羽松、水社壩，湖光山色倒影如詩如畫。',
      tips: '建議清晨或傍晚騎乘，避開正午豔陽，向山遊客中心清水模建築為極佳拍照點。',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'sml-cablecar',
      name: '日月潭纜車 & 伊達邵老街',
      region: 'sunmoonlake',
      category: 'food',
      tags: ['俯瞰全潭', '原住民美食', '紅茶蛋捲'],
      rating: 4.7,
      stayMinutes: 150,
      costEstimate: 350,
      coordinates: [23.8495, 120.9298],
      address: '南投縣魚池鄉中正路102號',
      openHours: '10:00 - 16:00 (假日 09:30 - 16:30)',
      description: '搭乘透明水晶車廂鳥瞰米其林三星級湖景，下山順遊伊達邵老街品嚐山豬肉香腸、總統魚酥捲、台茶18號紅玉紅茶。',
      tips: '購買纜車+遊湖船套票最划算；伊達邵老街飯飯雞翅與豆干刈包必吃！',
      image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cingjing-farm',
      name: '清境農場青青草原',
      region: 'cingjing',
      category: 'family',
      tags: ['綿羊秀', '馬術秀', '高空觀景步道'],
      rating: 4.8,
      stayMinutes: 180,
      costEstimate: 200,
      coordinates: [24.0583, 121.1628],
      address: '南投縣仁愛鄉仁和路170號',
      openHours: '08:00 - 17:00',
      description: '台灣的小瑞士，綿延無際的翠綠高山草原，可愛的柯麗黛綿羊成群結隊穿梭，搭配歐式城堡建築宛如置身歐洲。',
      tips: '綿羊秀假日 09:30/14:30 各一場；高海拔日夜溫差大，記得洋蔥式穿搭與防曬。',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cingjing-skywalk',
      name: '清境高空觀景步道',
      region: 'cingjing',
      category: 'nature',
      tags: ['全台最高步道', '無障礙設計', '群山環繞'],
      rating: 4.6,
      stayMinutes: 90,
      costEstimate: 50,
      coordinates: [24.0538, 121.1575],
      address: '南投縣仁愛鄉仁和路186-1號',
      openHours: '08:00 - 16:30',
      description: '海拔約1700~2000公尺，全長約1.68公里，遠眺中央山脈奇萊山與合歡群峰壯麗山陵線。',
      tips: '建議從蝴蝶園端往青青草原端慢走，拍照順光且視野開闊。',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'hehuanshan-wuling',
      name: '合歡山武嶺 & 主峰步道',
      region: 'hehuanshan',
      category: 'hiking',
      tags: ['台灣公路最高點', '暗空公園觀星', '新手百岳'],
      rating: 4.9,
      stayMinutes: 150,
      costEstimate: 0,
      coordinates: [24.1371, 121.2758],
      address: '南投縣仁愛鄉台14甲線31.5K',
      openHours: '24小時開放（注意夜間管制與天候）',
      description: '海拔3275公尺的武嶺是台灣公路之巔！合歡主峰步道坡度和緩，沿途視野遼闊，是欣賞雲海、銀河星空與高山杜鵑的聖地。',
      tips: '注意高山症預防，山上氣溫通常比平地低15度以上，需備禦寒衣物與雨具。',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'aowanda',
      name: '奧萬大國家森林遊樂區',
      region: 'hehuanshan',
      category: 'nature',
      tags: ['楓葉故鄉', '奧萬大吊橋', '瀑布芬多精'],
      rating: 4.6,
      stayMinutes: 200,
      costEstimate: 200,
      coordinates: [23.9535, 121.1793],
      address: '南投縣仁愛鄉親愛村大安路153號',
      openHours: '08:00 - 17:00',
      description: '秋冬賞楓第一首選，園區擁有壯觀的奧萬大吊橋、飛瀑森林與雙瀑，春夏亦有滿山綠意與豐富鳥類生態。',
      tips: '秋冬賞楓旺季需提早出發避開車潮；步行至吊橋來回約需2.5小時，請穿著舒適健走鞋。',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'xitou-forest',
      name: '溪頭自然教育園區 & 大學池',
      region: 'xitou',
      category: 'nature',
      tags: ['孟宗竹林', '空中走廊', '森林療癒'],
      rating: 4.7,
      stayMinutes: 240,
      costEstimate: 220,
      coordinates: [23.6738, 120.7967],
      address: '南投縣鹿谷鄉森林巷9號',
      openHours: '07:00 - 17:00',
      description: '三面環山的避暑勝地，擁有高聳筆直的柳杉林、神木、拱型竹造大學池與距地面約22公尺的空中走廊。',
      tips: '建議早晨入園享受最高負離子與芬多精，沿途有野生松鼠與鳥類出沒。',
      image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'sunlinksea',
      name: '杉林溪森林生態渡假園區',
      region: 'xitou',
      category: 'nature',
      tags: ['松瀧岩瀑布', '黃金水杉林', '繡球花季'],
      rating: 4.8,
      stayMinutes: 240,
      costEstimate: 300,
      coordinates: [23.6307, 120.7938],
      address: '南投縣竹山鎮大鞍里溪山路6號',
      openHours: '07:00 - 21:00',
      description: '四季皆有不同風貌的高山生態仙境，松瀧岩瀑布氣勢磅礡，九九吊橋宛若世外桃源，秋冬水杉染金更是如夢似幻。',
      tips: '園區內有接駁車可搭乘至松瀧岩瀑布，節省體力並可慢慢健行下山。',
      image: 'https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'monster-village',
      name: '妖怪森林渡假村 (溪頭妖怪村)',
      region: 'xitou',
      category: 'photo',
      tags: ['日式鳥居', '枯麻八豆', '咬人貓麵包'],
      rating: 4.3,
      stayMinutes: 90,
      costEstimate: 100,
      coordinates: [23.6739, 120.7979],
      address: '南投縣鹿谷鄉興產路2-3號',
      openHours: '全天開放（商圈約 10:00 - 19:00）',
      description: '充滿濃厚日式風情與童趣傳奇的文創商圈，紅色鳥居、懸掛燈籠、特色木屋與各種萌趣妖怪雕塑。',
      tips: '久保田烘焙坊「咬人貓麵包」每日限量出爐，想買建議先看好出爐時間排隊！',
      image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'puli-conas',
      name: 'Cona\'s 妮娜巧克力夢想城堡',
      region: 'puli',
      category: 'photo',
      tags: ['霍格華茲風', '歐洲古堡', '免費宮廷服體驗'],
      rating: 4.6,
      stayMinutes: 100,
      costEstimate: 200,
      coordinates: [23.9463, 120.9238],
      address: '南投縣埔里鎮桃米里桃米巷32號',
      openHours: '10:00 - 17:30',
      description: '宛如走進哈利波特霍格華茲魔法城堡！古典歐式巴洛克建築，提供免費宮廷禮服變裝拍照與世界金牌手工巧克力試吃。',
      tips: '門票可折抵部分消費與DIY課程，城堡外花園拍照非常出片。',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'puli-paper-dome',
      name: '桃米生態村 & 紙教堂 Paper Dome',
      region: 'puli',
      category: 'culture',
      tags: ['綠色生態', '紙管建築', '螢火蟲季'],
      rating: 4.4,
      stayMinutes: 90,
      costEstimate: 50,
      coordinates: [23.9419, 120.9272],
      address: '南投縣埔里鎮桃米巷52-12號',
      openHours: '09:30 - 17:30 (每週三公休)',
      description: '由58根紙管構築而成的溫暖教堂，象徵災後重生與社區營造，周邊生態池荷花盛開，夏夜更可預約夜間賞蛙賞螢。',
      tips: '傍晚點燈後的紙教堂水中倒影十分浪漫，適合順路品嚐桃米在地野菜料理。',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'puli-hujishan',
      name: '虎頭山飛行場 & 埔里夜景',
      region: 'puli',
      category: 'photo',
      tags: ['飛行傘體驗', '360度盆地全景', '百萬夕陽夜景'],
      rating: 4.7,
      stayMinutes: 80,
      costEstimate: 0,
      coordinates: [23.9712, 120.9856],
      address: '南投縣埔里鎮中山路一段433巷100-1號',
      openHours: '24小時開放',
      description: '南投最知名的飛行傘起飛場地，居高臨下俯瞰整個埔里盆地，黃昏時夕陽染紅天際，入夜後萬家燈火璀璨動人。',
      tips: '山頂風大，傍晚前往記得帶薄外套，有景觀咖啡廳可坐下來喝茶賞景。',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'puli-food-18c',
      name: 'Feeling18 (18度C巧克力工房)',
      region: 'puli',
      category: 'food',
      tags: ['義式手工冰淇淋', '生吐司', '奉茶奉咖啡'],
      rating: 4.7,
      stayMinutes: 60,
      costEstimate: 150,
      coordinates: [23.9634, 120.9751],
      address: '南投縣埔里鎮慈恩街20號',
      openHours: '10:00 - 19:00',
      description: '埔里必訪人氣名店！除了招牌生巧克力，義式Gelato冰淇淋多達數十種天然口味，還有排隊秒殺的香軟生吐司。',
      tips: '現場提供免費冷泡茶或現煮咖啡，可在休息區邊品嚐冰淇淋邊享受午後時光。',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'jiji-station',
      name: '集集火車站 & 綠色隧道',
      region: 'jiji',
      category: 'culture',
      tags: ['百年檜木古蹟', '樟樹綠隧單車', '鐵道懷舊'],
      rating: 4.5,
      stayMinutes: 120,
      costEstimate: 100,
      coordinates: [23.8294, 120.7844],
      address: '南投縣集集鎮民生路75號',
      openHours: '全天開放',
      description: '建於1933年的純檜木日式老車站，周邊綠意盎然的樟樹綠色隧道全長4.5公里，騎乘單車穿梭其間微風徐徐極為舒暢。',
      tips: '站前可租借自行車或電動車；順道品嚐集集在地名產「香蕉酥」與「香蕉蛋捲」。',
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'checheng-wood',
      name: '車埕木業展示館 & 車埕貯木池',
      region: 'jiji',
      category: 'culture',
      tags: ['最後的火車站', '水上茶屋', '木工DIY'],
      rating: 4.7,
      stayMinutes: 150,
      costEstimate: 150,
      coordinates: [23.8329, 120.8661],
      address: '南投縣水里鄉民權巷110-2號',
      openHours: '09:00 - 17:30',
      description: '集集支線鐵道的終點站，群山環抱被譽為「最美麗的秘密小鎮」。綠波粼粼的貯木池環湖步道楓樹落羽松倒映，日式木屋茶館氛圍極佳。',
      tips: '推薦在「隱茶 STEAM」池畔茶館坐下喝杯高山烏龍；並體驗親手製作木工小板凳或鐵道便當盒。',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'lugu-tea-garden',
      name: '鹿谷大崙山銀杏森林 & 茶園雲海',
      region: 'xitou',
      category: 'nature',
      tags: ['東南亞最大銀杏林', '高山烏龍茶', '雲海琉璃光'],
      rating: 4.7,
      stayMinutes: 120,
      costEstimate: 150,
      coordinates: [23.6821, 120.7634],
      address: '南投縣鹿谷鄉羊彎巷800-1號',
      openHours: '09:00 - 15:00 (天黑前建議下山)',
      description: '海拔1500公尺的大崙山茶園，梯田茶園與銀杏樹交織，秋天金黃一片，午後常有壯麗雲海湧現，視野極其震撼。',
      tips: '山路較窄會車需慢行，建議中午前上山視野最佳，可享用銀杏野菜養生火鍋。',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // 預設經典行程範本
  presetPlans: [
    {
      id: 'plan-3d-classic',
      name: '日月潭+清境農場 經典山湖三日遊',
      badge: '熱門首選',
      daysCount: 3,
      theme: '湖光山色 × 歐風草原 × 埔里手作',
      perPersonBudget: 4800,
      totalRoomBudget: 9600,
      estimatedBudget: 4800,
      description: '第一次去南投的最佳路線！涵蓋日月潭環潭單車、清境綿羊秀、城堡巧克力手作與埔里在地美食。',
      days: [
        {
          dayNumber: 1,
          title: 'Day 1：抵達南投 → 埔里風情與城堡魔法',
          items: [
            { spotId: 'puli-conas', time: '10:30', note: '參觀妮娜巧克力城堡，換裝宮廷服拍照並品嚐金牌巧克力' },
            { spotId: 'puli-food-18c', time: '12:30', note: '午餐周邊美食 + 享用Feeling18手工義式冰淇淋與生吐司' },
            { spotId: 'puli-paper-dome', time: '14:30', note: '漫步桃米生態村與紙教堂，感受綠色永續生活' },
            { spotId: 'puli-hujishan', time: '16:45', note: '登上虎頭山欣賞埔里盆地夕陽與晚霞，夜宿埔里或清境' }
          ]
        },
        {
          dayNumber: 2,
          title: 'Day 2：漫步雲端清境 → 羊咩咩高空步道',
          items: [
            { spotId: 'cingjing-farm', time: '09:00', note: '青青草原與綿羊親密互動，觀看精彩羊毛剪毛秀與馬術表演' },
            { spotId: 'cingjing-skywalk', time: '13:30', note: '走在海拔近2000公尺高空景觀步道，飽覽中央山脈連峰' },
            { spotId: 'hehuanshan-wuling', time: '16:00', note: '順遊公路最高點武嶺，欣賞壯麗雲海與合歡山夕照，夜間觀星' }
          ]
        },
        {
          dayNumber: 3,
          title: 'Day 3：世界級日月潭湖畔單車＆老街巡禮',
          items: [
            { spotId: 'sml-bikeway', time: '08:30', note: '清晨自向山遊客中心出發，騎乘CNN最美水上自行車道' },
            { spotId: 'sml-cablecar', time: '11:30', note: '搭乘日月潭纜車俯瞰湖景，於伊達邵老街大啖山豬肉酥捲美食' }
          ]
        }
      ]
    },
    {
      id: 'plan-2d-forest',
      name: '溪頭+車埕 森林芬多精慢活二日遊',
      badge: '養生療癒',
      daysCount: 2,
      theme: '千年神木 × 茶香梯田 × 鐵道懷舊',
      perPersonBudget: 2800,
      totalRoomBudget: 5600,
      estimatedBudget: 2800,
      description: '大口呼吸芬多精！適合放慢腳步、享受山林微風、漫遊古老鐵道小鎮與茶園品茗。',
      days: [
        {
          dayNumber: 1,
          title: 'Day 1：溪頭森林浴 → 日式妖怪村探險',
          items: [
            { spotId: 'xitou-forest', time: '09:30', note: '漫步柳杉林海、走訪大學池與22公尺空中走廊大口深呼吸' },
            { spotId: 'monster-village', time: '14:30', note: '參觀妖怪村日式造景，品嚐剛出爐熱騰騰咬人貓麵包' },
            { spotId: 'lugu-tea-garden', time: '16:30', note: '登上大崙山觀景台眺望銀杏茶園雲海，品嚐在地高山烏龍茶' }
          ]
        },
        {
          dayNumber: 2,
          title: 'Day 2：鐵道慢時光 → 車埕木業懷舊風情',
          items: [
            { spotId: 'jiji-station', time: '09:30', note: '走訪八十年歷史檜木集集車站，綠色隧道騎單車' },
            { spotId: 'checheng-wood', time: '13:00', note: '漫遊車埕貯木池水上茶屋、體驗手作木工與木桶鐵道便當' }
          ]
        }
      ]
    },
    {
      id: 'plan-2d-starry',
      name: '合歡山百岳星空 × 杉林溪秘境二日遊',
      badge: '健行攝影',
      daysCount: 2,
      theme: '暗空公園銀河 × 雲海日出 × 壯麗瀑布',
      perPersonBudget: 3200,
      totalRoomBudget: 6400,
      estimatedBudget: 3200,
      description: '專為喜愛大自然與戶外攝影者打造，征服入門百岳合歡山、沉浸於全亞洲首座暗空公園星空。',
      days: [
        {
          dayNumber: 1,
          title: 'Day 1：直上雲端百岳 → 武嶺夕陽星河',
          items: [
            { spotId: 'cingjing-skywalk', time: '10:30', note: '清境高空步道暖身適應高海拔氣壓' },
            { spotId: 'hehuanshan-wuling', time: '14:00', note: '挑戰合歡山主峰步道，打卡武嶺標誌，夜宿松雪樓或清境觀賞滿天銀河' }
          ]
        },
        {
          dayNumber: 2,
          title: 'Day 2：杉林溪仙境瀑布芬多精',
          items: [
            { spotId: 'sunlinksea', time: '09:30', note: '造訪松瀧岩瀑布、九九吊橋，沉浸於負離子與高山綠意' },
            { spotId: 'lugu-tea-garden', time: '14:30', note: '大崙山銀杏林下午茶，帶著高山茶香踏上歸途' }
          ]
        }
      ]
    }
  ],

  // 行李準備必備清單
  packingList: [
    { category: '重要證件與金錢', items: ['身分證/健保卡', '駕照（如租車/租機車）', '現金（山區部分攤商只收現金）', '悠遊卡/一卡通'] },
    { category: '衣物與高山保暖', items: ['防風保暖外套（合歡山/清境溫差大）', '洋蔥式長袖內搭', '輕便好走防滑健行鞋', '遮陽帽 & 太陽眼鏡', '便攜輕便雨衣/折疊傘'] },
    { category: '個人藥品與防護', items: ['高山症備用藥/暈車藥（山路蜿蜒）', '防蚊液（小黑蚊防護）', '防曬乳與護唇膏', '個人常備處方藥'] },
    { category: '電子裝備與配件', items: ['行動電源 & 充電線', '相機/腳架（拍夜景與銀河）', '隨身水壺/保溫瓶'] }
  ],

  // 天氣與海拔指南
  weatherGuides: [
    { region: '日月潭 (海拔 748m)', tempRange: '18°C ~ 28°C', note: '氣候宜人，早晚湖畔有微風，建議薄外套與防曬。' },
    { region: '清境農場 (海拔 1750m)', tempRange: '12°C ~ 22°C', note: '比平地低約8~10度，紫外線強烈，必備防曬與風衣。' },
    { region: '合歡山武嶺 (海拔 3275m)', tempRange: '3°C ~ 14°C', note: '極高海拔，比平地低約15~18度，全年需厚保暖外套、毛帽手套。' },
    { region: '溪頭 / 鹿谷 (海拔 1150m)', tempRange: '15°C ~ 24°C', note: '山區午後易起霧或短暫陣雨，必備雨具與抓地力佳的鞋子。' }
  ],

  // 交通攻略小提醒
  trafficTips: [
    {
      title: '🚌 台灣好行觀光公車推薦',
      content: '從台中高鐵站出發可搭乘「日月潭線」、「清境線」或「溪頭線」，班次密集且免去山路駕駛疲勞，非常適合無車自由行族群。'
    },
    {
      title: '🚗 自駕山路行車叮嚀',
      content: '台14甲線（合歡山公路）假日易塞車，建議清晨07:00前出發；山路會車請遵循「上坡車先行」，並善用低速檔引擎煞車下坡。'
    },
    {
      title: '🦟 預防小黑蚊小秘訣',
      content: '南投低海拔竹林與草地小黑蚊較多，建議穿著淺色長袖長褲，並選用含有檸檬桉油（PMD）或派卡瑞丁成分的防蚊液。'
    }
  ]
};
