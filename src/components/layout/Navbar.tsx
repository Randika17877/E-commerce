import "./Navbar.css";
import { Link } from "react-router";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/react";

function Navbar() {
  const { user, isLoaded } = useUser();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        shop.co
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>

        <div className="navbar-auth">
          {!isLoaded ? null : (
            <>
              <Show when="signed-out">
                <SignInButton mode="redirect">
                  <button type="button">Sign In</button>
                </SignInButton>

                <SignUpButton mode="redirect">
                  <button type="button">Register</button>
                </SignUpButton>
              </Show>

              <Show when="signed-in">
                <div className="navbar-user">
                  <span>Hello, {user?.firstName || "Customer"}</span>
                  <UserButton />
                </div>
              </Show>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
