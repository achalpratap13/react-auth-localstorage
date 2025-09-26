import React, { useEffect, useState } from "react";

const Home = () => {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/carts")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        console.log("API DATA:", data.carts); // Debug
        setCarts(data.carts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (error) return <h2 style={{ textAlign: "center", color: "red" }}>Error: {error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Products Gallery</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {carts.map((cart) =>
          cart.products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                background: "#fff",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" }}
              />
              <h3 style={{ margin: "10px 0 5px" }}>{product.title}</h3>
              <p style={{ margin: "5px 0" }}>Price: ₹{product.price}</p>
              <p style={{ margin: "5px 0" }}>Quantity: {product.quantity}</p>
              <p style={{ margin: "5px 0", fontWeight: "bold" }}>Total: ₹{product.total}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
