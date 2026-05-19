import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Bookings from "./pages/Bookings";
import Coupons from "./pages/Coupons";
import Payment from "./pages/Payment";
import Auth from "./pages/Auth";
import OrderSuccess from "./pages/OrderSuccess";
import Admin from "./pages/Admin";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-cafe-dark text-cafe-cream">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
