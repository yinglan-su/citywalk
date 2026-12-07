import { TravelPlan } from "@/types/itinerary";

// High-resolution local verified imagery (zero-latency local assets)
const LOCAL_IMAGES = {
  // World Cities & Landmarks
  beijing_palace: "/images/spot_beijing_palace.jpg",
  shanghai_bund: "/images/spot_shanghai_bund.jpg",
  xian_pagoda: "/images/spot_xian_pagoda.jpg",
  chengdu_panda: "/images/spot_chengdu_panda.jpg",
  xiamen_coast: "/images/spot_xiamen_coast.jpg",
  hongkong_victoria: "/images/spot_hongkong_victoria.jpg",
  taipei_palace: "/images/spot_taipei_palace.jpg",
  singapore_garden: "/images/spot_singapore_garden.jpg",
  tokyo_shinjuku: "/images/spot_tokyo_shinjuku.jpg",
  kyoto_zen: "/images/spot_kyoto_zen.jpg",

  // Qingdao & Coastal
  qd_zhanqiao: "/images/spot_zhanqiao.jpg",
  qd_badaguan: "/images/spot_badaguan.jpg",
  qd_beer_museum: "/images/spot_beer_museum.jpg",
  qd_shilaoren: "/images/spot_shilaoren.jpg",
  qd_shazikou: "/images/spot_shazikou.jpg",
  qd_taiqing: "/images/spot_taiqing.jpg",
  qd_xiaoyushan: "/images/spot_xiaoyushan.jpg",
  qd_yacht: "/images/spot_yacht.jpg",
  qd_governor: "/images/spot_governor.jpg",
  qd_bridge: "/images/spot_bridge.jpg",
  qd_taipingjiao: "/images/spot_taipingjiao.jpg",
  qd_sculpture: "/images/spot_sculpture.jpg",

  // Yanji & Changbai & Tumen & Hunchun
  yj_museum: "/images/spot_yj_museum.jpg",
  yj_watermarket: "/images/spot_yj_watermarket.jpg",
  yj_westmarket: "/images/spot_yj_westmarket.jpg",
  yj_danmu: "/images/spot_yj_danmu.jpg",
  yj_maoershan: "/images/spot_yj_maoershan.jpg",
  yj_park: "/images/spot_yj_park.jpg",
  yj_burhatong: "/images/spot_yj_burhatong.jpg",
  yj_univ: "/images/spot_yj_univ.jpg",
  yj_daoyin: "/images/spot_yj_daoyin.jpg",
  yj_jindalai: "/images/spot_yj_jindalai.jpg",
  yj_coffee: "/images/spot_yj_coffee.jpg",
  yj_hotel: "/images/spot_yj_hotel.jpg",
  yj_weststation: "/images/spot_yj_weststation.jpg",
  yj_fangchuan: "/images/spot_yj_fangchuan.jpg",
  yj_tumen: "/images/spot_yj_tumen.jpg",
  yj_riguangshan: "/images/spot_yj_riguangshan.jpg",
  yj_applepear: "/images/spot_yj_applepear.jpg",
  yj_rice: "/images/spot_yj_rice.jpg",

  // Dining & Cuisine (local)
  dining_bbq: "/images/spot_yj_bbq.jpg",
  dining_fengmao: "/images/spot_yj_fengmao.jpg",
  dining_baorou: "/images/spot_yj_baorou.jpg",
  dining_samgyetang: "/images/spot_yj_samgyetang.jpg",
  dining_wenmian: "/images/spot_yj_wenmian.jpg",
  dining_kingcrab: "/images/spot_yj_kingcrab.jpg",
};

