import { useEffect, useState } from "react";
import axios from "axios";
import "./Positions.css";

const Positions = ({refreshData }) => {
  const [positions, setPositions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPositions();
  }, [refreshData]);

  const filteredPositions = positions.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);

  const fetchPositions = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/positions`,{
         withCredentials: true,
      });

      if (res.data.success) {
        setPositions(res.data.positions);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h4 className="text-center mt-5">Loading Positions...</h4>;
  }

  return (
    <div id="positions" className="positions-container">

      <h2 className="mb-4">Positions</h2>

      <div className="search-box d-flex gap-2 mb-4">

  <input
    type="text"
    className="form-control"
    placeholder="Search Position..."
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

            {filteredPositions.length > 0 ? (
              filteredPositions.map((item) => (
                <tr key={item._id}>

                  <td className="fw-bold">{item.name}</td>

                  <td>{item.qty}</td>

                  <td>₹{item.avg.toFixed(2)}</td>

                  <td>₹{item.price.toFixed(2)}</td>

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
                  No Positions Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Positions;