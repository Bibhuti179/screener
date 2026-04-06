// frontend/src/components/Scanner.jsx

import React, { useState } from "react";
import axios from "axios";

export default function Scanner() {
  const [timeframe, setTimeframe] = useState("1m");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const scanMarket = async () => {
    setLoading(true);

    const res = await axios.post("http://localhost:5000/scan", {
      timeframe,
      emaShort: 9,
      emaLong: 21,
    });

    setResults(res.data.results);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Crypto Screener</h2>

      <select onChange={(e) => setTimeframe(e.target.value)}>
        <option value="1m">1m</option>
        <option value="5m">5m</option>
        <option value="15m">15m</option>
        <option value="1h">1h</option>
        <option value="4h">4h</option>
        <option value="1d">1d</option>
      </select>

      <button onClick={scanMarket}>
        {loading ? "Scanning..." : "Scan"}
      </button>

      <h3>Matching Coins:</h3>
      {results.map((coin, i) => (
        <div key={i}>{coin}</div>
      ))}
    </div>
  );
}