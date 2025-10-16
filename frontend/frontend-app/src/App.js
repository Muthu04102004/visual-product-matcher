import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState("");

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Upload new product
  const handleUpload = async () => {
    if (!image || !productName) {
      alert("Please provide a product name and select an image.");
      return;
    }
    const formData = new FormData();
    formData.append("name", productName);
    formData.append("image", image);

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/upload", formData);
      setImage(null);
      setProductName("");
      fetchProducts();
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        Visual Product Matcher
      </h1>

      <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          className="border border-gray-300 p-2 w-full rounded mb-3"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="mb-3"
        />
        <button
          onClick={handleUpload}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded w-full"
        >
          {loading ? "Uploading..." : "Upload Product"}
        </button>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-3 text-center">All Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p._id} className="bg-white p-3 shadow rounded text-center">
            <img
              src={`http://localhost:5000/uploads/${p.image}`}
              alt={p.name}
              className="rounded w-full h-32 object-cover mb-2"
            />
            <p className="font-semibold">{p.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;