"use client";

import { useState, useEffect } from "react";

interface TickerData {
  [currency: string]: {
    "15m": number;
    last: number;
    buy: number;
    sell: number;
    symbol: string;
  };
}

export default function Calculator() {
  const [rates, setRates] = useState<TickerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [btcAmount, setBtcAmount] = useState<string>("1");
  const [fiatAmount, setFiatAmount] = useState<string>("");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("CAD");
  const [lastChanged, setLastChanged] = useState<"btc" | "fiat">("btc");

  // Fetch rates
  useEffect(() => {
    fetch("https://blockchain.info/ticker")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data: TickerData) => {
        setRates(data);
        setLoading(false);
        // Set initial fiat amount based on 1 BTC price in selected currency
        const initialFiat = data[selectedCurrency]?.buy || 0;
        setFiatAmount(initialFiat.toFixed(2));
      })
      .catch((err) => {
        console.error("Error fetching rates:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  // Update conversions when inputs or currency selection changes
  useEffect(() => {
    if (!rates) return;

    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;

    if (lastChanged === "btc") {
      const btcNum = parseFloat(btcAmount);
      if (!isNaN(btcNum)) {
        setFiatAmount((btcNum * rateInfo.buy).toFixed(2));
      } else {
        setFiatAmount("");
      }
    } else {
      const fiatNum = parseFloat(fiatAmount);
      if (!isNaN(fiatNum)) {
        setBtcAmount((fiatNum / rateInfo.sell).toFixed(6));
      } else {
        setBtcAmount("");
      }
    }
  }, [selectedCurrency, rates]);

  // Handle BTC input change
  const handleBtcChange = (val: string) => {
    // Sanitize input: allow only digits and one decimal point
    const sanitized = val.replace(/[^\d.]/g, "");
    setBtcAmount(sanitized);
    setLastChanged("btc");

    if (!rates) return;
    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;

    const btcNum = parseFloat(sanitized);
    if (!isNaN(btcNum)) {
      setFiatAmount((btcNum * rateInfo.buy).toFixed(2));
    } else {
      setFiatAmount("");
    }
  };

  // Handle Fiat input change
  const handleFiatChange = (val: string) => {
    // Sanitize input: allow only digits and one decimal point
    const sanitized = val.replace(/[^\d.]/g, "");
    setFiatAmount(sanitized);
    setLastChanged("fiat");

    if (!rates) return;
    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;

    const fiatNum = parseFloat(sanitized);
    if (!isNaN(fiatNum)) {
      setBtcAmount((fiatNum / rateInfo.sell).toFixed(6));
    } else {
      setBtcAmount("");
    }
  };

  // Handle Currency change
  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
    // Let the useEffect handle the recalculation
  };

  if (loading) {
    return (
      <div className="card calculator-card flex-center" style={{ minHeight: "350px" }}>
        <p style={{ color: "var(--color-primary)" }}>Loading exchange rates...</p>
      </div>
    );
  }

  if (error || !rates) {
    return (
      <div className="card calculator-card flex-center" style={{ minHeight: "350px", textAlign: "center" }}>
        <p style={{ color: "var(--color-danger)" }}>Failed to load rates.<br />Please try again later.</p>
      </div>
    );
  }

  const rateInfo = rates[selectedCurrency];
  const currencies = Object.keys(rates);

  // Reorder to make CAD/USD first for convenience
  const sortedCurrencies = [
    "CAD",
    "USD",
    ...currencies.filter((c) => c !== "CAD" && c !== "USD"),
  ];

  return (
    <div className="card calculator-card">
      <h3 className="calculator-title">
        Live Converter
      </h3>

      <div className="calc-group">
        <label>Bitcoin (BTC)</label>
        <div className="input-wrapper">
          <input
            type="text"
            value={btcAmount}
            onChange={(e) => handleBtcChange(e.target.value)}
            placeholder="0.00"
          />
          <span style={{ display: "flex", alignItems: "center", padding: "0 16px", fontWeight: "bold", borderLeft: "1px solid var(--border-glass)" }}>
            BTC
          </span>
        </div>
      </div>

      <div className="calc-group">
        <label>Fiat Currency</label>
        <div className="input-wrapper">
          <input
            type="text"
            value={fiatAmount}
            onChange={(e) => handleFiatChange(e.target.value)}
            placeholder="0.00"
          />
          <select
            value={selectedCurrency}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            style={{
              backgroundColor: "var(--bg-secondary)",
              color: "var(--text-primary)",
              border: "none",
              outline: "none",
              padding: "0 10px",
              cursor: "pointer",
            }}
          >
            {sortedCurrencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>
      </div>

      {rateInfo && (
        <div className="calc-rate-info" style={{ color: "var(--color-secondary)" }}>
          1 BTC = {rateInfo.symbol} {rateInfo.buy.toLocaleString()} {selectedCurrency}
        </div>
      )}
    </div>
  );
}
