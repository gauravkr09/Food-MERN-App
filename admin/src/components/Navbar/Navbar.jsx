import PropTypes from "prop-types";
import { assets } from "../../assets/assets";
import "./Navbar.css";

const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar nav shadow-sm">
      <img className="logo" src={assets.logo} alt="Rasoii" />
      <div className="admin-navbar-actions">
        <div>
          <strong>{user?.name || "Administrator"}</strong>
          <span>Admin</span>
        </div>
        <img className="profile" src={assets.profile_image} alt="" />
        <button type="button" onClick={onLogout} aria-label="Logout">
          <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};

Navbar.propTypes = {
  user: PropTypes.shape({ name: PropTypes.string }),
  onLogout: PropTypes.func.isRequired,
};

Navbar.defaultProps = {
  user: null,
};

export default Navbar;
