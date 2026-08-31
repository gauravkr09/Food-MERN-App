import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import { adminAuthConfig, API_URL } from "../../config/api";
import "./Orders.css";

const statuses = ["Food Processing", "Out for delivery", "Delivered", "Cancelled"];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL + "/api/orders/all", adminAuthConfig());
      setOrders(response.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (orderId, status) => {
    try {
      const response = await axios.patch(
        API_URL + "/api/orders/" + orderId + "/status",
        { status },
        adminAuthConfig()
      );
      toast.success(response.data.message);
      setOrders((current) =>
        current.map((order) => (order._id === orderId ? response.data.data : order))
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update order status");
    }
  };

  return (
    <div className="order admin-page">
      <div className="admin-page-heading"><p>Fulfilment</p><h1>Customer Orders</h1></div>
      {loading ? (
        <p className="admin-state">Loading orders...</p>
      ) : !orders.length ? (
        <p className="admin-state">No customer orders yet.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <article className="order-item" key={order._id}>
              <img src={assets.parcel_icon} alt="" />
              <div className="order-item-food">
                <strong>{order.items.map((item) => item.name + " × " + item.quantity).join(", ")}</strong>
                <p>{order.address.firstName + " " + order.address.lastName}</p>
                <p className="order-item-address">
                  {order.address.street + ", " + order.address.city + ", " + order.address.state + " " + order.address.zipcode}
                </p>
                <p>{order.address.phone} · {order.address.email}</p>
              </div>
              <div className="order-meta">
                <span>{order.items.reduce((total, item) => total + item.quantity, 0)} items</span>
                <strong>₹{order.amount}</strong>
                <span>{order.paymentMethod === "COD" ? "Cash on Delivery" : order.payment ? "Paid online" : "Payment pending"}</span>
                <span>{new Date(order.createdAt).toLocaleString("en-IN")}</span>
              </div>
              <label className="order-status-control">
                <span className="visually-hidden">Order status</span>
                <select
                  value={order.status}
                  disabled={order.status === "Awaiting Payment"}
                  onChange={(event) => updateStatus(order._id, event.target.value)}
                >
                  {order.status === "Awaiting Payment" && <option>Awaiting Payment</option>}
                  {statuses.map((status) => <option value={status} key={status}>{status}</option>)}
                </select>
              </label>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
