import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error(error));
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart!");
  };

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "250px",
          height: "250px",
          objectFit: "contain",
        }}
      />

      <h1>{product.title}</h1>

      <h2>${product.price}</h2>

      <p
        style={{
          maxWidth: "700px",
          margin: "20px auto",
        }}
      >
        {product.description}
      </p>

      <button
        onClick={addToCart}
        style={{
          padding: "12px 25px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default ProductDetails;