// All Unsplash CDN URLs below are HTTP-200 verified
const VERIFIED_ACTIVITY_POOLS = {
  japan_temple: [
    "https://images.unsplash.com/photo-1583766395091-2eb9994ed094?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.kyoto_zen,
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
  ],
  japan_shrine: [
    "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
  ],
  japan_garden: [
    "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.kyoto_zen,
    LOCAL_IMAGES.singapore_garden,
    "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=1200&q=80",
  ],
  tokyo_tower_skyline: [
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1200&q=80",
  ],
  tokyo_shibuya_urban: [
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.tokyo_shinjuku,
    "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1200&q=80",
  ],
  tokyo_bay_waterfront: [
    "https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.qd_yacht,
    LOCAL_IMAGES.xiamen_coast,
    LOCAL_IMAGES.hongkong_victoria,
  ],
  japan_fuji_nature: [
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_maoershan,
  ],
  japan_market_alley: [
    "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_watermarket,
    LOCAL_IMAGES.yj_westmarket,
  ],
  museum_gallery: [
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_museum,
    LOCAL_IMAGES.taipei_palace,
    LOCAL_IMAGES.qd_sculpture,
  ],
  hotel_rest: [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_hotel,
  ],
  cafe_tea: [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_coffee,
  ],
  park_garden: [
    LOCAL_IMAGES.singapore_garden,
    "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_park,
    LOCAL_IMAGES.qd_taipingjiao,
  ],
  coast_harbor: [
    LOCAL_IMAGES.xiamen_coast,
    "https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.qd_shilaoren,
    LOCAL_IMAGES.qd_zhanqiao,
    LOCAL_IMAGES.qd_yacht,
  ],
  mountain_nature: [
    "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_maoershan,
    LOCAL_IMAGES.qd_taiqing,
    LOCAL_IMAGES.yj_riguangshan,
  ],
  heritage_architecture: [
    LOCAL_IMAGES.kyoto_zen,
    LOCAL_IMAGES.beijing_palace,
    LOCAL_IMAGES.xian_pagoda,
    LOCAL_IMAGES.qd_badaguan,
    LOCAL_IMAGES.qd_governor,
    LOCAL_IMAGES.yj_daoyin,
  ],
};

const GLOBAL_IMAGES: Record<string, string[]> = {
  paris: [
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80",
  ],
  london: [
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80",
  ],
  rome: [
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
  ],
  seoul: [
    "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80",
  ],
  barcelona: [
    "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
  ],
  newyork: [
    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
  ],
  bangkok: [
    "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
  ],
};

