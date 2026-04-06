import React, { useState } from "react";
import axios from "axios";

import TimeframeSelector from "./components/TimeframeSelector";
import IndicatorChain from "./components/IndicatorChain";
import ChartView from "./components/ChartView";

export default function App() {
  const [timeframe, setTimeframe] = useState("1m");
  const [indicators, setIndicators] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [condition, setCondition] = useState("price_crossover");

  const handleScan = async () => {
    if (indicators.length === 0) {
      alert("Please add at least one EMA indicator");
      return;
    }

    setLoading(true);

    try {
      // ✅ Get EMA settings from UI
      const emaShort = indicators[0]?.settings?.length || 30;
      const source = indicators[0]?.settings?.source || "close";

      // ✅ API call with correct data
      const res = await axios.post("http://localhost:5000/scan", {
        timeframe,
        emaShort,
        condition,
        source, // 🔥 VERY IMPORTANT FIX
      });

      setResults(res.data.results);
    } catch (error) {
      console.error("Scan error:", error);
      alert("Scan failed. Check backend.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Crypto Market Screener</h1>

      <TimeframeSelector value={timeframe} onChange={setTimeframe} />

      <IndicatorChain indicators={indicators} setIndicators={setIndicators} />

      {/* ✅ Condition Selector */}
      <div className="card">
        <h3>Condition</h3>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="price_crossover">
            Price Breakout (Above EMA)
          </option>
          <option value="price_crossdown">
            Price Breakdown (Below EMA)
          </option>
        </select>
      </div>

      <button className="scan-btn" onClick={handleScan}>
        {loading ? "Scanning..." : "🔍 Scan"}
      </button>

      {/* ✅ Results */}
      <div className="card">
        <h3>Matching Symbols</h3>

        {loading && <p>Scanning market...</p>}

        {!loading && results.length === 0 && <p>No results</p>}

        {results.map((symbol, index) => (
          <div key={index}>{symbol}</div>
        ))}
      </div>

      <ChartView timeframe={timeframe} indicators={indicators} />
    </div>
  );
}