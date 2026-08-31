import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import { adminAuthConfig, API_URL } from "../../config/api";
import "./Add.css";

const categories = ["Salad", "Rolls", "Deserts", "Sandwich", "Cake", "Pure Veg", "Pasta", "Noodles"];

const initialData = {
  name: "",
  description: "",
  price: "",
  category: "Salad",
  available: true,
};

const Add = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [data, setData] = useState(initialData);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return undefined;
    }
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const onChange = (event) => {
    const { name, type, checked, value } = event.target;
    setData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!image) {
      toast.error("Choose a food image");
      return;
    }
    setSubmitting(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));
    formData.append("image", image);

    try {
      const response = await axios.post(API_URL + "/api/foods", formData, adminAuthConfig());
      toast.success(response.data.message);
      setData(initialData);
      setImage(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add food item");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add admin-page">
      <div className="admin-page-heading">
        <p>Menu management</p>
        <h1>Add Food Item</h1>
      </div>
      <form className="admin-form" onSubmit={onSubmit}>
        <div className="add-img-upload flex-col">
          <span>Product image</span>
          <label htmlFor="image">
            <img src={preview || assets.upload_area} alt={preview ? "Selected food" : "Choose an image"} />
          </label>
          <input
            onChange={(event) => setImage(event.target.files?.[0] || null)}
            accept="image/jpeg,image/png,image/webp,image/gif"
            type="file"
            id="image"
            hidden
          />
          <small>JPG, PNG, WEBP, or GIF. Maximum 4 MB.</small>
        </div>
        <label className="flex-col">Product name<input onChange={onChange} value={data.name} type="text" name="name" required /></label>
        <label className="flex-col">Description<textarea onChange={onChange} value={data.description} name="description" rows="5" required /></label>
        <div className="add-category-price">
          <label className="flex-col">Category
            <select onChange={onChange} value={data.category} name="category">
              {categories.map((category) => <option value={category} key={category}>{category}</option>)}
            </select>
          </label>
          <label className="flex-col">Price (₹)<input onChange={onChange} value={data.price} min="1" step="1" type="number" name="price" required /></label>
        </div>
        <label className="availability-toggle"><input type="checkbox" name="available" checked={data.available} onChange={onChange} /> Available to customers</label>
        <button type="submit" className="add-btn" disabled={submitting}>{submitting ? "Adding..." : "Add Item"}</button>
      </form>
    </div>
  );
};

export default Add;