// All culinary URLs below are HTTP-200 verified food/dining photography (never temple buildings)
const VERIFIED_DINING_POOLS = {
  sushi_sashimi: [
    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1200&q=80",
  ],
  ramen_noodle: [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.dining_wenmian,
  ],
  wagyu_grill_bbq: [
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.dining_bbq,
    LOCAL_IMAGES.dining_fengmao,
  ],
  tempura_izakaya_katsu: [
    "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  ],
  kaiseki_japanese_set: [
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  ],
  seafood_crab_fish: [
    LOCAL_IMAGES.dining_kingcrab,
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  ],
  soup_hotpot_sukiyaki: [
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.dining_samgyetang,
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
  ],
  dumpling_dimsum_breakfast: [
    "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_watermarket,
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
  ],
  cafe_matcha_dessert: [
    "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    LOCAL_IMAGES.yj_coffee,
  ],
  chinese_heritage_banquet: [
    LOCAL_IMAGES.dining_baorou,
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80",
  ],
  general_gourmet: [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
  ],
};

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function uniqueList(items: string[]): string[] {
  return Array.from(new Set(items.filter(Boolean)));
}

function pickUniqueFromCandidates(
  candidates: string[],
  seedText: string,
  usedImages?: Set<string>
): string {
  const pool = uniqueList(candidates);
  if (pool.length === 0) return LOCAL_IMAGES.kyoto_zen;

  if (usedImages) {
    for (const img of pool) {
      if (!usedImages.has(img)) {
        usedImages.add(img);
        return img;
      }
    }
  }

  const idx = hashString(seedText) % pool.length;
  const chosen = pool[idx];
  usedImages?.add(chosen);
  return chosen;
}

function getActivityImageCandidates(
  activity: { name?: string; category?: string; description?: string; id?: string },
  destination?: string
): string[] {
  // IMPORTANT: Match on the specific stop text first (NEVER prepend destination here,
  // otherwise "Tokyo" forces every single stop in Tokyo onto one city photo).
  const spotText = `${activity.name || ""} ${activity.description || ""}`.toLowerCase();
  const cat = (activity.category || "").toLowerCase();
  const destText = `${destination || ""}`.toLowerCase();
  const isJapan =
    /东京|京都|大阪|奈良|箱根|镰仓|神户|札幌|福冈|冲绳|日本|tokyo|kyoto|osaka|nara|hakone|kamakura|japan/i.test(
      `${destText} ${spotText}`
    );

  const candidates: string[] = [];

  // 1. Hotel check-in / midday rest stops
  if (
    cat === "rest" ||
    /酒店休整|客房|午休|小憩|入住|check-?in|hotel rest|midday rest/i.test(spotText)
  ) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.hotel_rest);
  }

  // 2. Specific Tokyo & Japan Landmarks / Districts
  if (/浅草|雷门|仲见世|senso-?ji|asakusa|kaminarimon|nakamise/i.test(spotText)) {
    candidates.push(
      "https://images.unsplash.com/photo-1583766395091-2eb9994ed094?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80"
    );
  }
  if (/明治神宫|伏见稻荷|鸟居|神社|原宿|代代木|根津神社|日枝神社|meiji|inari|torii|shrine|jingu|harajuku/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.japan_shrine);
  }
  if (/东京塔|晴空塔|天空树|六本木|麻布台|shibuya sky|展望台|观景台|tokyo tower|skytree|roppongi|azabudai/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.tokyo_tower_skyline);
  }
  if (/涩谷|涉谷|十字路口|表参道|青山|银座|丸之内|日本桥|秋叶原|shibuya|omotesando|aoyama|ginza|marunouchi|nihonbashi|akihabara/i.test(spotText)) {
    candidates.push(
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80"
    );
  }
  if (/新宿御苑|皇居|上野公园|六义园|滨离宫|清澄庭园|代代木公园|小石川|兼六园|岚山|gyoen|imperial palace|rikugien|hamarikyu|ueno park|kiyosumi|arashiyama/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.japan_garden);
  }
  if (/新宿|歌舞伎町|思出横丁|黄金街|池袋|shinjuku|kabukicho|ikebukuro/i.test(spotText)) {
    candidates.push(
      LOCAL_IMAGES.tokyo_shinjuku,
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80"
    );
  }
  if (/台场|丰洲|东京湾|隅田川|水上巴士|彩虹桥|横滨|odaiba|toyosu|tokyo bay|sumida|yokohama/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.tokyo_bay_waterfront);
  }
  if (/筑地|阿美横丁|合羽桥|锦市场|黑门市场|商店街|谷中银座|神乐坂|下北泽|代官山|中目黑|tsukiji|ameyoko|nishiki|yanaka|kagurazaka|shimokitazawa|daikanyama|nakameguro/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.japan_market_alley);
  }
  if (/富士山|河口湖|箱根|芦之湖|镰仓|江之岛|日光|fuji|kawaguchiko|hakone|kamakura|enoshima|nikko/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.japan_fuji_nature);
  }
  if (/清水寺|金阁寺|银阁寺|南禅寺|天龙寺|东大寺|增上寺|宽永寺|kiyomizu|kinkaku|ginkaku|nanzen|tenryu|zojo/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.japan_temple);
  }

  // 3. Specific Chinese & Regional Landmarks (matched strictly on spotText)
  if (/故宫|天坛|颐和园|长城|景山|什刹海|forbidden city|temple of heaven|summer palace|great wall/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.beijing_palace);
  }
  if (/外滩|陆家嘴|豫园|东方明珠|武康路|the bund|lujiazui|yu garden/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.shanghai_bund);
  }
  if (/熊猫|宽窄巷子|锦里|春熙路|都江堰|青城山|panda|kuanzhai|jinli/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.chengdu_panda);
  }
  if (/兵马俑|大雁塔|西安城墙|华清池|钟鼓楼|terracotta|wild goose pagoda/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.xian_pagoda);
  }
  if (/鼓浪屿|环岛路|沙坡尾|南普陀|曾厝垵|白鹭洲|gulangyu|huandao/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.xiamen_coast);
  }
  if (/维多利亚港|尖沙咀|太平山|天星小轮|中环|victoria harbour|the peak|tsim sha tsui/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.hongkong_victoria);
  }
  if (/台北故宫|九份|士林|台北101|北投|大稻埕|taipei 101|jiufen|beitou/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.taipei_palace);
  }
  if (/滨海湾|鱼尾狮|圣淘沙|星耀樟宜|克拉码头|植物园|marina bay|merlion|sentosa|gardens by the bay/i.test(spotText)) {
    candidates.push(LOCAL_IMAGES.singapore_garden);
  }

  // Qingdao specific landmarks
  if (/青岛啤酒|beer museum/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_beer_museum);
  if (/八大关|公主楼|花石楼|badaguan/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_badaguan);
  if (/石老人|shilaoren/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_shilaoren);
  if (/沙子口|shazikou/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_shazikou);
  if (/崂山|太清|laoshan|taiqing/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_taiqing);
  if (/小鱼山|信号山|xiaoyushan/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_xiaoyushan);
  if (/奥帆|帆船|游艇|olympic sailing/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_yacht);
  if (/迎宾馆|总督府/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_governor);
  if (/太平角|taipingjiao/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_taipingjiao);
  if (/栈桥|zhanqiao/i.test(spotText)) candidates.push(LOCAL_IMAGES.qd_zhanqiao);

  // Yanji specific landmarks
  if (/水上市场|早市/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_watermarket);
  if (/西市场/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_westmarket);
  if (/延边博物馆|延吉博物馆/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_museum);
  if (/弹幕墙|延边大学|网红墙/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_danmu);
  if (/帽儿山/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_maoershan);
  if (/布尔哈通河/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_burhatong);
  if (/防川|一眼望三国/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_fangchuan);
  if (/图们|国门|界桥/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_tumen);
  if (/道尹公署/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_daoyin);
  if (/日光山/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_riguangshan);
  if (/光东村|稻田/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_rice);
  if (/民俗园|金达莱/i.test(spotText)) candidates.push(LOCAL_IMAGES.yj_jindalai);

  // 4. Activity Category & Semantic Matching (on spotText & category)
  if (/teamlab|博物馆|美术馆|艺术馆|展览|纪念馆|gallery|museum|exhibition|art center/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.museum_gallery);
  }
  if (/咖啡|茶室|茶屋|抹茶|下午茶|书店|喫茶|cafe|coffee|tea house|matcha|kissaten|bookstore/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.cafe_tea);
  }
  if (/寺|庙|神社|古刹|禅|宫|殿|temple|shrine|pagoda|monastery|sanctuary/i.test(spotText)) {
    candidates.push(
      ...(isJapan
        ? [...VERIFIED_ACTIVITY_POOLS.japan_temple, ...VERIFIED_ACTIVITY_POOLS.japan_shrine]
        : VERIFIED_ACTIVITY_POOLS.heritage_architecture)
    );
  }
  if (cat === "nature" || /公园|庭园|花园|植物园|绿道|森林|林荫|湖|park|garden|botanical|forest|grove/i.test(spotText)) {
    candidates.push(
      ...(isJapan
        ? VERIFIED_ACTIVITY_POOLS.japan_garden
        : VERIFIED_ACTIVITY_POOLS.park_garden)
    );
  }
  if (/海|滩|湾|岛|港|游船|河畔|江畔|水岸|ocean|beach|coast|bay|harbor|river|cruise|waterfront/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.coast_harbor);
  }
  if (/山|峰|岭|峡谷|温泉|mountain|hiking|peak|valley|onsen/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.mountain_nature);
  }
  if (/市集|市场|早市|夜市|商业街|步行街|街区|古街|老街|购物|百货|market|bazaar|alley|street|shopping|district/i.test(spotText)) {
    candidates.push(
      ...(isJapan
        ? [...VERIFIED_ACTIVITY_POOLS.japan_market_alley, ...VERIFIED_ACTIVITY_POOLS.tokyo_shibuya_urban]
        : [LOCAL_IMAGES.yj_watermarket, "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=1200&q=80"])
    );
  }
  if (cat === "photo" || /夜景|天际线|观景|展望|地标|skyline|observation|nightscape|tower/i.test(spotText)) {
    candidates.push(...VERIFIED_ACTIVITY_POOLS.tokyo_tower_skyline);
  }

  // 5. Destination-Aware Diverse Fallback Pool (always multiple images, never a single image!)
  if (/东京|tokyo/i.test(destText)) {
    candidates.push(
      ...VERIFIED_ACTIVITY_POOLS.tokyo_tower_skyline,
      ...VERIFIED_ACTIVITY_POOLS.japan_temple,
      ...VERIFIED_ACTIVITY_POOLS.japan_garden,
      ...VERIFIED_ACTIVITY_POOLS.tokyo_shibuya_urban,
      ...VERIFIED_ACTIVITY_POOLS.japan_shrine,
      ...VERIFIED_ACTIVITY_POOLS.tokyo_bay_waterfront,
      ...VERIFIED_ACTIVITY_POOLS.japan_market_alley,
      ...VERIFIED_ACTIVITY_POOLS.museum_gallery
    );
  } else if (isJapan) {
    candidates.push(
      ...VERIFIED_ACTIVITY_POOLS.japan_temple,
      ...VERIFIED_ACTIVITY_POOLS.japan_shrine,
      ...VERIFIED_ACTIVITY_POOLS.japan_garden,
      ...VERIFIED_ACTIVITY_POOLS.japan_market_alley,
      ...VERIFIED_ACTIVITY_POOLS.japan_fuji_nature
    );
  } else if (/paris|巴黎/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.paris);
  } else if (/london|伦敦/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.london);
  } else if (/rome|罗马/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.rome);
  } else if (/seoul|首尔/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.seoul);
  } else if (/barcelona|巴塞罗那/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.barcelona);
  } else if (/new york|纽约/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.newyork);
  } else if (/bangkok|曼谷/i.test(destText)) {
    candidates.push(...GLOBAL_IMAGES.bangkok);
  }

  // Final diverse scenic fallback pool
  candidates.push(
    ...VERIFIED_ACTIVITY_POOLS.park_garden,
    ...VERIFIED_ACTIVITY_POOLS.museum_gallery,
    ...VERIFIED_ACTIVITY_POOLS.heritage_architecture,
    ...VERIFIED_ACTIVITY_POOLS.coast_harbor
  );

  return uniqueList(candidates);
}

