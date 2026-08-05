import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import TopBar from "./components/TopBar/TopBar";
import Menu from "./components/Menu/Menu";
import Dashboard from "./components/Dashboard/Dashboard";
import TradeModal from "./components/TradeModal/TradeModal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import ServerError from "./components/ServerError/ServerError";
import "./App.css";

function App() {

  const [activeSection, setActiveSection] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [openTrade, setOpenTrade] = useState(false);
  const [refreshData, setRefreshData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(false);
  const [user, setUser] = useState(null);

  const verifyLogin = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      console.log("API URL:", import.meta.env.VITE_API_URL);
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/dashboard`,
        {
          withCredentials: true,
        }
      );

      setUser(data.user);
      console.log("Dashboard Response:", data);
      console.log("Dashboard User:", data.user);
      setLoading(false);


    } catch (error) {

      if (error.response?.status === 401) {
        window.location.href = `${import.meta.env.VITE_FRONTEND_URL}/login`
        //  window.location.href = "http://localhost:5173";
        return;
      }

      setServerError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    verifyLogin();
  }, []);

  const refreshDashboard = () => {
    setRefreshData((prev) => !prev);
  };

  if (serverError) {
    return (
      <ServerError retry={verifyLogin} />
    )
  }


  if (loading) {
    return <LoadingScreen />;
  }

  if (serverError) {
    return (
      <div className="error-screen">
        <h1>⚠️ Server Error</h1>

        <p>
          Unable to connect to the server.
        </p>

        <button
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }


  return (
    <div className={darkMode ? "app dark-theme" : "app"}>
      <TopBar
        user={user}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        setOpenTrade={setOpenTrade}
      />

      <div className="main-layout">

        <Menu
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          darkMode={darkMode}
        />

        <TradeModal
          open={openTrade}
          setOpen={setOpenTrade}
          refreshDashboard={refreshDashboard}
        />

        <div className={`content ${darkMode ? "dark" : ""}`}>
          <Dashboard
            activeSection={activeSection}
            refreshData={refreshData}

          />

        </div>

        <ToastContainer
          position="top-right"
          autoClose={2500}
          theme="colored"
        />

      </div>
    </div>
  );
}

export default App;

