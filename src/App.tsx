import { Routes, Route } from "react-router";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import SignIn from "./pages/Signin";
import Register from "./pages/Register";
import Products, { SingleProductView } from "./pages/Products";
import Cart from "./pages/Cart";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/*" element={<SignIn />} />
        <Route path="/register/*" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<SingleProductView />} /> 
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;