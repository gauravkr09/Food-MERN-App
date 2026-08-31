import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import { useStore } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import "./FoodDisplay.css";

function FoodDisplay({ category }) {
  const { foodError, foodList, fetchFoodList } = useStore();
  const [search, setSearch] = useState("");

  const filteredFood = useMemo(() => {
    const query = search.trim().toLowerCase();
    return foodList.filter((item) => {
      const matchesCategory = category === "All" || category === item.category;
      const matchesSearch =
        !query ||
        String(item.name || "").toLowerCase().includes(query) ||
        String(item.description || "").toLowerCase().includes(query);
      return matchesCategory && matchesSearch && item.available !== false;
    });
  }, [category, foodList, search]);

  return (
    <section className="food-display" id="food-display" aria-labelledby="food-heading">
      <div className="food-display-heading">
        <div>
          <p className="section-kicker">Fresh from the kitchen</p>
          <h2 id="food-heading">Top dishes near you</h2>
        </div>
        <label className="food-search">
          <span className="visually-hidden">Search dishes</span>
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search dishes"
          />
        </label>
      </div>

      {foodError ? (
        <div className="menu-message" role="alert">
          <p>{foodError}</p>
          <button type="button" onClick={fetchFoodList}>Try again</button>
        </div>
      ) : filteredFood.length ? (
        <div className="food-display-list">
          {filteredFood.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.images && item.images[0]}
            />
          ))}
        </div>
      ) : (
        <div className="menu-message">
          <p>No dishes match your search.</p>
          <button type="button" onClick={() => setSearch("")}>Clear search</button>
        </div>
      )}
    </section>
  );
}

FoodDisplay.propTypes = {
  category: PropTypes.string.isRequired,
};

export default FoodDisplay;
