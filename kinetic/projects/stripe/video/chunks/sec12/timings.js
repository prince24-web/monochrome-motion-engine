// Narration-anchored beat timings for sec12 (Owning the Next Rails: Stablecoins & Bridge)
import { wordStart } from "/shared/ease.js";

export function getTimings(env) {
  const dur = (env && env.duration) || 35.07;

  // Segment b19: "Today, Stripe is making two major bets..."
  const wToday = wordStart(env, "b19", "Today", 0.51);
  const wTwo = wordStart(env, "b19", "two", 1.64);
  const wFirst = wordStart(env, "b19", "first", 4.39);
  const wStablecoins = wordStart(env, "b19", "stablecoins", 4.79);
  const wDigital = wordStart(env, "b19", "digital", 5.89);
  const wOneToOne = wordStart(env, "b19", "one-to-one", 6.79);
  const wUsDollar = wordStart(env, "b19", "US", 8.32);

  const wFeb = wordStart(env, "b19", "February", 9.09);
  const wLargest = wordStart(env, "b19", "largest", 10.73);
  const wBridge1 = wordStart(env, "b19", "Bridge", 13.38);
  const wOnePointOne = wordStart(env, "b19", "1.1", 13.87);

  // Segment b20: "Bridge gives businesses an API..."
  const wBridgeApi = wordStart(env, "b20", "Bridge", 15.56);
  const wApi = wordStart(env, "b20", "API", 16.64);
  const wAccept = wordStart(env, "b20", "accept", 16.90);
  const wHold = wordStart(env, "b20", "hold", 17.27);
  const wSend = wordStart(env, "b20", "send", 17.71);
  const wWithout = wordStart(env, "b20", "without", 18.40);
  const wBlockchain = wordStart(env, "b20", "blockchain", 19.23);
  const wVolume = wordStart(env, "b20", "volume", 21.14);
  const wQuadrupled = wordStart(env, "b20", "quadrupled", 21.81);

  const wTraditional = wordStart(env, "b20", "Traditional", 23.04);
  const wDays = wordStart(env, "b20", "days", 24.97);
  const wLose = wordStart(env, "b20", "lose", 25.67);
  const wMarkups = wordStart(env, "b20", "markups", 26.98);
  const wOwning = wordStart(env, "b20", "By", 27.47);
  const wBridge2 = wordStart(env, "b20", "Bridge", 27.87, 30);
  const wMinutes = wordStart(env, "b20", "minutes", 29.90);
  const wMinimal = wordStart(env, "b20", "minimal", 30.33);
  const wProtecting = wordStart(env, "b20", "protecting", 30.94);
  const wVisa = wordStart(env, "b20", "Visa", 33.90);
  const wMastercard = wordStart(env, "b20", "Mastercard", 34.24);

  // Scene transition timestamps
  const s2Start = wFeb - 0.22;         // ~8.87s
  const s3Start = wBridgeApi - 0.18;   // ~15.38s
  const s4Start = wTraditional - 0.18; // ~22.86s
  const tHandoff = Math.min(wVisa - 0.65, dur - 1.85); // ~33.22s

  return {
    dur,
    wToday,
    wTwo,
    wFirst,
    wStablecoins,
    wDigital,
    wOneToOne,
    wUsDollar,
    wFeb,
    wLargest,
    wBridge1,
    wOnePointOne,
    wBridgeApi,
    wApi,
    wAccept,
    wHold,
    wSend,
    wWithout,
    wBlockchain,
    wVolume,
    wQuadrupled,
    wTraditional,
    wDays,
    wLose,
    wMarkups,
    wOwning,
    wBridge2,
    wMinutes,
    wMinimal,
    wProtecting,
    wVisa,
    wMastercard,
    s2Start,
    s3Start,
    s4Start,
    tHandoff,
  };
}
