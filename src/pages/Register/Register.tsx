import { Link } from "react-router";
import "./Register.css";

function Register() {
  return (
    <main className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>Create an account</h1>
          <p>Join us and discover something you'll love.</p>
        </div>

        <form>
          <div className="form-group">
            <label htmlFor="fullName">Full name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
            />
            <span className="input-hint">
              Must contain at least 8 characters.
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <p className="login-prompt">
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>

        <p className="terms-text">
          By creating an account, you agree to our Terms of Service
          and Privacy Policy.
        </p>
      </div>
    </main>
  );
}

export default Register;

