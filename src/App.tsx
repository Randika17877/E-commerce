import { Routes, Route } from "react-router";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import SignIn from "./pages/Signin";
import Register from "./pages/Register";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;