/**
 * Geographic utilities for coordinate validation, [lng, lat] swap healing,
 * neighborhood fallback lookup, Mainland China tile routing, and overlapping-pin spreading.
 */

const KNOWN_LANDMARK_COORDS: Array<{ pattern: RegExp; coords: [number, number] }> = [
  // Tokyo neighborhoods & landmarks
  { pattern: /浅草|雷门|仲见世|senso-?ji|asakusa|kaminarimon|nakamise/i, coords: [35.7148, 139.7967] },
  { pattern: /晴空塔|天空树|押上|skytree|oshiage/i, coords: [35.7101, 139.8107] },
  { pattern: /上野|国立博物馆|阿美横丁|ueno|ameyoko/i, coords: [35.7141, 139.7741] },
  { pattern: /谷中|根津|千驮木|yanaka|nezu|sendagi/i, coords: [35.7267, 139.7658] },
  { pattern: /秋叶原|神田|御茶之水|akihabara|kanda|ochanomizu/i, coords: [35.6984, 139.7731] },
  { pattern: /人形町|水天宫|ningyocho|imahan|今半/i, coords: [35.6862, 139.7824] },
  { pattern: /日本桥|三越|nihonbashi/i, coords: [35.6841, 139.7745] },
  { pattern: /东京站|丸之内|大手町|tokyo station|marunouchi|otemachi/i, coords: [35.6812, 139.7671] },
  { pattern: /皇居|二重桥|千鸟渊|imperial palace|chidorigafuchi/i, coords: [35.6852, 139.7528] },
  { pattern: /银座|久兵卫|有乐町|日比谷|ginza|kyubey|yurakucho|hibiya/i, coords: [35.6717, 139.7649] },
  { pattern: /筑地|tsukiji/i, coords: [35.6655, 139.7707] },
  { pattern: /新桥|滨离宫|汐留|shimbashi|hamarikyu|shiodome/i, coords: [35.6598, 139.7636] },
  { pattern: /丰洲|teamlab planets|toyosu/i, coords: [35.6491, 139.7898] },
  { pattern: /台场|彩虹桥|有明|odaiba|ariake/i, coords: [35.6272, 139.7768] },
  { pattern: /清澄白河|清澄庭园|现代美术馆|kiyosumi/i, coords: [35.6806, 139.7997] },
  { pattern: /东京塔|芝公园|增上寺|tokyo tower|shiba park|zojo/i, coords: [35.6586, 139.7454] },
  { pattern: /麻布台|麻布十番|野田岩|azabudai|azabu|nodaiwa/i, coords: [35.6608, 139.7405] },
  { pattern: /六本木|森美术馆|国立新美术馆|东京中城|roppongi|mori art|midtown/i, coords: [35.6604, 139.7292] },
  { pattern: /赤坂|日枝神社|迎宾馆|akasaka/i, coords: [35.6745, 139.7370] },
  { pattern: /品川|高轮|shinagawa|takanawa/i, coords: [35.6284, 139.7387] },
  { pattern: /惠比寿|ebisu/i, coords: [35.6467, 139.7101] },
  { pattern: /代官山|中目黑|目黑川|daikanyama|nakameguro|meguro/i, coords: [35.6443, 139.6991] },
  { pattern: /涩谷|涉谷|shibuya/i, coords: [35.6595, 139.7004] },
  { pattern: /表参道|南青山|根津美术馆|omotesando|aoyama|nezu museum/i, coords: [35.6652, 139.7124] },
  { pattern: /明治神宫|原宿|竹下通|代代木|meiji|harajuku|takeshita|yoyogi/i, coords: [35.6764, 139.6993] },
  { pattern: /新宿御苑|gyoen/i, coords: [35.6852, 139.7101] },
  { pattern: /新宿|歌舞伎町|都厅|思出横丁|shinjuku|kabukicho/i, coords: [35.6938, 139.7034] },
  { pattern: /神乐坂|饭田桥|小石川|kagurazaka|iidabashi|koishikawa/i, coords: [35.7021, 139.7402] },
  { pattern: /六义园|驹込|rikugien|komagome/i, coords: [35.7328, 139.7464] },
  { pattern: /池袋|太阳城|ikebukuro/i, coords: [35.7295, 139.7109] },
  { pattern: /下北泽|shimokitazawa/i, coords: [35.6616, 139.6669] },
  { pattern: /吉祥寺|三鹰|吉卜力|井之头|kichijoji|mitaka|ghibli/i, coords: [35.6962, 139.5704] },
  { pattern: /羽田|haneda/i, coords: [35.5494, 139.7798] },
  { pattern: /成田|narita/i, coords: [35.7720, 140.3929] },
  { pattern: /镰仓|江之岛|kamakura|enoshima/i, coords: [35.3192, 139.5467] },
  { pattern: /箱根|芦之湖|大涌谷|hakone|ashi/i, coords: [35.2324, 139.1069] },
  { pattern: /河口湖|富士山|kawaguchiko|mount fuji|mt\.?\s*fuji/i, coords: [35.5171, 138.7518] },
  { pattern: /横滨|中华街|港未来|yokohama|minato mirai/i, coords: [35.4537, 139.6380] },

  // Other major Asian & Global destination centers
  { pattern: /清水寺|祇园|东山|kiyomizu|gion|higashiyama/i, coords: [34.9949, 135.7850] },
  { pattern: /岚山|天龙寺|渡月桥|arashiyama|tenryu/i, coords: [35.0116, 135.6767] },
  { pattern: /伏见稻荷|fushimi inari/i, coords: [34.9671, 135.7727] },
  { pattern: /金阁寺|kinkaku/i, coords: [35.0394, 135.7292] },
  { pattern: /南禅寺|银阁寺|哲学之道|nanzen|ginkaku/i, coords: [35.0115, 135.7937] },
  { pattern: /京都|kyoto/i, coords: [35.0116, 135.7681] },
  { pattern: /大阪|道顿堀|心斋桥|梅田|osaka|dotonbori|umeda/i, coords: [34.6937, 135.5023] },
  { pattern: /东京|tokyo/i, coords: [35.6812, 139.7671] },
  { pattern: /北京|故宫|beijing/i, coords: [39.9042, 116.4074] },
  { pattern: /上海|外滩|shanghai/i, coords: [31.2304, 121.4737] },
  { pattern: /成都|chengdu/i, coords: [30.6586, 104.0648] },
  { pattern: /西安|xi'?an/i, coords: [34.2658, 108.9541] },
  { pattern: /厦门|xiamen/i, coords: [24.4798, 118.0894] },
  { pattern: /青岛|qingdao/i, coords: [36.0671, 120.3826] },
  { pattern: /延吉|yanji/i, coords: [42.9075, 129.5089] },
  { pattern: /新加坡|singapore/i, coords: [1.2868, 103.8545] },
  { pattern: /香港|hong kong/i, coords: [22.2855, 114.1577] },
  { pattern: /台北|taipei/i, coords: [25.0330, 121.5654] },
  { pattern: /首尔|seoul/i, coords: [37.5665, 126.9780] },
];

export function resolveCityReferenceCenter(
  destinationText?: string
): [number, number] | null {
  if (!destinationText) return null;
  for (const entry of KNOWN_LANDMARK_COORDS) {
    if (entry.pattern.test(destinationText)) {
      return entry.coords;
    }
  }
  return null;
}

/**
 * Validates and normalizes a raw [lat, lng] tuple:
 * - Coerces numeric strings to numbers
 * - Rejects NaN, Infinity, [0, 0], or out-of-world ranges
 * - Auto-swaps [lng, lat] -> [lat, lng] when latitude > 90 or clearly reversed vs referenceCenter
 */
export function normalizeLatLng(
  raw: unknown,
  referenceCenter?: [number, number] | null
): [number, number] | null {
  if (!Array.isArray(raw) || raw.length < 2) return null;

  const a = typeof raw[0] === "number" ? raw[0] : Number(raw[0]);
  const b = typeof raw[1] === "number" ? raw[1] : Number(raw[1]);

  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (Math.abs(a) < 0.001 && Math.abs(b) < 0.001) return null;

  let lat = a;
  let lng = b;

  // Case 1: first number cannot be a latitude (> 90), while second can (<= 90)
  if (Math.abs(a) > 90 && Math.abs(b) <= 90 && Math.abs(a) <= 180) {
    lat = b;
    lng = a;
  } else if (referenceCenter) {
    // Case 2: both <= 90 (e.g. Europe/South Asia), check if [b, a] is drastically closer to referenceCenter
    const [refLat, refLng] = referenceCenter;
    const distAsIs = Math.hypot(a - refLat, b - refLng);
    const distSwapped = Math.hypot(b - refLat, a - refLng);
    if (distAsIs > 15 && distSwapped < 5) {
      lat = b;
      lng = a;
    }
  }

  if (Math.abs(lat) > 85.05 || Math.abs(lng) > 180) {
    return null;
  }

  return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
}

/**
 * Infers realistic [lat, lng] coordinates from spot/restaurant text when Gemini omits or corrupts them.
 */
export function inferSpotCoordinates(
  spotText: string,
  destinationText?: string,
  fallbackCenter?: [number, number] | null
): [number, number] | null {
  if (spotText) {
    for (const entry of KNOWN_LANDMARK_COORDS) {
      if (entry.pattern.test(spotText)) {
        return [...entry.coords];
      }
    }
  }
  if (fallbackCenter) {
    return [...fallbackCenter];
  }
  const destCenter = resolveCityReferenceCenter(destinationText);
  return destCenter ? [...destCenter] : null;
}

/**
 * Determines whether a coordinate belongs to Mainland China (for AutoNavi AMap vs Global OSM tiles),
 * excluding Japan, South Korea, Taiwan, Hong Kong, and Macau.
 */
export function isInsideMainlandChina(lat: number, lng: number): boolean {
  if (lat < 18.0 || lat > 53.6 || lng < 73.5 || lng > 135.0) {
    return false;
  }
  // Exclude Japan (Kyushu / Western Honshu / Okinawa fall inside lng <= 135)
  if ((lat < 41.0 && lng >= 129.4) || (lat < 27.5 && lng >= 126.5)) {
    return false;
  }
  // Exclude Korean Peninsula (preserve Jilin Yanji/Hunchun at lat >= 41.5 and Liaodong at lng < 124.5)
  if (lat >= 33.0 && lat <= 38.7 && lng >= 125.5 && lng < 129.5) {
    return false;
  }
  // Exclude Taiwan
  if (lat >= 21.8 && lat <= 25.4 && lng >= 119.9 && lng <= 122.2) {
    return false;
  }
  // Exclude Hong Kong & Macau (global OSM handles bilingual street maps cleanly)
  if (lat >= 22.1 && lat <= 22.56 && lng >= 113.52 && lng <= 114.45) {
    return false;
  }
  return true;
}

/**
 * Slightly offsets co-located markers (within ~25m) in a small ring so no marker completely hides another.
 */
export function spreadOverlappingPins<T extends { lat: number; lng: number }>(
  pins: T[]
): T[] {
  const result = pins.map((p) => ({ ...p }));
  const THRESHOLD = 0.00025; // ~25 meters
  const RADIUS = 0.00042; // ~42 meters

  const visited = new Set<number>();
  for (let i = 0; i < result.length; i++) {
    if (visited.has(i)) continue;
    const cluster: number[] = [i];
    for (let j = i + 1; j < result.length; j++) {
      if (visited.has(j)) continue;
      const d = Math.hypot(
        result[i].lat - result[j].lat,
        result[i].lng - result[j].lng
      );
      if (d < THRESHOLD) {
        cluster.push(j);
      }
    }
    if (cluster.length > 1) {
      const baseLat = result[i].lat;
      const baseLng = result[i].lng;
      const cosLat = Math.max(0.3, Math.cos((baseLat * Math.PI) / 180));
      cluster.forEach((idx, k) => {
        visited.add(idx);
        const angle = (2 * Math.PI * k) / cluster.length - Math.PI / 4;
        result[idx].lat = Number(
          (baseLat + RADIUS * Math.sin(angle)).toFixed(6)
        );
        result[idx].lng = Number(
          (baseLng + (RADIUS / cosLat) * Math.cos(angle)).toFixed(6)
        );
      });
    }
  }
  return result;
}
