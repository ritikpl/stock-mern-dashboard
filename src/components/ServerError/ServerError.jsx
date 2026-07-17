import "./ServerError.css";

const ServerError = ({ retry }) => {
  return (
    <div className="server-page">

      <div className="background-grid"></div>

      <div className="error-card">

        <div className="chart-area">

          <div className="chart-line"></div>

          <div className="dot dot1"></div>
          <div className="dot dot2"></div>
          <div className="dot dot3"></div>
          <div className="dot dot4"></div>

        </div>

        <div className="pulse"></div>

        <h1>Server Disconnected</h1>

        <p>
          Live market data is temporarily unavailable.
          <br />
          We're trying to reconnect to the trading server.
        </p>

        <button onClick={retry}>
          Retry Connection
        </button>

      </div>

    </div>
  );
};

export default ServerError;