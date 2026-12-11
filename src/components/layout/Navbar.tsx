import "./Navbar.css";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        shop.co
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        {isAuthenticated && user ? (
          <div className="navbar-user">
            <Link to="/profile" className="navbar-profile">
              <img
                src={user.image}
                alt={user.firstName}
                className="navbar-avatar"
              />
              <span>
                {user.firstName} {user.lastName}
              </span>
            </Link>

            <button
              type="button"
              className="navbar-logout"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="navbar-auth">
            <Link to="/login">Sign In</Link>
            <Link to="/register" className="register-btn">
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;