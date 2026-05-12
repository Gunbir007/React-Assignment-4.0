import React, { useEffect, useState, useMemo } from "react";

function Converter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("USD");
  const [rates, setRates] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://open.er-api.com/v6/latest/${from}`
        );
        const data = await res.json();

        if (data.result === "success") {
          setRates(data.rates);
          setError("");
        } else {
          setError("API Error");
        }
      } catch (err) {
        setError("Failed to fetch rates");
      }
      setLoading(false);
    };

    fetchRates();
  }, [from]);

  const converted = useMemo(() => {
    if (from === to) return amount;
    if (!rates[to]) return 0;
    return (amount * rates[to]).toFixed(3);
  }, [amount, rates, to, from]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const currencyList = ["INR", "USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "SEK", "NZD", "MXN", "SGD", "HKD", "NOK", "KRW", "TRY", "RUB", "BRL", "ZAR"];

  return (
    <div className="converter">
      {error && <p className="error">{error}</p>}

      <input
        type="number"
        value={amount}
        min="0"
        onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
      />

      <div className="dropdowns">
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {currencyList.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        
        <button className="swap-btn" onClick={handleSwap}>
          ⇄
        </button>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {currencyList.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <h2>
            {amount} {from} = {converted} {to}
          </h2>

          <p>
            {from === to
              ? `1 ${from} = 1 ${to}`
              : rates[to]
              ? `1 ${from} = ${rates[to]} ${to}`
              : "Rate unavailable"}
          </p>
        </>
      )}
    </div>
  );
}

export default Converter;