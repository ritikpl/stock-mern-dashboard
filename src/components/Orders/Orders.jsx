import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import axios from "axios";
import "./Orders.css";

const Orders = ({ refreshData }) => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [refreshData]);

  const filteredOrders = orders.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/orders`,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

 const deleteOrder = async (id) => {
  const result = await Swal.fire({
    title: "Delete Order?",
    text: "This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });

  if (!result.isConfirmed) return;

  try {
    const res = await axios.delete(
      `${import.meta.env.VITE_API_URL}/orders/${id}`,
      {
        withCredentials: true,
      }
    );

    if (res.data.success) {
      setOrders((prev) => prev.filter((order) => order._id !== id));

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Order deleted successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  } catch (error) {
    console.log(error);

    Swal.fire({
      icon: "error",
      title: "Oops!",
      text: "Failed to delete order.",
    });
  }
};

  if (loading) {
    return <h4 className="text-center mt-5">Loading Orders...</h4>;
  }

  return (
    <div id="orders" className="orders-container">

      <h2 className="mb-4">Orders</h2>

      <div className="search-box d-flex gap-2 mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search Order..."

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
              <th>Type</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredOrders.length > 0 ? (
              filteredOrders.map((item) => (
                <tr key={item._id}>

                  <td className="fw-bold">{item.name}</td>

                  <td>
                    <span
                      className={`badge ${
                        item.type === "BUY"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>

                  <td>{item.qty}</td>

                  <td>₹{item.price.toFixed(2)}</td>

                  <td>
                    <span
                      className={`badge ${
                        item.status === "Completed"
                          ? "bg-primary"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="text-center">
                    {item.status === "Completed" ? (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteOrder(item._id)}
                        title="Delete this Order"
                      >
                        <FaTrash />
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Orders Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Orders;
