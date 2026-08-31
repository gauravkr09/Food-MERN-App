import { Link } from "react-router-dom";

export default function Model() {
  return (
    <div className="app payment-result-page">
      <div className="payment-result-card success">
        <i className="fa-solid fa-circle-check" aria-hidden="true" />
        <h1>Order Placed</h1>
        <p>Your order was received and will appear in My Orders.</p>
        <Link to="/my-orders">View My Orders</Link>
      </div>
    </div>
  );
}
