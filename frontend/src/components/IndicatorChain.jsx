import React from "react";
import EMASettings from "./EMASettings";

export default function IndicatorChain({ indicators, setIndicators }) {
  const addEMA = () => {
    setIndicators([
      ...indicators,
      {
        id: Date.now(),
        type: "EMA",
        settings: {
          length: 30,
          source: "close",
          offset: 0,
          smoothing: "SMA",
          smoothingLength: 9,
        },
      },
    ]);
  };

  const updateIndicator = (id, newSettings) => {
    setIndicators(
      indicators.map((ind) =>
        ind.id === id ? { ...ind, settings: newSettings } : ind
      )
    );
  };

  return (
    <div className="card">
      <h3>Indicator Chain</h3>

      {indicators.map((ind) => (
        <EMASettings
          key={ind.id}
          settings={ind.settings}
          onChange={(settings) => updateIndicator(ind.id, settings)}
        />
      ))}

      <button onClick={addEMA}>+ Add EMA</button>
    </div>
  );
}