import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const API_URL = 'http://localhost:3000/api/proveedores';

function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    _id: '', nombre: '', apellido: '', correo: '', telefono: '', direccion: ''
  });

  const fetchProveedores = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProveedores(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProveedores();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, compras: [] })
      });
      setIsModalOpen(false);
      setFormData({ _id: '', nombre: '', apellido: '', correo: '', telefono: '', direccion: '' });
      fetchProveedores();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('¿Eliminar proveedor?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchProveedores();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Gestión de Proveedores</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Nuevo Proveedor
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Contacto</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {proveedores.map(p => (
              <tr key={p._id}>
                <td><span className="badge badge-primary">{p._id}</span></td>
                <td>{p.nombre} {p.apellido}</td>
                <td>
                  <div style={{ fontSize: '0.85rem' }}>{p.correo}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{p.telefono}</div>
                </td>
                <td>{p.direccion}</td>
                <td>
                  <button onClick={() => handleDelete(p._id)} className="btn btn-outline" style={{ padding: '6px', color: 'var(--danger)', borderColor: 'var(--danger)' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {proveedores.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px' }}>No hay proveedores registrados.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass glass-card modal-content">
            <div className="modal-header">
              <h3>Nuevo Proveedor</h3>
              <button className="btn btn-outline" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>ID Proveedor</label>
                <input required className="input-control" value={formData._id} onChange={e => setFormData({...formData, _id: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Nombre</label>
                  <input required className="input-control" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Apellido</label>
                  <input required className="input-control" value={formData.apellido} onChange={e => setFormData({...formData, apellido: e.target.value})} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Correo</label>
                  <input required type="email" className="input-control" value={formData.correo} onChange={e => setFormData({...formData, correo: e.target.value})} />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Teléfono</label>
                  <input required className="input-control" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
                </div>
              </div>
              <div className="input-group">
                <label>Dirección</label>
                <input required className="input-control" value={formData.direccion} onChange={e => setFormData({...formData, direccion: e.target.value})} />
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

export default Proveedores;
