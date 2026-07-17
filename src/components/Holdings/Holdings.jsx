import { useEffect, useState } from "react";
import axios from "axios";
import "./Holdings.css";

const Holdings = ({refreshData }) => {
  const [holdings, setHoldings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHoldings();
  }, 
  [refreshData]);

  const filteredHoldings = holdings.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);

  const fetchHoldings = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/holdings`, {
  withCredentials: true,
});

      if (res.data.success) {
        setHoldings(res.data.holdings);
      }
    } catch (error) {
      console.error("Error fetching holdings:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h4 className="text-center mt-5">Loading Holdings...</h4>;
  }

  return (
    <div id="holdings" className="holdings-container">

      <h2 className="mb-4">Holdings</h2>

    <div className="search-box d-flex gap-2 mb-4">

  <input
    type="text"
    className="form-control"
    placeholder="Search Stock..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <button className="btn btn-primary">
    Search
   </button>

    </div>

      <div className="table-responsive">

        <table className="table table-hover table-bordered align-middle shadow-sm">

          <thead className="table-dark">
            <tr>
              <th>Stock</th>
              <th>Quantity</th>
              <th>Avg Price</th>
              <th>Current Price</th>
              <th>Overall Return</th>
              <th>Today's Return</th>
            </tr>
          </thead>

          <tbody>

            {filteredHoldings.length > 0 ? (
              filteredHoldings.map((item) => (
                <tr key={item._id}>

                  <td className="fw-bold">
                    {item.name}
                  </td>

                  <td>{item.qty}</td>

                  <td>
                    ₹{item.avg.toFixed(2)}
                  </td>

                  <td>
                    ₹{item.price.toFixed(2)}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        item.net.includes("+")
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {item.net}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        item.day.includes("+")
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {item.day}
                    </span>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No Holdings Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Holdings;