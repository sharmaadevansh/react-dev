import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(100);
  const [convertedAmount, setConvertedAmount] = useState(0);

  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");

  // Fetch exchange rates for the selected source currency
  const currencyInfo = useCurrencyInfo(fromCurrency);

  // Convert currency
  const convert = () => {
    const rate =
      currencyInfo[fromCurrency.toLowerCase()]?.[
        toCurrency.toLowerCase()
      ];

    if (rate !== undefined) {
      setConvertedAmount(Number(amount) * rate);
    }
  };

  // Swap currencies and amounts
  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);

    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-100 p-4">
        <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          <h1 className="mb-6 text-center text-2xl font-bold">
            Currency Converter
          </h1>

          <InputBox
            label="From"
            amount={amount}
            onAmountChange={setAmount}
            currency={fromCurrency}
            onCurrencyChange={setFromCurrency}
          />

          <div className="my-4 text-center">
            <button
              className="rounded bg-blue-700 px-4 py-2 font-bold text-white"
              onClick={swap}
            >
              Swap
            </button>
          </div>

          <InputBox
            label="To"
            amount={convertedAmount}
            onAmountChange={setConvertedAmount}
            currency={toCurrency}
            onCurrencyChange={setToCurrency}
          />

          <button
            className="mt-6 w-full rounded bg-blue-700 px-4 py-3 font-bold text-white"
            onClick={convert}
          >
            Convert {fromCurrency} to {toCurrency}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;