import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { adminAuthConfig, API_URL, resolveImageUrl } from "../../config/api";
import "../Add/Add.css";

const categories = ["Salad", "Rolls", "Deserts", "Sandwich", "Cake", "Pure Veg", "Pasta", "Noodles"];

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadFood = async () => {
      try {
        const response = await axios.get(API_URL + "/api/foods/" + id);
        const food = response.data.data;
        setData({
          name: food.name,
          description: food.description,
          price: food.price,
          category: food.category,
          available: food.available !== false,
        });
        setPreview(resolveImageUrl(food.images?.[0]));
      } catch (error) {
        toast.error(error.response?.data?.message || "Food item not found");
        navigate("/list", { replace: true });
      }
    };
    loadFood();
  }, [id, navigate]);

  useEffect(() => {
    if (!image) return undefined;
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const onChange = (event) => {
    const { name, type, checked, value } = event.target;
    setData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));
    if (image) formData.append("image", image);
    try {
      const response = await axios.patch(
        API_URL + "/api/foods/" + id,
        formData,
        adminAuthConfig()
      );
      toast.success(response.data.message);
      navigate("/list");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update food item");
    } finally {
      setSubmitting(false);
    }
  };

  if (!data) return <p className="admin-state">Loading food item...</p>;

  return (
    <div className="add admin-page">
      <div className="admin-page-heading"><p>Menu management</p><h1>Edit Food Item</h1></div>
      <form className="admin-form" onSubmit={submit}>
        <div className="add-img-upload flex-col">
          <span>Product image</span>
          <label htmlFor="edit-image"><img src={preview} alt="Food preview" /></label>
          <input id="edit-image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(event) => setImage(event.target.files?.[0] || null)} />
          <small>Choose a new file only if you want to replace the current image.</small>
        </div>
        <label className="flex-col">Product name<input name="name" value={data.name} onChange={onChange} required /></label>
        <label className="flex-col">Description<textarea name="description" value={data.description} onChange={onChange} rows="5" required /></label>
        <div className="add-category-price">
          <label className="flex-col">Category<select name="category" value={data.category} onChange={onChange}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="flex-col">Price (₹)<input name="price" type="number" min="1" value={data.price} onChange={onChange} required /></label>
        </div>
        <label className="availability-toggle"><input type="checkbox" name="available" checked={data.available} onChange={onChange} /> Available to customers</label>
        <div className="form-actions">
          <button className="secondary-btn" type="button" onClick={() => navigate("/list")}>Cancel</button>
          <button className="add-btn" type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save Changes"}</button>
        </div>
      </form>
    </div>
  );
}

export default Edit;
