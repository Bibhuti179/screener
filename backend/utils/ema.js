// backend/utils/ema.js

function calculateEMA(data, length) {
  const k = 2 / (length + 1);
  let emaArray = [];
  let emaPrev = data[0];

  data.forEach((price, i) => {
    const ema = i === 0 ? price : price * k + emaPrev * (1 - k);
    emaPrev = ema;
    emaArray.push(ema);
  });

  return emaArray;
}

module.exports = { calculateEMA };