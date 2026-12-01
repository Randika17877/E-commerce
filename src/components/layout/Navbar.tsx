import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        shop.co
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/login">Sign In</Link>
        <Link to="/register" className="register-btn">
          Register
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;