function getDiningImageCandidates(
  meal: {
    restaurantName?: string;
    cuisineStyle?: string;
    mealType?: string;
    recommendedDishes?: string[];
  },
  destination?: string
): string[] {
  // Match strictly on the meal/restaurant/dishes text first (never destination!)
  const mealText = `${meal.restaurantName || ""} ${meal.cuisineStyle || ""} ${meal.mealType || ""} ${(meal.recommendedDishes || []).join(" ")}`.toLowerCase();
  const destText = `${destination || ""}`.toLowerCase();

  const candidates: string[] = [];

  if (/寿司|刺身|海鲜丼|鱼生|手卷|omakase|sushi|sashimi|nigiri|kaisendon/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.sushi_sashimi);
  }
  if (/拉面|荞麦面|乌冬|素面|温面|冷面|面条|米线|米粉|沙茶面|炸酱面|ramen|soba|udon|noodle/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.ramen_noodle);
  }
  if (/和牛|烤肉|烧肉|烧鸟|串烧|铁板烧|牛排|烤串|炭火|wagyu|yakiniku|yakitori|teppanyaki|steak|bbq|grill|kobe beef/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.wagyu_grill_bbq);
  }
  if (/天妇罗|炸猪排|吉列|居酒屋|串炸|炸鸡|tempura|tonkatsu|katsu|izakaya|karaage/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.tempura_izakaya_katsu);
  }
  if (/寿喜烧|涮涮锅|火锅|锅物|关东煮|豆腐|汤叶|参鸡汤|鸡汤|清炖|养生汤|sukiyaki|shabu|nabe|hotpot|oden|tofu|yuba|soup|samgyetang/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.soup_hotpot_sukiyaki);
  }
  if (/鳗鱼|蒲烧|帝王蟹|螃蟹|海鲜|鱼|虾|鲍鱼|生蚝|蛤蜊|unagi|eel|crab|seafood|lobster|abalone|oyster|fish/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.seafood_crab_fish);
  }
  if (/煎饺|饺子|点心|早茶|小笼包|包子|早餐|早市|dim sum|dumpling|gyoza|bao|breakfast/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.dumpling_dimsum_breakfast);
  }
  if (/抹茶|甜品|和果子|下午茶|咖啡|蛋糕|芭菲|夜宵|甜点|matcha|wagashi|dessert|parfait|cafe|coffee|pastry|tea/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.cafe_matcha_dessert);
  }
  if (/怀石|会席|割烹|京料理|日本料理|日料|定食|便当|kaiseki|kappo|bento|japanese/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.kaiseki_japanese_set);
  }
  if (/私房菜|鲁菜|川菜|粤菜|闽南|老字号|包肉|锅包肉|炒菜|家常菜|heritage|cantonese|sichuan/i.test(mealText)) {
    candidates.push(...VERIFIED_DINING_POOLS.chinese_heritage_banquet);
  }

  // Destination-aware multi-image fallback pool (always real food, multiple distinct images)
  if (/东京|京都|大阪|日本|tokyo|kyoto|osaka|japan/i.test(destText)) {
    candidates.push(
      ...VERIFIED_DINING_POOLS.sushi_sashimi,
      ...VERIFIED_DINING_POOLS.kaiseki_japanese_set,
      ...VERIFIED_DINING_POOLS.ramen_noodle,
      ...VERIFIED_DINING_POOLS.wagyu_grill_bbq,
      ...VERIFIED_DINING_POOLS.tempura_izakaya_katsu,
      ...VERIFIED_DINING_POOLS.soup_hotpot_sukiyaki,
      ...VERIFIED_DINING_POOLS.cafe_matcha_dessert
    );
  } else {
    candidates.push(
      ...VERIFIED_DINING_POOLS.general_gourmet,
      ...VERIFIED_DINING_POOLS.seafood_crab_fish,
      ...VERIFIED_DINING_POOLS.chinese_heritage_banquet,
      ...VERIFIED_DINING_POOLS.soup_hotpot_sukiyaki,
      ...VERIFIED_DINING_POOLS.wagyu_grill_bbq,
      ...VERIFIED_DINING_POOLS.ramen_noodle
    );
  }

  return uniqueList(candidates);
}

