import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        console.log("🔄 Cargando producto con ID:", id);
        setLoading(true);
        setError('');
        
        // Importar la función
        const apiModule = await import('../../api/api');
        const productData = await apiModule.obtenerProducto(id);
        
        console.log("📦 Datos recibidos:", productData);
        
        if (productData) {
          setProduct(productData);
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

  const handleAddToCart = () => {
    if (product) {
      addItem(product, 1);
      alert(`"${product.nombre}" agregado al carrito 🛒`);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de eliminar "${product.nombre}"?`)) {
      try {
        const apiModule = await import('../../api/api');
        await apiModule.eliminarProducto(id);
        alert('Producto eliminado correctamente');
        navigate('/products');
      } catch (error) {
        console.error('Error eliminando producto:', error);
        alert('Error al eliminar el producto');
      }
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

  if (error || !product) {
    return (
      <section className="container py-5">
        <div className="text-center">
          <h2>Error</h2>
          <p className="text-muted">{error || 'El producto que buscas no existe.'}</p>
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
          <li className="breadcrumb-item active" aria-current="page">
            {product.nombre}
          </li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <img
              src={product.imagenUrl || '/img/default-product.jpg'}
              alt={product.nombre}
              className="card-img-top"
              style={{ height: '400px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = '/img/default-product.jpg';
              }}
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <h1 className="h3 card-title">{product.nombre}</h1>
              
              <div className="mb-3">
                <span className="h2 text-primary fw-bold">
                  ${Number(product.precio || 0).toLocaleString('es-AR')}
                </span>
              </div>

              {product.descripcion && (
                <div className="mb-4">
                  <h5>Descripción</h5>
                  <p className="card-text">{product.descripcion}</p>
                </div>
              )}

              <div className="mb-4">
                <h5>Disponibilidad</h5>
                {product.stock > 0 ? (
                  <span className="badge bg-success fs-6">
                    ✅ En stock: {product.stock} unidades
                  </span>
                ) : (
                  <span className="badge bg-danger fs-6">
                    ❌ Sin stock
                  </span>
                )}
              </div>

              <div className="d-grid gap-2 d-md-flex">
                <button
                  className="btn btn-primary btn-lg flex-fill"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  🛒 Agregar al Carrito
                </button>
                
                <Link
                  to={`/editar/${product.id}`}
                  className="btn btn-warning btn-lg"
                >
                  ✏️ Editar
                </Link>
                
                <button
                  className="btn btn-outline-danger btn-lg"
                  onClick={handleDelete}
                >
                  🗑️ Eliminar
                </button>
              </div>

              <div className="mt-4 pt-3 border-top">
                <Link to="/products" className="btn btn-outline-secondary">
                  ← Volver a Productos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;