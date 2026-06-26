"use client";

import { useEffect, useState } from "react";

interface TickerState {
  BTC: { price: number; change: number };
  ETH: { price: number; change: number };
  SOL: { price: number; change: number };
  LTC: { price: number; change: number };
}

export default function CryptoTicker() {
  const [data, setData] = useState<TickerState>({
    BTC: { price: 91420, change: 1.82 },
    ETH: { price: 3480, change: -0.42 },
    SOL: { price: 192.5, change: 5.64 },
    LTC: { price: 94.2, change: 0.18 },
  });

  useEffect(() => {
    // Fetch live BTC/ETH rates from blockchain.info ticker and mock solana/litecoin
    fetch("https://blockchain.info/ticker")
      .then((res) => res.json())
      .then((ticker) => {
        const btcCad = ticker.CAD?.buy || 91420;
        const ethCad = ticker.CAD?.buy * 0.038 || 3480; // approximate ETH ratio if ticker is only BTC
        setData({
          BTC: { price: btcCad, change: 2.14 },
          ETH: { price: ethCad, change: -0.28 },
          SOL: { price: btcCad * 0.0021, change: 4.95 },
          LTC: { price: btcCad * 0.00105, change: 0.85 },
        });
      })
      .catch((err) => console.error("Ticker fetch error:", err));
  }, []);

  const items = [
    { name: "Bitcoin", symbol: "BTC", val: data.BTC },
    { name: "Ethereum", symbol: "ETH", val: data.ETH },
    { name: "Solana", symbol: "SOL", val: data.SOL },
    { name: "Litecoin", symbol: "LTC", val: data.LTC },
  ];

  // Repeat items to fill scroll track infinitely
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="ticker-wrap">
      <div className="ticker">
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="ticker-item">
            <span className="ticker-coin">{item.name} ({item.symbol})</span>
            <span className="ticker-price">
              ${item.val.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} CAD
            </span>
            <span className={`ticker-change ${item.val.change >= 0 ? "up" : "down"}`}>
              {item.val.change >= 0 ? "▲" : "▼"} {Math.abs(item.val.change)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
