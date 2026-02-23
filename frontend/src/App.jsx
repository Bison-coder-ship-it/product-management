import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  // Products state
  const [products, setProducts] = useState([]);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    stock: "",
  });

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/products");
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/products", formData);
      alert("Product added successfully!");
      setFormData({
        name: "",
        price: "",
        description: "",
        category: "",
        stock: "",
      });
      fetchProducts(); // Refresh list
    } catch (error) {
      console.log(error);
    }
  };

  // Handle delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      alert("Product deleted successfully!");
      fetchProducts(); // Refresh list
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h1>Product Management App</h1>

      {/* Add Product Form */}
      <div style={{ marginBottom: "30px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
          <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" required />
          <input name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
          <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" required />
          <input name="stock" type="number" value={formData.stock} onChange={handleChange} placeholder="Stock" required />
          <button type="submit" style={{ padding: "10px", background: "green", color: "white", cursor: "pointer" }}>Add Product</button>
        </form>
      </div>

      {/* Products List */}
      <div>
        <h2>Products List</h2>
        {products.length === 0 ? (
          <p>No products found</p>
        ) : (
          products.map((product) => (
            <div key={product._id} style={{ border: "1px solid black", margin: "10px 0", padding: "10px", borderRadius: "6px" }}>
              <h3>{product.name}</h3>
              <p>Price: {product.price}</p>
              <p>{product.description}</p>
              <p>Category: {product.category}</p>
              <p>Stock: {product.stock}</p>
              <button onClick={() => handleDelete(product._id)} style={{ padding: "5px 10px", background: "red", color: "white", cursor: "pointer" }}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;







