import { FaMoon, FaSun, FaPlus } from "react-icons/fa";
import "./TopBar.css";

const TopBar = ({
  darkMode,
  setDarkMode,
  setOpenTrade,
}) => {
  return (
    <nav className="topbar">
      <div className="topbar-logo">
        <h3>Zerodha</h3>
      </div>

      <div className="topbar-right">

        <button
          className="trade-btn"
          onClick={() => setOpenTrade(true)}
        >
          <FaPlus />
          New Trade
        </button>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <span className="user-name">Ritik Pal</span>

        <img
          src="https://ui-avatars.com/api/?name=Ritik+Pal&background=387ed1&color=fff"
          alt="profile"
          className="profile-img"
        />
      </div>
    </nav>
  );
};

export default TopBar;
