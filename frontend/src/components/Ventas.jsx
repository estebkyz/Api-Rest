import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000/api/ventas';

function Ventas() {
  const [ventas, setVentas] = useState([]);

  const fetchVentas = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setVentas(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVentas();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Historial de Ventas (Clientes)</h2>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID Venta</th>
              <th>Fecha</th>
              <th>Cliente ID</th>
              <th>Total</th>
              <th>Productos/Servicios</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map(v => (
              <tr key={v._id}>
                <td><span className="badge badge-primary">{v._id}</span></td>
                <td>{v.fecha}</td>
                <td>{v.cliente_id}</td>
                <td style={{ fontWeight: 600, color: '#f59e0b' }}>${v.total.toFixed(2)}</td>
                <td>
                  <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem' }}>
                    {v.productos_servicios?.map((ps, idx) => (
                      <li key={idx}>{ps.nombre} (${ps.precio.toFixed(2)})</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
            {ventas.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px' }}>No hay ventas registradas.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Ventas;
