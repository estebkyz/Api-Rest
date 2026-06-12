import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, Package, UsersRound } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Clientes from './components/Clientes';
import Proveedores from './components/Proveedores';
import Productos from './components/Productos';
import Ventas from './components/Ventas';
import Compras from './components/Compras';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <div>
            <h1 className="title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>API REST - POS</h1>
          </div>
          
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <LayoutDashboard size={20} /> Dashboard
            </NavLink>
            <NavLink to="/clientes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <Users size={20} /> Clientes
            </NavLink>
            <NavLink to="/proveedores" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <UsersRound size={20} /> Proveedores
            </NavLink>
            <NavLink to="/productos" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <Package size={20} /> Productos / Servicios
            </NavLink>
            <NavLink to="/ventas" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <ShoppingCart size={20} /> Ventas
            </NavLink>
            <NavLink to="/compras" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <ShoppingCart size={20} /> Compras
            </NavLink>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/proveedores" element={<Proveedores />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/ventas" element={<Ventas />} />
            <Route path="/compras" element={<Compras />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
