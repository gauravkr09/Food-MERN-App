import PropTypes from "prop-types";
import { assets } from "../../assets/assets";
import { useStore } from "../../context/StoreContext";
import "./FoodItem.css";

function FoodItem({ id, name, price, description, image }) {
  const { addToCart, cartItems, removeFromCart, resolveImageUrl } = useStore();
  const quantity = Number(cartItems[id] || 0);

  return (
    <article className="food-item">
      <div className="food-item-img-container">
        <img
          className="food-item-image"
          src={resolveImageUrl(image)}
          alt={name}
          loading="lazy"
        />
        {!quantity ? (
          <button
            className="add-food-button"
            onClick={() => addToCart(id)}
            type="button"
            aria-label={"Add " + name + " to cart"}
          >
            <img src={assets.add_icon_white} alt="" />
          </button>
        ) : (
          <div className="food-item-counter" aria-label={name + " quantity"}>
            <button type="button" onClick={() => removeFromCart(id)} aria-label="Decrease quantity">
              <img src={assets.remove_icon_red} alt="" />
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={() => addToCart(id)} aria-label="Increase quantity">
              <img src={assets.add_icon_green} alt="" />
            </button>
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <h3>{name}</h3>
          <img src={assets.rating_starts} alt="Highly rated" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </article>
  );
}

FoodItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
};

FoodItem.defaultProps = {
  image: "",
};

export default FoodItem;
