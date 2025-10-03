import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const CreateProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    stock: '',
    descripcion: '',
    imagenUrl: ''
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.nombre.trim()) {
      alert('El nombre del producto es obligatorio');
      return;
    }

    if (!formData.precio || Number(formData.precio) <= 0) {
      alert('El precio debe ser mayor a 0');
      return;
    }

    try {
      setSaving(true);
      const { crearProducto } = await import('../../api/api');
      
      const newProductId = await crearProducto({
        nombre: formData.nombre.trim(),
        precio: Number(formData.precio),
        stock: Number(formData.stock) || 0,
        descripcion: formData.descripcion.trim(),
        imagenUrl: formData.imagenUrl.trim()
      });

      if (newProductId) {
        alert('✅ Producto creado correctamente');
        navigate('/products');
      } else {
        throw new Error('No se pudo crear el producto');
      }
    } catch (error) {
      console.error('Error creando producto:', error);
      alert('❌ Error al crear el producto');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      precio: '',
      stock: '',
      descripcion: '',
      imagenUrl: ''
    });
  };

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
          <li className="breadcrumb-item active">Agregar Producto</li>
        </ol>
      </nav>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">➕ Agregar Nuevo Producto</h2>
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
                    placeholder="Ej: Zapatos deportivos"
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
                          placeholder="0.00"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="stock" className="form-label">
                        Stock Inicial
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        placeholder="0"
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
                    placeholder="Describe las características del producto..."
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
                    placeholder="https://ejemplo.com/imagen-producto.jpg"
                  />
                  <div className="form-text">
                    Opcional. Ingresa la URL de una imagen para el producto.
                  </div>
                  
                  {formData.imagenUrl && (
                    <div className="mt-2">
                      <small className="text-muted">Vista previa:</small>
                      <img
                        src={formData.imagenUrl}
                        alt="Vista previa"
                        className="img-thumbnail mt-1 d-block"
                        style={{ maxHeight: '150px' }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button
                    type="button"
                    className="btn btn-outline-secondary me-md-2"
                    onClick={handleReset}
                  >
                    🔄 Limpiar
                  </button>
                  <Link
                    to="/products"
                    className="btn btn-outline-danger me-md-2"
                  >
                    ❌ Cancelar
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Creando...
                      </>
                    ) : (
                      '➕ Crear Producto'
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

export default CreateProduct;