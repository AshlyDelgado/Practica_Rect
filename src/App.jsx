import { Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import InicioPage from "./pages/InicioPage";
import UsuariosPage from "./pages/UsuariosPage";
import ProductosPage from "./pages/ProductosPage";
import ClientesPage from "./pages/ClientesPage";
import ProveedoresPage from "./pages/ProveedoresPage";

function App() {
  return (
    <div style={{ padding: "1rem" }}>
      <p
        style={{
          margin: "0 0 1rem 0",
          fontSize: "1.1rem",
          fontWeight: "bold",
          color: "#1f2937",
        }}
      >
        app: Ashly Delgado
      </p>
      <Menu />

      <Routes>
        <Route path="/" element={<InicioPage />} />
        <Route path="/usuarios" element={<UsuariosPage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/clientes" element={<ClientesPage />} />
        <Route path="/proveedores" element={<ProveedoresPage />} />
      </Routes>
    </div>
  );
}

export default App;
