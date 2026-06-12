import { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';

const API_URL = 'http://localhost:3000/api/compras';

function Compras() {
  const [compras, setCompras] = useState([]);

  const fetchCompras = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCompras(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCompras();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Historial de Compras (Proveedores)</h2>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID Compra</th>
              <th>Fecha</th>
              <th>Proveedor ID</th>
              <th>Total</th>
              <th>Productos/Servicios</th>
            </tr>
          </thead>
          <tbody>
            {compras.map(c => (
              <tr key={c._id}>
                <td><span className="badge badge-primary">{c._id}</span></td>
                <td>{c.fecha}</td>
                <td>{c.proveedor_id}</td>
                <td style={{ fontWeight: 600, color: '#10b981' }}>${c.total.toFixed(2)}</td>
                <td>
                  <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem' }}>
                    {c.productos_servicios?.map((ps, idx) => (
                      <li key={idx}>{ps.nombre} (${ps.precio.toFixed(2)})</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
            {compras.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px' }}>No hay compras registradas.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Compras;
