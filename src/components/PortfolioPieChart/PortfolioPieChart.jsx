import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./PortfolioPieChart.css";

const COLORS = [
  "#387ed1",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AF19FF",
  "#FF4560",
];

const PortfolioPieChart = ({refreshData }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchPortfolio();
  }, [refreshData]);

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/holdings`,{
         withCredentials: true,
      });

      if (res.data.success) {
        const chartData = res.data.holdings.map((item) => ({
          name: item.name,
          value: item.qty * item.price,
        }));

        setData(chartData);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="pie-chart-container">

      <h2 className="mb-4">Portfolio Distribution</h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [
              `₹ ${Number(value).toLocaleString()}`,
              "Investment",
            ]}
          />

          <Legend />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
};

export default PortfolioPieChart;