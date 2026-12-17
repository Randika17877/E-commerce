import { SignUp as ClerkSignUp } from "@clerk/react";
import "./Register.css";

function Register() {
  return (
    <div className="register-container">
      <ClerkSignUp
        routing="path"
        path="/register"
        signInUrl="/login"
        fallbackRedirectUrl="/"
      />
    </div>
  );
}

export default Register;