/**
 * Intelligently resolve a scenic, spot-specific photo for an activity stop.
 */
export function resolveActivityImage(
  activity: { name?: string; category?: string; description?: string; id?: string },
  destination?: string,
  usedImages?: Set<string>
): string {
  const candidates = getActivityImageCandidates(activity, destination);
  const seed = `${activity.id || ""}:${activity.name || ""}:${activity.description?.slice(0, 40) || ""}`;
  return pickUniqueFromCandidates(candidates, seed, usedImages);
}

/**
 * Intelligently resolve an appetizing, dish-specific photo for dining & culinary cards.
 */
export function resolveDiningImage(
  meal: {
    restaurantName?: string;
    cuisineStyle?: string;
    mealType?: string;
    recommendedDishes?: string[];
  },
  destination?: string,
  usedImages?: Set<string>
): string {
  const candidates = getDiningImageCandidates(meal, destination);
  const seed = `${meal.mealType || ""}:${meal.restaurantName || ""}:${meal.cuisineStyle || ""}`;
  return pickUniqueFromCandidates(candidates, seed, usedImages);
}

/**
 * Enriches every activity stop and dining card in a TravelPlan with distinct, non-repeating imagery.
 * When `options.repairDuplicates` is true, also fixes plans previously generated with repeated images.
 */
