import { SignIn as ClerkSignIn } from "@clerk/react";
import "./SignIn.css";

function SignIn() {
  return (
    <div className="signin-container">
      <ClerkSignIn
        routing="path"
        path="/login"
        signUpUrl="/register"
        fallbackRedirectUrl="/"
      />
    </div>
  );
}

export default SignIn;
