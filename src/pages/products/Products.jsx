// src/pages/products/Products.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem, getTotalItems } = useCart();
  const navigate = useNavigate();

  async function loadProducts() {
    setLoading(true);
    try {
      const { listarProductos } = await import("../../api/api");
      const data = await listarProductos();
      setProducts(data);
    } catch (error) {
      console.error("Error cargando productos:", error);
    }
    setLoading(false);
  }

  useEffect(() => { 
    loadProducts(); 
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("¿Estás seguro de eliminar este producto?")) return;
    try {
      const { eliminarProducto } = await import("../../api/api");
      await eliminarProducto(id);
      loadProducts();
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  }

  function handleAddToCart(product) {
    addItem(product, 1);
    alert(`"${product.nombre}" agregado al carrito 🛒\nTotal en carrito: ${getTotalItems()} productos`);
  }

  // CORREGIDO: Usar Link en lugar de navigate para Detalle y Editar
  if (loading) return (
    <section className="container py-4">
      <div className="text-center">
        <p>Cargando productos...</p>
      </div>
    </section>
  );

  return (
    <section className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3">Productos</h1>
        <Link to="/crear" className="btn btn-primary btn-sm">
          + Agregar Producto
        </Link>
      </div>

      {/* Debug info */}
      <div className="alert alert-info d-flex justify-content-between align-items-center">
        <span>🛒 Productos en carrito: <strong>{getTotalItems()}</strong></span>
        <Link to="/carrito" className="btn btn-outline-primary btn-sm">
          Ver Carrito
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No hay productos en la base de datos.</p>
          <Link to="/crear" className="btn btn-primary mt-2">
            Agregar primer producto
          </Link>
        </div>
      ) : (
        <div className="row g-3">
          {products.map(product => (
            <div key={product.id} className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="row align-items-center">
                    {/* Imagen */}
                    <div className="col-auto">
                      <img
                        src={product.imagenUrl || "/img/default-product.jpg"}
                        alt={product.nombre}
                        className="rounded"
                        style={{ width: "80px", height: "80px", objectFit: "cover" }}
                      />
                    </div>
                    
                    {/* Información */}
                    <div className="col">
                      <h6 className="card-title mb-1">{product.nombre}</h6>
                      <p className="card-text text-muted small mb-0">
                        {product.descripcion || "Sin descripción"}
                      </p>
                      {product.stock > 0 && (
                        <small className="text-success">Stock disponible: {product.stock}</small>
                      )}
                    </div>
                    
                    {/* Precio */}
                    <div className="col-auto">
                      <span className="h5 mb-0 text-primary fw-bold">
                        ${Number(product.precio || 0).toLocaleString("es-AR")}
                      </span>
                    </div>
                    
                    {/* Botones - CORREGIDO */}
                    <div className="col-auto">
                      <div className="btn-group btn-group-sm" role="group">
                        {/* DETALLE - CORREGIDO: Usar Link */}
                        <Link
                          to={`/product/${product.id}`}
                          className="btn btn-outline-secondary"
                        >
                          Detalle
                        </Link>
                        
                        {/* EDITAR - CORREGIDO: Usar Link */}
                        <Link
                          to={`/editar/${product.id}`}
                          className="btn btn-outline-warning"
                        >
                          Editar
                        </Link>
                        
                        {/* AGREGAR AL CARRITO */}
                        <button 
                          className="btn btn-primary"
                          onClick={() => handleAddToCart(product)}
                          disabled={product.stock === 0}
                        >
                          Agregar al carrito
                        </button>
                        
                        {/* ELIMINAR */}
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => handleDelete(product.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}