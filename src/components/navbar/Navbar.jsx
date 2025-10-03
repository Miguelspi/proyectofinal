// src/components/navbar/NavbarApp.jsx
import React, { useState } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const NavbarApp = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { getTotalItems } = useCart();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
      setSearchQuery('');
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="md" sticky="top">
      <Container>
        
        <NavLink to="/" className="navbar-brand d-flex align-items-center gap-2">
          <img 
            src="/guardian-logo.png.png" 
            alt="Guardián Uniformes" 
            width="40" 
            height="40"
            className="rounded-circle border border-white"
            onError={(e) => {
              e.target.style.display = 'none';
              const shield = e.target.parentNode.querySelector('.logo-fallback');
              if (shield) shield.style.display = 'block';
            }}
          />
          <div className="logo-fallback" style={{display: 'none', fontSize: '24px'}}>
            🛡️
          </div>
          <div className="d-flex flex-column">
            <span className="fw-bold">GUARDIAN</span>
            <span className="small opacity-75">UNIFORMES</span>
          </div>
        </NavLink>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          
          <div className="position-relative me-3">
            <span className="position-absolute top-50 start-0 translate-middle-y ps-2 text-muted">
              🔍
            </span>
            <input
              type="text"
              className="form-control ps-4"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearch}
              style={{ width: '200px' }}
            />
          </div>

          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/products">Productos</Nav.Link>
            <Nav.Link as={NavLink} to="/about">Nosotros</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contacto</Nav.Link>
            
            <Nav.Link as={NavLink} to="/carrito" className="position-relative">
              🛒 Carrito
              {getTotalItems() > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {getTotalItems()}
                  <span className="visually-hidden">items en el carrito</span>
                </span>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarApp;