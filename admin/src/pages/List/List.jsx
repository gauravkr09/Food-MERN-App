import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { adminAuthConfig, API_URL, resolveImageUrl } from "../../config/api";
import "./List.css";

const List = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL + "/api/foods");
      setList(response.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load the menu");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const removeFood = async (foodId, foodName) => {
    if (!window.confirm("Remove " + foodName + " from the menu?")) return;
    try {
      const response = await axios.delete(API_URL + "/api/foods/" + foodId, adminAuthConfig());
      toast.success(response.data.message);
      await fetchList();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to remove the food item");
    }
  };

  const visibleItems = list.filter((item) =>
    String(item.name || "").toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="list admin-page">
      <div className="admin-page-heading list-heading">
        <div><p>Menu management</p><h1>Food List</h1></div>
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search food" aria-label="Search food" />
      </div>
      {loading ? (
        <p className="admin-state">Loading menu...</p>
      ) : !visibleItems.length ? (
        <p className="admin-state">No food items found.</p>
      ) : (
        <div className="list-table">
          <div className="list-table-format title">
            <b>Image</b><b>Name</b><b>Category</b><b>Price</b><b>Availability</b><b>Actions</b>
          </div>
          {visibleItems.map((item) => (
            <div key={item._id} className="list-table-format">
              <img src={resolveImageUrl(item.images?.[0])} alt={item.name} />
              <strong>{item.name}</strong>
              <span>{item.category}</span>
              <span>₹{item.price}</span>
              <span className={item.available === false ? "availability off" : "availability"}>{item.available === false ? "Hidden" : "Available"}</span>
              <div className="list-actions">
                <button type="button" onClick={() => navigate("/edit/" + item._id)} aria-label={"Edit " + item.name}><i className="fa-solid fa-pen" /></button>
                <button className="delete-action" type="button" onClick={() => removeFood(item._id, item.name)} aria-label={"Delete " + item.name}><i className="fa-solid fa-trash" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default List;
