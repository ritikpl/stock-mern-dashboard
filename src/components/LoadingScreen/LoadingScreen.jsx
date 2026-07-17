import "./LoadingScreen.css";

const LoadingScreen = () => {
  return (
    <div className="loading-page">

      <div className="loading-card">

        <div className="bars">

          <span className="bar b1"></span>
          <span className="bar b2"></span>
          <span className="bar b3"></span>
          <span className="bar b4"></span>
          <span className="bar b5"></span>

        </div>

        <div className="loader-circle"></div>

        <h2>Connecting to Trading Server</h2>

        <p>
          Fetching your portfolio, holdings and live market data...
        </p>

      </div>

    </div>
  );
};

export default LoadingScreen;