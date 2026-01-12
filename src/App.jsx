import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      {token && <Navbar />}

      <Routes>
        <Route
          path="/login"
          element={token ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
          path="/"
          element={token ? <Home /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/cart"
          element={token ? <Cart /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </>
  );
}
