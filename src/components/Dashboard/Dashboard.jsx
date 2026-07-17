import Summary from "../Summary/Summary";
import Holdings from "../Holdings/Holdings";
import Positions from "../Positions/Positions";
import Orders from "../Orders/Orders";
import PortfolioChart from "../PortfolioChart/PortfolioChart";
import PortfolioPieChart from "../PortfolioPieChart/PortfolioPieChart";

const Dashboard = ({refreshData }) => {
  return (
    <div id="dashboard">
      <Summary  refreshData={refreshData} />

      <PortfolioChart  refreshData={refreshData} />

      <PortfolioPieChart  refreshData={refreshData} />

      <Holdings  refreshData={refreshData} />

      <Positions  refreshData={refreshData} />

      <Orders  refreshData={refreshData} />
    </div>
  );
};

export default Dashboard;