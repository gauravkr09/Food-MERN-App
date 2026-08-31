import PropTypes from "prop-types";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useStore } from "../../context/StoreContext";
import "./Navbar.css";

export default function Navbar({ setShowLogin }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const { cartItems, getCartSummary, logout, token, user } = useStore();
  const navigate = useNavigate();
  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + Number(quantity),
    0
  );

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm rasoii-navbar" aria-label="Main navigation">
      <div className="container-fluid px-lg-4">
        <NavLink to="/" className="nav_logo" aria-label="Rasoii home">
          Rasoii
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#rasoiiNavigation"
          aria-controls="rasoiiNavigation"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-burger" aria-hidden="true" />
        </button>

        <div className="collapse navbar-collapse" id="rasoiiNavigation">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 rasoii-nav-links">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">Home</NavLink>
            </li>
            <li className="nav-item">
              <a href="/#explore-menu" className="nav-link">Menu</a>
            </li>
            <li className="nav-item">
              <a href="/#app-download" className="nav-link">Mobile App</a>
            </li>
            <li className="nav-item">
              <a href="#footer" className="nav-link">Contact Us</a>
            </li>
          </ul>

          <div className="navbar-actions">
            <NavLink to="/cart" className="cart-link" aria-label={"Cart with " + cartCount + " items"}>
              <i className="fa-solid fa-cart-shopping" aria-hidden="true" />
              {getCartSummary().subtotal > 0 && <span className="cart-badge">{cartCount}</span>}
            </NavLink>

            {!token ? (
              <button className="login-trigger" onClick={() => setShowLogin(true)} type="button">
                <i className="fa-solid fa-user" aria-hidden="true" />
                <span>Sign in</span>
              </button>
            ) : (
              <div className="navbar-profile">
                <button
                  className="profile-trigger"
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-label="Open account menu"
                >
                  <img src={assets.profile_icon} alt="" />
                  <span>{user?.name?.split(" ")[0] || "Account"}</span>
                </button>
                {profileOpen && (
                  <ul className="nav-profile-dropdown">
                    <li>
                      <NavLink to="/my-orders" onClick={() => setProfileOpen(false)}>
                        <img src={assets.bag_icon} alt="" /> My Orders
                      </NavLink>
                    </li>
                    <li>
                      <button type="button" onClick={handleLogout}>
                        <img src={assets.logout_icon} alt="" /> Logout
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  setShowLogin: PropTypes.func.isRequired,
};
