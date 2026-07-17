import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import "./PortfolioChart.css";

const PortfolioChart = ({refreshData }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchChartData();
  }, [refreshData]);

  const fetchChartData = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/holdings`,{
         withCredentials: true,








         
      });

      if (res.data.success) {
        const chartData = res.data.holdings.map((item) => ({
          stock: item.name,
          value: item.qty * item.price,
        }));

        setData(chartData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="chart-container">

      <h2 className="mb-4">Portfolio Performance</h2>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>

          {/* Gradient */}
          <defs>
            <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#387ed1" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#387ed1" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="stock" />

          <YAxis />

          <Tooltip
            formatter={(value) => [
              `₹ ${Number(value).toLocaleString()}`,
              "Portfolio Value",
            ]}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#387ed1"
            strokeWidth={3}
            fill="url(#portfolioGradient)"
            animationDuration={1000}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
};

export default PortfolioChart;