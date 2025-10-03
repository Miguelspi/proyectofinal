import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    stock: '',
    descripcion: '',
    imagenUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        console.log("🔄 Cargando producto para editar ID:", id);
        setLoading(true);
        setError('');
        
        const apiModule = await import('../../api/api');
        const product = await apiModule.obtenerProducto(id);
        
        console.log("📦 Producto cargado:", product);
        
        if (product) {
          setFormData({
            nombre: product.nombre || '',
            precio: product.precio || '',
            stock: product.stock || '',
            descripcion: product.descripcion || '',
            imagenUrl: product.imagenUrl || ''
          });
        } else {
          setError('Producto no encontrado');
        }
      } catch (err) {
        console.error('💥 Error cargando producto:', err);
        setError('Error al cargar el producto: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    } else {
      setError('ID de producto no válido');
      setLoading(false);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre.trim() || !formData.precio) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    try {
      setSaving(true);
      const apiModule = await import('../../api/api');
      
      const success = await apiModule.actualizarProducto(id, {
        nombre: formData.nombre.trim(),
        precio: Number(formData.precio),
        stock: Number(formData.stock) || 0,
        descripcion: formData.descripcion.trim(),
        imagenUrl: formData.imagenUrl.trim()
      });

      if (success) {
        alert('✅ Producto actualizado correctamente');
        navigate(`/product/${id}`);
      } else {
        throw new Error('No se pudo actualizar el producto');
      }
    } catch (error) {
      console.error('Error actualizando producto:', error);
      alert('❌ Error al actualizar el producto');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando producto...</p>
          <small className="text-muted">ID: {id}</small>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container py-5">
        <div className="text-center">
          <h2>Error</h2>
          <p className="text-muted">{error}</p>
          <div className="mt-3">
            <Link to="/products" className="btn btn-primary me-2">
              Volver a Productos
            </Link>
            <Link to="/" className="btn btn-outline-secondary">
              Ir al Inicio
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-4">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/products">Productos</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to={`/product/${id}`}>{formData.nombre}</Link>
          </li>
          <li className="breadcrumb-item active">Editar</li>
        </ol>
      </nav>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">✏️ Editar Producto</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label">
                    Nombre del Producto *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="precio" className="form-label">
                        Precio *
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">$</span>
                        <input
                          type="number"
                          className="form-control"
                          id="precio"
                          name="precio"
                          value={formData.precio}
                          onChange={handleChange}
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="stock" className="form-label">
                        Stock
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="descripcion" className="form-label">
                    Descripción
                  </label>
                  <textarea
                    className="form-control"
                    id="descripcion"
                    name="descripcion"
                    rows="4"
                    value={formData.descripcion}
                    onChange={handleChange}
                    placeholder="Describe el producto..."
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="imagenUrl" className="form-label">
                    URL de la Imagen
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id="imagenUrl"
                    name="imagenUrl"
                    value={formData.imagenUrl}
                    onChange={handleChange}
                    placeholder="https://ejemplo.com/imagen.jpg"
                  />
                  {formData.imagenUrl && (
                    <div className="mt-2">
                      <small className="text-muted">Vista previa:</small>
                      <img
                        src={formData.imagenUrl}
                        alt="Vista previa"
                        className="img-thumbnail mt-1"
                        style={{ maxHeight: '100px' }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Link
                    to={`/product/${id}`}
                    className="btn btn-outline-secondary me-md-2"
                  >
                    Cancelar
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Guardando...
                      </>
                    ) : (
                      '💾 Guardar Cambios'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditProduct;