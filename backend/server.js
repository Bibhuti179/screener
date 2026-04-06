
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const { calculateEMA } = require("./utils/ema");

const app = express();
app.use(cors());
app.use(express.json());

const BINANCE_URL = "https://api.binance.com/api/v3";

// ✅ YOUR RAW SYMBOL LIST (can be large)
const RAW_SYMBOLS = [
  "zrxusdt","zrousdt","zkpusdt","zkcusdt","zkusdt","zilusdt","zetausdt",
  "zerebrousdt","zenusdt","zecusdt","zbtusdt","yggusdt","yfiusdt","ybusdt",
  "xvsusdt","xtzusdt","xrpusdt","xplusdt","xmrusdt","xlmusdt","xauusdt","xanusdt",
  "xaiusdt","xagusdt","woousdt","wlfiusdt","wldusdt","wifusdt","wetusdt","wctusdt",
  "waxpusdt","walusdt","wusdt","vvvusdt","vthousdt","virtualusdt","vineusdt","vicusdt",
  "vetusdt","velodromeusdt","vanryusdt","vanausdt","usualusdt","ustcusdt","usdcusdt",
  "uniusdt","umausdt","twtusdt","tutusdt","turtleusdt","trxusdt","trumpusdt","truusdt",
  "triausdt","treeusdt","trbusdt","townsusdt","tonusdt","tnsru sdt","tlmusdt","tiausdt",
  "thetausdt","theusdt","taousdt","taikousdt","tacusdt","tausdt","tusdt","sysusdt","syrupusdt",
  "synusdt","sxtusdt","swarmsusdt","sushiusdt","superusdt","sunusdt","suiusdt","stxusdt",
  "strkusdt","storjusdt","stousdt","stgusdt","steemusdt","stableusdt","ssvusdt","sqdusdt",
  "spxusdt","spkusdt","spellusdt","sophusdt","sonicusdt","somiusdt","solvusdt","solusdt",
  "snxusdt","skyusdt","skrusdt","sklusdt","signusdt","shellusdt","sfpusdt","sentusdt",
  "seiusdt","scrtusdt","scrusdt","sapienusdt","santosusdt","sandusdt","saharausdt","sagausdt",
  "safeusdt","susdt","rvnusdt","runeusdt","rsrusdt","rplusdt","roseusdt","roninusdt","robousdt",
  "rlcusdt","riverusdt","rifusdt","rezusdt","resolvusdt","renderusdt","redusdt","recallusdt","raveusdt",
  "rareusdt","qtumusdt","qntusdt","pythusdt","pundixusdt","pumpusdt","pufferusdt","proveusdt","promusdt",
  "powrusdt","powerusdt","portalusdt","popcatusdt","polyxusdt","polusdt","pnutusdt","plumeusdt",
  "pixelusdt","pippinusdt","phbusdt","phausdt","peopleusdt","penguusdt","pendleusdt","paxgusdt","partiusdt",
  "oxtusdt","ordiusdt","orcausdt","opnusdt","openusdt","opusdt","ontusdt","ongusdt","oneusdt","ondousdt",
  "ognusdt","ogusdt","nxpcusdt","notusdt","nomusdt","nmrusdt","nilusdt","nightusdt","nf pusdt","newtusdt",
  "neousdt","nearusdt","natgasusdt","mubarakusdt","mtlusdt","movrusdt","moveusdt","morphousdt","moodengusdt",
  "monusdt","mocausdt","mmtusdt","mlnusdt","mitousdt","mirausdt","minausdt","mewusdt","metisusdt","metusdt",
  "merlusdt","memeusdt","melaniausdt","megausdt","meusdt","mboxusdt","maviausdt","mavusdt","maskusdt",
  "mantrausdt","mantausdt","manausdt","magmausdt","magicusdt","luna2usdt","lumiausdt","ltcusdt",
  "lskusdt","lqtyusdt","lptusdt","litusdt","listausdt","linkusdt","lineausdt","ldousdt","layerusdt",
  "lausdt","ksmusdt","komausdt","kncusdt","kmnousdt","kiteusdt","kernelusdt","kavausdt","katusdt",
  "kasusdt","kaitousdt","kaiausdt","jupusdt","jtousdt","jstusdt","joeusdt","jasmyusdt","irysusdt",
  "ipusdt","iotxusdt","iotausdt","iostusdt","iousdt","inxusdt","injusdt","initusdt","imxusdt","ilvusdt",
  "idusdt","icxusdt","icpusdt","icntusdt","hyperusdt","hypeusdt","humausdt","hotusdt","homeusdt","holousdt",
  "hmstrusdt","hiveusdt","hippousdt","highusdt","hftusdt","hemiusdt","heiusdt","hbarusdt","haedalusdt","husdt",
  "gunusdt","gtcusdt","grtusdt","griffainusdt","grassusdt","gpsusdt","goatusdt","gmxusdt","gmtusdt","glmusdt",
  "giggleusdt","gasusdt","galausdt","gusdt","fraxusdt","formusdt","fogousdt","fluxusdt","fluidusdt","flowusdt",
  "flockusdt","fiousdt","filusdt","fightusdt","fidausdt","fheusdt","ffusdt","fetusdt","fartcoinusdt","fusdt",
  "eulusdt","ethwusdt","ethfiusdt","ethusdt","etcusdt","espusdt","erausdt","epicusdt","ensousdt","ensusdt",
  "enjusdt","enausdt","eigenusdt","egldusdt","eduusdt","edenusdt","dymusdt","dydxusdt","duskusdt","driftusdt",
  "dotusdt","dolousdt","dogsusdt","dogeusdt","diausdt","dexeusdt","dentusdt","degenusdt","deepusdt","dashusdt",
  "cyberusdt","ctsiusdt","crvusdt","cowusdt","cotiusdt","cosusdt","cookieusdt","compusdt","clankerusdt",
  "clusdt","ckbusdt","chzusdt","chrusdt","chillguyusdt","cgptusdt","cfxusdt","cfgusdt","cetususdt",
  "celousdt","ccusdt","catiusdt","carvusdt","cakeusdt","c98usdt","cusdt","bzusdt","btcusdt","bsvusdt",
  "bsbusdt","broccoli714usdt","brevusdt","brettusdt","bomeusdt","bntusdt","bnbusdt","bmtusdt","blurusdt",
  "birbusdt","biousdt","bigtimeusdt","bicousdt","berausdt","belusdt","bchusdt","bbusdt","batusdt","bardusdt",
  "bankusdt","bandusdt","bananas31usdt","bananausdt","banusdt","babyusdt","b3usdt","axsusdt","axlusdt",
  "aweusdt","avntusdt","avaxusdt","avaaiusdt","avausdt","auctionusdt","atomusdt","athusdt","atausdt",
  "atusdt","astrusdt","asterusdt","asrusdt","arpausdt","arkmusdt","arkusdt","arcusdt","arbusdt","arusdt",
  "aptusdt","api3usdt","apeusdt","animeusdt","altusdt","alpineusdt","allousdt","aliceusdt","algousdt",
  "alchusdt","aktusdt","aixbtusdt","aiusdt","agldusdt","aevousdt","aerousdt","adausdt","acxusdt","acuusdt",
  "actusdt","achusdt","aceusdt","aaveusdt","ausdt","2zusdt","1mbabydogeusdt","1inchusdt","1000shibusdt",
  "1000satsusdt","1000ratsusdt","1000pepeusdt","1000luncusdt","1000flokiusdt","1000catusdt","1000bonkusdt",
  "1000000mogusdt","0gusdt"

  // 👉 You can paste your FULL list here (no problem even if 500+)
  // 👉 Add more if you want
];

