import PropTypes from "prop-types";
import { menu_list } from "../../assets/assets";
import "./ExploreMenu.css";

function ExploreMenu({ category, setCategory }) {
  return (
    <section className="explore-menu" id="explore-menu" aria-labelledby="menu-heading">
      <h2 id="menu-heading">Explore our menu</h2>
      <p className="explore-menu-text">
        Choose from a diverse menu of dishes prepared with quality ingredients and plenty of care.
      </p>
      <div className="explore-menu-list">
        {menu_list.map((item) => {
          const selected = category === item.menu_name;
          return (
            <button
              type="button"
              onClick={() => setCategory(selected ? "All" : item.menu_name)}
              key={item.menu_name}
              className={"explore-menu-list-item " + (selected ? "selected" : "")}
              aria-pressed={selected}
            >
              <img src={item.menu_image} alt="" />
              <span>{item.menu_name}</span>
            </button>
          );
        })}
      </div>
      <hr />
    </section>
  );
}

ExploreMenu.propTypes = {
  category: PropTypes.string.isRequired,
  setCategory: PropTypes.func.isRequired,
};

export default ExploreMenu;
