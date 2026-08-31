import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Footer from "./components/Footer/Footer";
import Loader from "./components/Loader/Loader";
import Login from "./components/Login/Login";
import Navbar from "./components/Navbar/Navbar";
import Cart from "./components/pages/Cart/Cart";
import Home from "./components/pages/Home/Home";
import MyOrders from "./components/pages/MyOrders/MyOrders";
import PaymentSuccess from "./components/pages/PaymentSuccess/PaymentSuccess";
import PlaceOrder from "./components/pages/PlaceOrder/PlaceOrder";
import { useStore } from "./context/StoreContext";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const { loadingFoods } = useStore();

  return (
    <BrowserRouter>
      {showLogin && <Login setShowLogin={setShowLogin} />}
      <Navbar setShowLogin={setShowLogin} />
      <main className="site-main">
        {loadingFoods ? (
          <Loader />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/cart"
              element={<Cart onLoginRequired={() => setShowLogin(true)} />}
            />
            <Route
              path="/order"
              element={<PlaceOrder onLoginRequired={() => setShowLogin(true)} />}
            />
            <Route
              path="/my-orders"
              element={<MyOrders onLoginRequired={() => setShowLogin(true)} />}
            />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={3000} />
    </BrowserRouter>
  );
}

export default App;
