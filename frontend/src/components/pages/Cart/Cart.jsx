import PropTypes from "prop-types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useStore } from "../../../context/StoreContext";
import "./Cart.css";

function Cart({ onLoginRequired }) {
  const {
    applyPromoCode,
    cartItems,
    foodList,
    getCartSummary,
    promoCode,
    resolveImageUrl,
    token,
    updateCartQuantity,
  } = useStore();
  const [promoInput, setPromoInput] = useState(promoCode);
  const navigate = useNavigate();
  const summary = getCartSummary();
  const cartProducts = foodList.filter((item) => Number(cartItems[item._id]) > 0);

  const checkout = () => {
    if (!cartProducts.length) {
      toast.info("Add at least one dish before checkout");
      return;
    }
    if (!token) {
      onLoginRequired();
      toast.info("Please log in before checkout");
      return;
    }
    navigate("/order");
  };

  const applyPromo = () => {
    const result = applyPromoCode(promoInput);
    if (result.success) toast.success(result.message);
    else toast.error(result.message);
  };

  return (
    <div className="app cart-page">
      <div className="cart-page-heading">
        <p className="section-kicker">Your selection</p>
        <h1>Shopping Cart</h1>
      </div>

      {!cartProducts.length ? (
        <div className="empty-cart">
          <i className="fa-solid fa-basket-shopping" aria-hidden="true" />
          <h2>Your cart is empty</h2>
          <p>Explore the menu and add something delicious.</p>
          <button type="button" onClick={() => navigate("/#food-display")}>Browse menu</button>
        </div>
      ) : (
        <>
          <div className="cart-items" aria-label="Cart items">
            <div className="cart-items-title" aria-hidden="true">
              <span>Item</span>
              <span>Title</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span>Remove</span>
            </div>
            {cartProducts.map((item) => {
              const quantity = Number(cartItems[item._id]);
              return (
                <div key={item._id} className="cart-items-item">
                  <img src={resolveImageUrl(item.images?.[0])} alt={item.name} />
                  <strong>{item.name}</strong>
                  <span>₹{item.price}</span>
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item._id, quantity - 1)}
                      aria-label={"Decrease " + item.name + " quantity"}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item._id, quantity + 1)}
                      aria-label={"Increase " + item.name + " quantity"}
                    >
                      +
                    </button>
                  </div>
                  <strong>₹{item.price * quantity}</strong>
                  <button
                    className="remove-cart-item"
                    type="button"
                    onClick={() => updateCartQuantity(item._id, 0)}
                    aria-label={"Remove " + item.name}
                  >
                    <i className="fa-solid fa-trash" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="cart-bottom">
            <div className="cart-promocode">
              <p>Have a promo code?</p>
              <div className="cart-promocode-input">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(event) => setPromoInput(event.target.value)}
                  placeholder="Try RASOII10"
                  aria-label="Promo code"
                />
                <button type="button" onClick={applyPromo}>Apply</button>
              </div>
            </div>

            <div className="cart-total">
              <h2>Cart Total</h2>
              <div className="cart-total-details"><span>Subtotal</span><span>₹{summary.subtotal}</span></div>
              {summary.discount > 0 && (
                <div className="cart-total-details discount-row"><span>Promo discount</span><span>−₹{summary.discount}</span></div>
              )}
              <div className="cart-total-details"><span>Delivery Fee</span><span>₹{summary.deliveryFee}</span></div>
              <div className="cart-total-details total-row"><strong>Total</strong><strong>₹{summary.total}</strong></div>
              <button type="button" onClick={checkout}>Proceed to Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

Cart.propTypes = {
  onLoginRequired: PropTypes.func.isRequired,
};

export default Cart;
