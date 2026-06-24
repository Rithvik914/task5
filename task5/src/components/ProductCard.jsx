import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "150px",
          height: "150px",
          objectFit: "contain",
        }}
      />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button
          style={{
            padding: "10px",
            background: "#333",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          View Details
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;