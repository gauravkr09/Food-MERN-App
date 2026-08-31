import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useStore } from "../../../context/StoreContext";
import "./PlaceOrder.css";

const initialAddress = {
  firstName: "",
  lastName: "",
  email: "",
  street: "",
  city: "",
  state: "",
  zipcode: "",
  country: "India",
  phone: "",
};

function PlaceOrder({ onLoginRequired }) {
  const {
    API_URL,
    authHeaders,
    cartItems,
    clearCartAfterOrder,
    getCartSummary,
    promoCode,
    token,
    user,
  } = useStore();
  const [address, setAddress] = useState(() => ({ ...initialAddress, email: user?.email || "" }));
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const summary = getCartSummary();

  useEffect(() => {
    if (!token) onLoginRequired();
  }, [onLoginRequired, token]);

  const onChange = (event) => {
    setAddress((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  };

  const validate = () => {
    if (Object.values(address).some((value) => !String(value).trim())) {
      return "Complete all delivery information fields";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) return "Enter a valid email address";
    if (!/^[0-9]{6}$/.test(address.zipcode)) return "Enter a valid 6-digit PIN code";
    if (!/^[0-9+() -]{10,15}$/.test(address.phone)) return "Enter a valid phone number";
    if (!Object.values(cartItems).some((quantity) => Number(quantity) > 0)) return "Your cart is empty";
    return "";
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!token) {
      onLoginRequired();
      return;
    }
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await axios.post(
        API_URL + "/api/orders",
        { address, paymentMethod, promoCode },
        { headers: authHeaders() }
      );
      if (response.data.sessionUrl) {
        window.location.assign(response.data.sessionUrl);
        return;
      }
      clearCartAfterOrder();
      toast.success("Order placed successfully");
      navigate("/my-orders", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to place your order");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="app checkout-message">
        <h1>Login required</h1>
        <p>Please log in to enter delivery details and place your order.</p>
        <button type="button" onClick={onLoginRequired}>Login</button>
      </div>
    );
  }

  return (
    <div className="app checkout-page">
      <form onSubmit={placeOrder} className="place-order">
        <div className="place-order-left">
          <p className="section-kicker">Almost there</p>
          <h1>Delivery Information</h1>
          <div className="multi-fields">
            <label>First name<input name="firstName" value={address.firstName} onChange={onChange} autoComplete="given-name" /></label>
            <label>Last name<input name="lastName" value={address.lastName} onChange={onChange} autoComplete="family-name" /></label>
          </div>
          <label>Email address<input name="email" type="email" value={address.email} onChange={onChange} autoComplete="email" /></label>
          <label>Street address<input name="street" value={address.street} onChange={onChange} autoComplete="street-address" /></label>
          <div className="multi-fields">
            <label>City<input name="city" value={address.city} onChange={onChange} autoComplete="address-level2" /></label>
            <label>State<input name="state" value={address.state} onChange={onChange} autoComplete="address-level1" /></label>
          </div>
          <div className="multi-fields">
            <label>PIN code<input name="zipcode" inputMode="numeric" value={address.zipcode} onChange={onChange} autoComplete="postal-code" /></label>
            <label>Country<input name="country" value={address.country} onChange={onChange} autoComplete="country-name" /></label>
          </div>
          <label>Phone number<input name="phone" type="tel" value={address.phone} onChange={onChange} autoComplete="tel" /></label>
        </div>

        <aside className="place-order-right">
          <div className="cart-total checkout-summary">
            <h2>Order Summary</h2>
            <div className="cart-total-details"><span>Subtotal</span><span>₹{summary.subtotal}</span></div>
            {summary.discount > 0 && <div className="cart-total-details discount-row"><span>Discount</span><span>−₹{summary.discount}</span></div>}
            <div className="cart-total-details"><span>Delivery Fee</span><span>₹{summary.deliveryFee}</span></div>
            <div className="cart-total-details total-row"><strong>Total</strong><strong>₹{summary.total}</strong></div>

            <label className="payment-select">
              Payment method
              <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
                <option value="COD">Cash on Delivery</option>
                <option value="ONLINE">Online payment (Stripe)</option>
              </select>
            </label>
            {paymentMethod === "ONLINE" && (
              <p className="payment-note">You will be redirected to Stripe’s secure checkout page.</p>
            )}
            {error && <p className="checkout-error" role="alert">{error}</p>}
            <button type="submit" disabled={submitting || summary.subtotal === 0}>
              {submitting ? "Placing order..." : paymentMethod === "ONLINE" ? "Continue to Payment" : "Place Order"}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}

PlaceOrder.propTypes = {
  onLoginRequired: PropTypes.func.isRequired,
};

export default PlaceOrder;
