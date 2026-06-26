"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SpotlightCard from "./SpotlightCard";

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
  const [isPulsing, setIsPulsing] = useState(false);
  const [isBuyMode, setIsBuyMode] = useState<boolean>(true); // Buy vs Sell mode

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
        const initialFiat = data[selectedCurrency]?.buy || 0;
        setFiatAmount(initialFiat.toFixed(2));
      })
      .catch((err) => {
        console.error("Error fetching rates:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  // Update conversions when inputs, currency selection, or buy/sell mode changes
  useEffect(() => {
    if (!rates) return;

    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;

    const rateVal = isBuyMode ? rateInfo.buy : rateInfo.sell;

    if (lastChanged === "btc") {
      const btcNum = parseFloat(btcAmount);
      if (!isNaN(btcNum)) {
        setFiatAmount((btcNum * rateVal).toFixed(2));
      } else {
        setFiatAmount("");
      }
    } else {
      const fiatNum = parseFloat(fiatAmount);
      if (!isNaN(fiatNum)) {
        setBtcAmount((fiatNum / rateVal).toFixed(6));
      } else {
        setBtcAmount("");
      }
    }
  }, [selectedCurrency, rates, isBuyMode]);

  // Pulse animation on rate updates
  useEffect(() => {
    if (!rates) return;
    setIsPulsing(true);
    const timer = setTimeout(() => setIsPulsing(false), 1000);
    return () => clearTimeout(timer);
  }, [selectedCurrency, rates, isBuyMode]);

  // Handle BTC input change
  const handleBtcChange = (val: string) => {
    const sanitized = val.replace(/[^\d.]/g, "");
    setBtcAmount(sanitized);
    setLastChanged("btc");

    if (!rates) return;
    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;
    const rateVal = isBuyMode ? rateInfo.buy : rateInfo.sell;

    const btcNum = parseFloat(sanitized);
    if (!isNaN(btcNum)) {
      setFiatAmount((btcNum * rateVal).toFixed(2));
    } else {
      setFiatAmount("");
    }
  };

  // Handle Fiat input change
  const handleFiatChange = (val: string) => {
    const sanitized = val.replace(/[^\d.]/g, "");
    setFiatAmount(sanitized);
    setLastChanged("fiat");

    if (!rates) return;
    const rateInfo = rates[selectedCurrency];
    if (!rateInfo) return;
    const rateVal = isBuyMode ? rateInfo.sell : rateInfo.buy;

    const fiatNum = parseFloat(sanitized);
    if (!isNaN(fiatNum)) {
      setBtcAmount((fiatNum / rateVal).toFixed(6));
    } else {
      setBtcAmount("");
    }
  };

  // Handle Currency change
  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
  };

  const toggleBuyMode = () => {
    setIsBuyMode(!isBuyMode);
  };

  if (loading) {
    return (
      <div className="card calculator-card flex-center" style={{ minHeight: "280px", background: "rgba(10, 15, 30, 0.2)" }}>
        <p style={{ color: "var(--color-primary)", fontWeight: "bold", fontSize: "0.9rem" }}>Loading spot rates...</p>
      </div>
    );
  }

  if (error || !rates) {
    return (
      <div className="card calculator-card flex-center" style={{ minHeight: "280px", textAlign: "center", background: "rgba(10, 15, 30, 0.2)" }}>
        <p style={{ color: "var(--color-danger)", fontWeight: "bold", fontSize: "0.9rem" }}>Failed to load rates.<br />Please try again later.</p>
      </div>
    );
  }

  const rateInfo = rates[selectedCurrency];
  const currencies = Object.keys(rates);
  const sortedCurrencies = [
    "CAD",
    "USD",
    ...currencies.filter((c) => c !== "CAD" && c !== "USD"),
  ];

  return (
    <SpotlightCard className="calculator-card" style={{ padding: "20px" }}>
      {/* Tab select: Buy / Sell */}
      <div style={{ display: "flex", background: "rgba(2, 4, 10, 0.5)", borderRadius: "30px", padding: "4px", marginBottom: "16px" }}>
        <button
          onClick={() => {
            setIsBuyMode(true);
            setLastChanged("btc");
          }}
          style={{
            flex: 1,
            background: isBuyMode ? "var(--color-primary)" : "transparent",
            color: isBuyMode ? "#02040a" : "var(--text-muted)",
            border: "none",
            borderRadius: "20px",
            padding: "6px 12px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}
        >
          Buy Crypto
        </button>
        <button
          onClick={() => {
            setIsBuyMode(false);
            setLastChanged("btc");
          }}
          style={{
            flex: 1,
            background: !isBuyMode ? "var(--color-secondary)" : "transparent",
            color: !isBuyMode ? "#02040a" : "var(--text-muted)",
            border: "none",
            borderRadius: "20px",
            padding: "6px 12px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}
        >
          Sell Crypto
        </button>
      </div>

      {/* Input 1: BTC amount */}
      <div style={{ background: "rgba(2, 4, 10, 0.4)", border: "1px solid var(--border-glass)", borderRadius: "14px", padding: "12px 14px" }}>
        <label style={{ display: "block", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
          {isBuyMode ? "You Receive" : "You Send"}
        </label>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <input
            type="text"
            value={btcAmount}
            onChange={(e) => handleBtcChange(e.target.value)}
            placeholder="0.00"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontSize: "1.3rem",
              fontWeight: "800",
              width: "70%"
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border-glass)", borderRadius: "20px", padding: "4px 10px" }}>
            <span style={{ fontSize: "1rem" }}>🪙</span>
            <span style={{ fontWeight: "700", fontSize: "0.85rem" }}>BTC</span>
          </div>
        </div>
      </div>

      {/* Switch arrow divider */}
      <div style={{ display: "flex", justifyContent: "center", margin: "-10px 0", position: "relative", zIndex: 3 }}>
        <button
          onClick={toggleBuyMode}
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: "rgba(10, 15, 30, 0.9)",
            border: "1px solid var(--border-glass)",
            color: isBuyMode ? "var(--color-primary)" : "var(--color-secondary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "var(--shadow-sm)",
            transition: "all 0.3s ease",
            fontSize: "0.9rem"
          }}
        >
          ⇅
        </button>
      </div>

      {/* Input 2: Fiat amount */}
      <div style={{ background: "rgba(2, 4, 10, 0.4)", border: "1px solid var(--border-glass)", borderRadius: "14px", padding: "12px 14px", marginTop: "4px" }}>
        <label style={{ display: "block", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
          {isBuyMode ? "You Pay" : "You Receive"}
        </label>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <input
            type="text"
            value={fiatAmount}
            onChange={(e) => handleFiatChange(e.target.value)}
            placeholder="0.00"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontSize: "1.3rem",
              fontWeight: "800",
              width: "60%"
            }}
          />
          <select
            value={selectedCurrency}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            style={{
              backgroundColor: "rgba(2, 4, 10, 0.8)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-glass)",
              borderRadius: "20px",
              padding: "4px 10px",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "0.85rem"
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

      {/* Live price tag */}
      {rateInfo && (
        <div 
          className={`calc-rate-info ${isPulsing ? "rate-pulse" : ""}`} 
          style={{ 
            color: isBuyMode ? "var(--color-primary)" : "var(--color-secondary)",
            background: "rgba(2, 4, 10, 0.3)",
            marginTop: "14px",
            textAlign: "center",
            padding: "8px",
            borderRadius: "10px",
            border: "1px solid var(--border-glass)",
            fontSize: "0.75rem",
            fontWeight: "600",
            transition: "all 0.3s ease" 
          }}
        >
          1 BTC = {rateInfo.symbol} {isBuyMode ? rateInfo.buy.toLocaleString() : rateInfo.sell.toLocaleString()} {selectedCurrency}
        </div>
      )}

      {/* Booking CTA button */}
      <Link 
        href="/contact" 
        className="btn btn-primary" 
        style={{ 
          width: "100%", 
          padding: "10px 16px", 
          marginTop: "14px",
          background: isBuyMode ? "linear-gradient(135deg, var(--color-primary), #d97706)" : "linear-gradient(135deg, var(--color-secondary), #047857)",
          boxShadow: isBuyMode ? "0 4px 15px rgba(245, 158, 11, 0.2)" : "0 4px 15px rgba(16, 185, 129, 0.2)"
        }}
      >
        Lock Trade Slot
      </Link>
    </SpotlightCard>
  );
}
