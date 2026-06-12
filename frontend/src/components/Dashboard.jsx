import { useEffect, useState } from 'react';
import { Users, UsersRound, ShoppingCart, Package } from 'lucide-react';

const API_URL = 'http://localhost:3000/api';

function Dashboard() {
  const [stats, setStats] = useState({ clientes: 0, proveedores: 0, productos: 0, ventas: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [resClientes, resProveedores, resProductos, resVentas] = await Promise.all([
          fetch(`${API_URL}/clientes`),
          fetch(`${API_URL}/proveedores`),
          fetch(`${API_URL}/productos-servicios`),
          fetch(`${API_URL}/ventas`)
        ]);
        
        const clientes = await resClientes.json();
        const proveedores = await resProveedores.json();
        const productos = await resProductos.json();
        const ventas = await resVentas.json();

        setStats({
          clientes: clientes.length || 0,
          proveedores: proveedores.length || 0,
          productos: productos.length || 0,
          ventas: ventas.length || 0
        });
      } catch (error) {
        console.error("Error cargando estadísticas", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '32px' }}>Dashboard</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        
        {/* Card Clientes */}
        <div className="glass glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '12px', borderRadius: '12px', color: '#c4b5fd' }}>
              <Users size={24} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Clientes Totales</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', margin: 0 }}>{stats.clientes}</p>
        </div>

        {/* Card Proveedores */}
        <div className="glass glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '12px', borderRadius: '12px', color: '#93c5fd' }}>
              <UsersRound size={24} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Proveedores</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', margin: 0 }}>{stats.proveedores}</p>
        </div>

        {/* Card Productos */}
        <div className="glass glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '12px', borderRadius: '12px', color: '#6ee7b7' }}>
              <Package size={24} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Catálogo</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', margin: 0 }}>{stats.productos}</p>
        </div>

        {/* Card Ventas */}
        <div className="glass glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '12px', borderRadius: '12px', color: '#fcd34d' }}>
              <ShoppingCart size={24} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Ventas Registradas</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', margin: 0 }}>{stats.ventas}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