// 🔥 CLEAN SYMBOLS
const CLEAN_SYMBOLS = RAW_SYMBOLS
  .map(s => s.replace(/\s+/g, "").toUpperCase())
  .filter(s => s.endsWith("USDT"));

app.post("/scan", async (req, res) => {
  const {
    timeframe,
    emaShort = 30,
    condition = "price_crossover",
    source = "high",
  } = req.body;

  try {
    // ✅ STEP 1: GET VALID BINANCE SYMBOLS
    const exchangeInfo = await axios.get(`${BINANCE_URL}/exchangeInfo`);

    const validSymbols = exchangeInfo.data.symbols
      .filter(s => s.status === "TRADING")
      .map(s => s.symbol);

    // ✅ STEP 2: KEEP ONLY VALID SYMBOLS
    const CUSTOM_SYMBOLS = CLEAN_SYMBOLS.filter(symbol =>
      validSymbols.includes(symbol)
    );

    console.log("✅ Valid symbols count:", CUSTOM_SYMBOLS.length);

    let results = [];

    // 🔥 LIMIT to avoid rate limit (important)
    const limitedSymbols = CUSTOM_SYMBOLS.slice(0, 50);

    for (let symbol of limitedSymbols) {
      try {
        const klinesRes = await axios.get(
          `${BINANCE_URL}/klines?symbol=${symbol}&interval=${timeframe}&limit=100`
        );

        const klines = klinesRes.data.slice(0, -1);
        if (klines.length < 60) continue;

        const opens = klines.map(k => parseFloat(k[1]));
        const highs = klines.map(k => parseFloat(k[2]));
        const lows = klines.map(k => parseFloat(k[3]));
        const closes = klines.map(k => parseFloat(k[4]));

        // ✅ SOURCE SELECTION
        let priceArray;
        if (source === "high") priceArray = highs;
        else if (source === "low") priceArray = lows;
        else if (source === "open") priceArray = opens;
        else priceArray = closes;

        const emaArr = calculateEMA(priceArray, emaShort);

        // 🔥 Candle -2
        const prev2Close = closes[closes.length - 2];
        const prev2EMA = emaArr[emaArr.length - 2];

        // 🔥 Candle -1
        const prevOpen = opens[opens.length - 1];
        const prevClose = closes[closes.length - 1];
        const prevHigh = highs[highs.length - 1];
        const prevLow = lows[lows.length - 1];
        const prevEMA = emaArr[emaArr.length - 1];

        const BUFFER = 0.001;

        // 🚀 BREAKOUT (CORRECT LOGIC)
        if (condition === "price_crossover") {
          if (
            prev2Close < prev2EMA &&   // was below
            prevOpen < prevEMA &&      // opened below
            prevHigh > prevEMA &&      // crossed EMA
            prevClose > prevEMA * (1 + BUFFER) // closed above
          ) {
            results.push(symbol);
          }
        }

        // 📉 BREAKDOWN
        if (condition === "price_crossdown") {
          if (
            prev2Close > prev2EMA &&
            prevOpen > prevEMA &&
            prevLow < prevEMA &&
            prevClose < prevEMA * (1 - BUFFER)
          ) {
            results.push(symbol);
          }
        }

      } catch (err) {
        console.log("❌ Error in:", symbol);
      }
    }

    res.json({ results });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Scan failed" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});