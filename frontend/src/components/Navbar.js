import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#f0f0f0" }}>
      <Link to="/" style={{ margin: "10px" }}>Login</Link>
      <Link to="/menu" style={{ margin: "10px" }}>Menu</Link>
      <Link to="/order" style={{ margin: "10px" }}>Order</Link>
      <Link to="/admin" style={{ margin: "10px" }}>Admin</Link>
    </nav>
  );
}
