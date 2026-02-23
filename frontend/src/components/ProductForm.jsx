import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    stock: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/products", formData);
      alert("Product added successfully!");
      navigate("/products"); // redirect to Products page
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        <input name="price" value={formData.price} onChange={handleChange} placeholder="Price" required type="number" />
        <input name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
        <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" required />
        <input name="stock" value={formData.stock} onChange={handleChange} placeholder="Stock" required type="number" />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;