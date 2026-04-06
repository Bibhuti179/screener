import React, { useEffect, useState } from "react";

export default function ChartView({ timeframe, indicators }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const mockData = Array.from({ length: 50 }, () => ({
      price: Math.random() * 100,
    }));
    setData(mockData);
  }, [timeframe]);

  const calculateEMA = (data, length) => {
    let k = 2 / (length + 1);
    let emaArray = [];
    let emaPrev = data[0]?.price || 0;

    data.forEach((item, index) => {
      let price = item.price;
      let ema = index === 0 ? price : price * k + emaPrev * (1 - k);
      emaPrev = ema;
      emaArray.push(ema);
    });

    return emaArray;
  };

  return (
    <div className="card">
      <h3>Chart (Timeframe: {timeframe})</h3>

      {indicators.map((ind, i) => {
        const ema = calculateEMA(data, ind.settings.length);
        return (
          <div key={i}>
            <h4>EMA ({ind.settings.length})</h4>
            {ema.slice(-5).map((val, idx) => (
              <div key={idx}>{val.toFixed(2)}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
}