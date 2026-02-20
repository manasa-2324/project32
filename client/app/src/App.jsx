import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Sell from "./pages/Sell.jsx";
import Profile from "./pages/Profile.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import ChatWindow from "./pages/ChatWindow";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
  <Route path="/product/:id" element={<ProductDetail />} />
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/sell" element={<Sell />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/chat/:sellerId" element={<ChatWindow />} />
</Routes>

    </BrowserRouter>
  );
}

export default App;
