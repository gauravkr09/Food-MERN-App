import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import Add from "./pages/Add/Add";
import Edit from "./pages/Edit/Edit";
import List from "./pages/List/List";
import Login from "./pages/Login/Login";
import Orders from "./pages/Orders/Orders";

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("adminUser") || "null");
  } catch {
    return null;
  }
};

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
  const [user, setUser] = useState(readStoredUser);

  const handleLogin = (nextToken, nextUser) => {
    localStorage.setItem("adminToken", nextToken);
    localStorage.setItem("adminUser", JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setToken("");
    setUser(null);
  };

  if (!token) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <ToastContainer position="bottom-right" />
      </>
    );
  }

  return (
    <div className="admin-shell">
      <ToastContainer position="bottom-right" />
      <Navbar user={user} onLogout={logout} />
      <div className="app-content">
        <Sidebar onLogout={logout} />
        <main className="admin-main">
          <Routes>
            <Route path="/" element={<Navigate to="/list" replace />} />
            <Route path="/add" element={<Add />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="/list" element={<List />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="*" element={<Navigate to="/list" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
