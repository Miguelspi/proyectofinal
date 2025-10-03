// src/pages/cart/Cart.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Cart = () => {
  const { 
    cartItems, 
    removeItem, 
    updateQuantity, 
    clearCart, 
    getCartTotal, 
    getTotalItems 
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="container py-5">
        <div className="text-center py-5">
          <div className="mb-4" style={{ fontSize: '4rem' }}>🛒</div>
          <h2 className="mb-3">Tu carrito está vacío</h2>
          <p className="text-muted mb-4">Agrega algunos productos para comenzar tu compra</p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Ver Productos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Carrito de Compras</h2>
            <button 
              className="btn btn-outline-danger btn-sm"
              onClick={clearCart}
            >
              🗑️ Vaciar Carrito
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Lista de productos */}
        <div className="col-lg-8">
          {cartItems.map(item => (
            <div key={item.id} className="card mb-3 shadow-sm">
              <div className="card-body">
                <div className="row align-items-center">
                  {/* Imagen */}
                  <div className="col-md-2">
                    <img
                      src={item.imagenUrl || "/img/default-product.jpg"}
                      alt={item.nombre}
                      className="img-fluid rounded"
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                    />
                  </div>
                  
                  {/* Información del producto */}
                  <div className="col-md-4">
                    <h6 className="card-title mb-1">{item.nombre}</h6>
                    <p className="text-muted small mb-0">
                      ${item.precio?.toLocaleString("es-AR")} c/u
                    </p>
                  </div>
                  
                  {/* Contador de cantidad */}
                  <div className="col-md-3">
                    <div className="d-flex align-items-center">
                      <button 
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="mx-3 fw-bold">{item.quantity}</span>
                      <button 
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Precio total */}
                  <div className="col-md-2 text-center">
                    <span className="fw-bold h6 text-primary">
                      ${((item.precio || 0) * item.quantity).toLocaleString("es-AR")}
                    </span>
                  </div>
                  
                  {/* Botón eliminar */}
                  <div className="col-md-1 text-end">
                    <button 
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeItem(item.id)}
                      title="Eliminar producto"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Resumen de compra */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-4">Resumen de Compra</h5>
              
              {/* Mostrar ambos: productos diferentes y total items */}
              <div className="d-flex justify-content-between mb-2">
                <span>Productos diferentes:</span>
                <span>{cartItems.length}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Total de items:</span>
                <span>{getTotalItems()}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${getCartTotal().toLocaleString("es-AR")}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Envío:</span>
                <span className="text-success">Gratis</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold h5">Total:</span>
                <span className="fw-bold h5 text-primary">
                  ${getCartTotal().toLocaleString("es-AR")}
                </span>
              </div>
              
              <button className="btn btn-primary w-100 btn-lg mb-3">
                💳 Finalizar Compra
              </button>
              
              <Link to="/products" className="btn btn-outline-secondary w-100">
                ← Seguir Comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;