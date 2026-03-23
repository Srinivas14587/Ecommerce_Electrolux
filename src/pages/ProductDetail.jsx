// src/pages/ProductDetail.js
import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [productId]);

  if (error) return <h3>{error}</h3>;
  if (!product) return <h3>Loading...</h3>;

  return (
    <div>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} width="200" alt={product.title} />
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetail;