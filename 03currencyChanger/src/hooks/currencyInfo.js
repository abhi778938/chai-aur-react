import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) throw new Error("API Error");
        return res.json(); // ✅ CALL IT
      })
      .then((res) => {
        setData(res[currency]); // ✅ correct
      })
      .catch((err) => {
        console.error(err);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
