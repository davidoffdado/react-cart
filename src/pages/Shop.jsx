import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/Shop.css";

function Shop() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    }
    fetchData();
  }, []);

  return (
    <div className="shop">
      <h1>Shop</h1>
      <div className="products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Shop;