export function enrichPlanImages(
  plan: TravelPlan,
  destination?: string,
  options?: { repairDuplicates?: boolean }
): TravelPlan {
  if (!plan || !Array.isArray(plan.days)) return plan;

  const repair = Boolean(options?.repairDuplicates);
  const dest =
    destination ||
    (plan.meta?.destinations ? plan.meta.destinations.join(" + ") : "");

  const usedActivityImages = new Set<string>();
  const usedDiningImages = new Set<string>();

  for (const day of plan.days) {
    // 1. Enrich Activity Stops (with trip-wide deduplication)
    if (Array.isArray(day.timeline)) {
      for (const item of day.timeline) {
        if (item.type === "activity") {
          const needsNewImage =
            !item.image ||
            (repair && usedActivityImages.has(item.image));

          if (needsNewImage) {
            item.image = resolveActivityImage(item, dest, usedActivityImages);
          } else if (item.image) {
            usedActivityImages.add(item.image);
          }

          if (Array.isArray(item.alternatives)) {
            for (const alt of item.alternatives) {
              if (!alt.image || (repair && usedActivityImages.has(alt.image))) {
                alt.image = resolveActivityImage(alt, dest, usedActivityImages);
              } else {
                usedActivityImages.add(alt.image);
              }
            }
          }
        }
      }
    }

    // 2. Enrich Meals (Lunch, Dinner, Supper, and all Diner Tabs with trip-wide deduplication)
    if (day.meals) {
      const mealCards = [
        day.meals.lunch,
        day.meals.dinner,
        day.meals.supperOrSnack,
      ].filter(Boolean);

      for (const mealCard of mealCards) {
        if (!mealCard) continue;

        const isNonFoodImage =
          mealCard.image === LOCAL_IMAGES.kyoto_zen ||
          mealCard.image === LOCAL_IMAGES.qd_governor;
        const needsNewMealImage =
          !mealCard.image ||
          isNonFoodImage ||
          (repair && usedDiningImages.has(mealCard.image));

        if (needsNewMealImage) {
          mealCard.image = resolveDiningImage(mealCard, dest, usedDiningImages);
        } else if (mealCard.image) {
          usedDiningImages.add(mealCard.image);
        }

        if (Array.isArray(mealCard.alternatives)) {
          for (const alt of mealCard.alternatives) {
            const altBad =
              !alt.image ||
              alt.image === LOCAL_IMAGES.kyoto_zen ||
              (repair && usedDiningImages.has(alt.image));
            if (altBad) {
              alt.image = resolveDiningImage(alt, dest, usedDiningImages);
            } else if (alt.image) {
              usedDiningImages.add(alt.image);
            }
          }
        }

        if (Array.isArray(mealCard.allDiners)) {
          for (let i = 0; i < mealCard.allDiners.length; i++) {
            const diner = mealCard.allDiners[i];
            if (i === (mealCard.selectedDinerIndex ?? 0) && mealCard.image) {
              diner.image = mealCard.image;
              continue;
            }
            const dinerBad =
              !diner.image ||
              diner.image === LOCAL_IMAGES.kyoto_zen ||
              (repair && usedDiningImages.has(diner.image));
            if (dinerBad) {
              diner.image = resolveDiningImage(diner, dest, usedDiningImages);
            } else if (diner.image) {
              usedDiningImages.add(diner.image);
            }
          }
        }
      }
    }
  }

  return plan;
}
