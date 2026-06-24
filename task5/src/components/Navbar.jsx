import { Link } from "react-router-dom";

function Navbar() {
  const cartCount =
    JSON.parse(localStorage.getItem("cart"))?.length || 0;

  return (
    <nav
      style={{
        background: "#111827",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>

        <Link
          to="/products"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "bold",
          }}
        >
          Products
        </Link>
      </div>

      <Link
        to="/cart"
        style={{
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Cart ({cartCount})
      </Link>
    </nav>
  );
}

export default Navbar;