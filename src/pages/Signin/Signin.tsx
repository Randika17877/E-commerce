import { Link } from "react-router";
import "./Signin.css";

function SignIn() {
  return (
    <main className="signin-container">
      <div className="signin-card">
        <h1>Welcome back</h1>
        <p className="signin-subtitle">
          Sign in to continue shopping.
        </p>

        <form>
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
            />
          </div>

          <div className="signin-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="signin-button">
            Sign In
          </button>
        </form>

        <p className="register-prompt">
          Don't have an account?{" "}
          <Link to="/register">Create account</Link>
        </p>
      </div>
    </main>
  );
}

export default SignIn;