import { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
    const [products, setProducts] = useState([]);

    // Fetch products
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/products"
            );
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <h1>Products List</h1>

            {products.length === 0 ? (
                <p>No products found</p>
            ) : (
                products.map((product) => (
                    <div key={product._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
                        <h3>{product.name}</h3>
                        <p>Price: {product.price}</p>
                        <p>{product.description}</p>
                        <p>Category: {product.category}</p>
                        <p>Stock: {product.stock}</p>
                    </div>
                ))
            )}
        </div>
    );
};



export default Products;