import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    const P = Number(amount);
    const R = Number(rate) / 12 / 100;
    const N = Number(years) * 12;

    if (!P || !R || !N) {
      alert("Please fill all fields correctly");
      return;
    }

    const monthlyEMI =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const totalPayment = monthlyEMI * N;
    const totalInterest = totalPayment - P;

    setResult({
      emi: monthlyEMI.toFixed(2),
      interest: totalInterest.toFixed(2),
      payment: totalPayment.toFixed(2),
    });
  };

  return (
    <div className="container">
      <h1>EMI Calculator</h1>

      <p className="subtitle">
        Calculate your monthly loan EMI easily and for free.
      </p>

      <label>Loan Amount (₹)</label>
      <input
        type="number"
        placeholder="Enter Loan Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label>Interest Rate (%)</label>
      <input
        type="number"
        placeholder="Enter Interest Rate"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />

      <label>Loan Tenure (Years)</label>
      <input
        type="number"
        placeholder="Enter Loan Tenure"
        value={years}
        onChange={(e) => setYears(e.target.value)}
      />

      <button onClick={calculateEMI}>Calculate EMI</button>

      {result && (
        <div className="result">
          <div>
            <span>Monthly EMI</span>
            <strong>₹ {result.emi}</strong>
          </div>

          <div>
            <span>Total Interest</span>
            <strong>₹ {result.interest}</strong>
          </div>

          <div>
            <span>Total Amount Payable</span>
            <strong>₹ {result.payment}</strong>
          </div>
        </div>
      )}

      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        className="dh-button"
      >
        Built for Digital Heroes
      </a>

      <footer className="footer">
        <h3>Harsh Tiwari</h3>
        <a href="mailto:harshcloud3@gmail.com">
          harshcloud3@gmail.com
        </a>
      </footer>
    </div>
  );
}

export default App;