import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";
import "./Sidebar.css";

const Sidebar = ({ onLogout }) => {
  return (
    <aside className="sidebar" aria-label="Admin navigation">
      <nav className="sidebar-options">
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add_icon} alt="" />
          <span>Add Item</span>
        </NavLink>
        <NavLink to="/list" className="sidebar-option">
          <i className="fa-solid fa-list" aria-hidden="true" />
          <span>Food List</span>
        </NavLink>
        <NavLink to="/orders" className="sidebar-option">
          <img src={assets.order_icon} alt="" />
          <span>Orders</span>
        </NavLink>
        <button className="sidebar-option sidebar-logout" type="button" onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
};

Sidebar.propTypes = {
  onLogout: PropTypes.func.isRequired,
};

export default Sidebar;
