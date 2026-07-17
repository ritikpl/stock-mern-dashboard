import { useState } from "react";
import axios from "axios";
import "./TradeModal.css";
import { toast } from "react-toastify";


const TradeModal = ({ open, setOpen,   refreshDashboard, }) => {
  const [formData, setFormData] = useState({
    stock: "",
    type: "BUY",
    qty: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/trade`, {
        stock: formData.stock,
        type: formData.type,
        qty: Number(formData.qty),
        price: Number(formData.price),
      },
      {
         withCredentials: true,
      }
    );

      toast.success("Trade Created Successfully");

      setFormData({
        stock: "",
        type: "BUY",
        qty: "",
        price: "",
      });

      setOpen(false);

      refreshDashboard();

    } catch (error) {
      console.log(error);
      toast.error("Trade Failed");
    }
  };

  if (!open) return null;

  return (
    <div className="trade-overlay">
      <div className="trade-modal">
        <h2>Buy / Sell Stock</h2>

        <div className="form-group">
          <label>Stock Name</label>
          <input
            type="text"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Ex : TCS"
          />
        </div>

        <div className="form-group">
          <label>Trade Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            name="qty"
            value={formData.qty}
            onChange={handleChange}
            placeholder="Enter Quantity"
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter Price"
          />
        </div>

        <div className="trade-buttons">
          <button
            className="cancel-btn"
            onClick={() => setOpen(false)}
          >
            Cancel
          </button>

          <button
            className="buy-btn"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>

      </div>
    </div>
  );
};

export default TradeModal;