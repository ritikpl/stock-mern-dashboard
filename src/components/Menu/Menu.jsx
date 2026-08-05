import "./Menu.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaWallet,
  FaExchangeAlt,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

const Menu = ({ activeSection, setActiveSection }) => {

  const handleClick = (sectionId) => {

    setActiveSection(sectionId);

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

  };

  

const handleLogout = async () => {
  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/logout`, 
      {},
      {
  withCredentials: true,
  }
);

    toast.success("Logout Successful");

    setTimeout(() => {
      window.location.href = `${import.meta.env.VITE_FRONTEND_URL}/login`;
      // window.location.href = "http://localhost:5173";
    }, 1000);

  } catch (error) {
    console.log(error);
    toast.error("Logout Failed");
  }
};

  return (
    <div className="sidebar">

      <h4 className="menu-title">Menu</h4>

      <ul>

        <li
          className={activeSection === "dashboard" ? "active" : ""}
          onClick={() => handleClick("dashboard")}
        >
          <FaChartPie className="icon" />
          Dashboard
        </li>

        <li
          className={activeSection === "holdings" ? "active" : ""}
          onClick={() => handleClick("holdings")}
        >
          <FaWallet className="icon" />
          Holdings
        </li>

        <li
          className={activeSection === "positions" ? "active" : ""}
          onClick={() => handleClick("positions")}
        >
          <FaExchangeAlt className="icon" />
          Positions
        </li>

        <li
          className={activeSection === "orders" ? "active" : ""}
          onClick={() => handleClick("orders")}
        >
          <FaClipboardList className="icon" />
          Orders
        </li>

      </ul>

      <button
      className="logout-btn"
      onClick={handleLogout}
      >
      <FaSignOutAlt className="icon" />
      Logout
    </button>

    </div>
  );
};

export default Menu;