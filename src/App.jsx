import "./App.css";
import { Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio.jsx";
import ProductoDetalle from "./pages/ProductoDetalle.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Moda from "./pages/Moda.jsx";
import Carrito from "./components/Carrito.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";
import ResultadosBusqueda from "./components/ResultadosBusqueda";
import Tecnologia from "./pages/Tecnologia";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/moda" element={<Moda />} />
          <Route path="/tecnologia" element={<Tecnologia />} />
          <Route path="/busqueda" element={<ResultadosBusqueda />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
