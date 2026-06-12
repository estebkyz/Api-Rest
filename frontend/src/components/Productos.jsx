import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const API_URL = 'http://localhost:3000/api/productos-servicios';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    _id: '', nombre: '', descripcion: '', precio: '', tipo: 'Producto'
  });

  const fetchProductos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, precio: Number(formData.precio) })
      });
      setIsModalOpen(false);
      setFormData({ _id: '', nombre: '', descripcion: '', precio: '', tipo: 'Producto' });
      fetchProductos();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('¿Eliminar ítem?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchProductos();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Catálogo de Productos y Servicios</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Nuevo Ítem
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(p => (
              <tr key={p._id}>
                <td><span className="badge badge-primary">{p._id}</span></td>
                <td>
                  <span className={`badge ${p.tipo === 'Servicio' ? 'badge-success' : 'badge-primary'}`}>
                    {p.tipo}
                  </span>
                </td>
                <td>
                  <div style={{ fontWeight: 500 }}>{p.nombre}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.descripcion}</div>
                </td>
                <td style={{ fontWeight: 600 }}>${p.precio.toFixed(2)}</td>
                <td>
                  <button onClick={() => handleDelete(p._id)} className="btn btn-outline" style={{ padding: '6px', color: 'var(--danger)', borderColor: 'var(--danger)' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px' }}>El catálogo está vacío.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass glass-card modal-content">
            <div className="modal-header">
              <h3>Nuevo Producto/Servicio</h3>
              <button className="btn btn-outline" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>ID del Ítem</label>
                  <input required className="input-control" value={formData._id} onChange={e => setFormData({...formData, _id: e.target.value})} />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Tipo</label>
                  <select className="input-control" value={formData.tipo} onChange={e => setFormData({...formData, tipo: e.target.value})}>
                    <option value="Producto">Producto</option>
                    <option value="Servicio">Servicio</option>
                  </select>
                </div>
              </div>
              <div className="input-group">
                <label>Nombre</label>
                <input required className="input-control" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Descripción</label>
                <textarea required className="input-control" rows="3" value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})}></textarea>
              </div>
              <div className="input-group">
                <label>Precio ($)</label>
                <input required type="number" step="0.01" className="input-control" value={formData.precio} onChange={e => setFormData({...formData, precio: e.target.value})} />
              </div>
              <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Productos;
