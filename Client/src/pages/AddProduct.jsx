import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setForm({ ...form, images: e.target.files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "images") {
          for (let file of value) data.append("images", file);
        } else {
          data.append(key, value);
        }
      });
      await api.post("/product", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product added!");
      navigate("/products");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 border rounded space-y-4">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full p-2 border" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border" />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" className="w-full p-2 border" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full p-2 border" />
      <input name="brand" value={form.brand} onChange={handleChange} placeholder="Brand" className="w-full p-2 border" />
      <input name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" type="number" className="w-full p-2 border" required />
      <input name="images" type="file" multiple onChange={handleImageChange} className="w-full p-2 border" />
      <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700" disabled={loading}>
        {loading ? "Adding..." : "Add Product"}
      </button>
    </form>
  );
};

export default AddProduct;