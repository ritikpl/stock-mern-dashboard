import { useEffect, useState } from "react";
import axios from "axios";
import "./Summary.css";

const Summary = ({refreshData }) => {
  const [summary, setSummary] = useState({
    investment: 0,
    currentValue: 0,
    profit: 0,
  });

  useEffect(() => {
    fetchSummary();
  }, [refreshData]);

  const fetchSummary = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/holdings`,{
         withCredentials: true,
      });

      const holdings = res.data.holdings;

      let investment = 0;
      let currentValue = 0;

      holdings.forEach((item) => {
        investment += item.qty * item.avg;
        currentValue += item.qty * item.price;
      });

      setSummary({
        investment,
        currentValue,
        profit: currentValue - investment,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>

      <div className="summary-container">
        <div className="summary-card">
          <h5>Total Investment</h5>
          <h3>₹ {summary.investment.toFixed(2)}</h3>
        </div>

        <div className="summary-card">
          <h5>Current Value</h5>
          <h3>₹ {summary.currentValue.toFixed(2)}</h3>
        </div>

        <div className="summary-card profit">
          <h5>Total Profit</h5>

          <h3
            className={
              summary.profit >= 0 ? "text-success" : "text-danger"
            }
          >
            ₹ {summary.profit.toFixed(2)}
          </h3>
        </div>
      </div>
    </>
  );
};

export default Summary;