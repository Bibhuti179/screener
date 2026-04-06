import React from "react";

export default function TimeframeSelector({ value, onChange }) {
  return (
    <div className="card">
      <h3>Select Timeframe</h3>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="1m">1 Minute</option>
        <option value="5m">5 Minutes</option>
        <option value="10m">10 Minutes</option>
        <option value="15m">15 Minutes</option>
        <option value="30m">30 Minutes</option>
        <option value="1h">1 Hour</option>
        <option value="4h">4 Hour</option>
        <option value="1d">1 Day</option>
      </select>
    </div>
  );
}