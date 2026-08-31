import axios from "axios";
import PropTypes from "prop-types";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { assets } from "../../../assets/assets";
import { useStore } from "../../../context/StoreContext";
import "./MyOrders.css";

function MyOrders({ onLoginRequired }) {
  const { API_URL, authHeaders, resolveImageUrl, token } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const loadOrders = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(API_URL + "/api/orders/mine", {
        headers: authHeaders(),
      });
      setOrders(response.data.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load orders");
    } finally {
      setLoading(false);
    }
  }, [API_URL, authHeaders, token]);

  useEffect(() => {
    if (!token) onLoginRequired();
    loadOrders();
  }, [loadOrders, onLoginRequired, token]);

  useEffect(() => {
    if (searchParams.get("payment") === "cancelled") {
      toast.info("Online payment was cancelled. You can cancel the pending order or try again.");
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      const response = await axios.patch(
        API_URL + "/api/orders/" + orderId + "/cancel",
        {},
        { headers: authHeaders() }
      );
      toast.success(response.data.message);
      await loadOrders();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Unable to cancel order");
    }
  };

  if (!token) {
    return (
      <div className="app orders-login-message">
        <h1>Login to view your orders</h1>
        <button type="button" onClick={onLoginRequired}>Login</button>
      </div>
    );
  }

  return (
    <div className="app my-orders">
      <p className="section-kicker">Track every meal</p>
      <h1>My Orders</h1>
      {loading ? (
        <p className="orders-state">Loading orders...</p>
      ) : error ? (
        <div className="orders-state" role="alert">
          <p>{error}</p>
          <button type="button" onClick={loadOrders}>Try again</button>
        </div>
      ) : !orders.length ? (
        <div className="orders-state">
          <img src={assets.parcel_icon} alt="" />
          <h2>No orders yet</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-top">
                <div>
                  <span>Order</span>
                  <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                </div>
                <div>
                  <span>Placed</span>
                  <strong>{new Date(order.createdAt).toLocaleDateString("en-IN")}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>₹{order.amount}</strong>
                </div>
                <span className={"order-status status-" + order.status.toLowerCase().replaceAll(" ", "-")}>
                  {order.status}
                </span>
              </div>
              <div className="order-items-list">
                {order.items.map((item) => (
                  <div className="order-item-row" key={String(item.foodId)}>
                    <img src={resolveImageUrl(item.image)} alt={item.name} />
                    <span>{item.name}</span>
                    <span>× {item.quantity}</span>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>
              <div className="order-card-footer">
                <span>{order.paymentMethod === "COD" ? "Cash on Delivery" : order.payment ? "Paid online" : "Payment pending"}</span>
                {["Awaiting Payment", "Food Processing"].includes(order.status) && (
                  <button type="button" onClick={() => cancelOrder(order._id)}>Cancel order</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

MyOrders.propTypes = {
  onLoginRequired: PropTypes.func.isRequired,
};

export default MyOrders;
