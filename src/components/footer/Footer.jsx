import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container">
        
        <div className="row">
          
          {/* =================================================== */}
          {/* COLUMNA 1 (IZQUIERDA): MARCA, ESENCIA Y CONTACTO */}
          {/* Centrado para replicar la imagen y mejorado para móvil */}
          {/* =================================================== */}
          <div className="col-md-6 col-12 mb-5 mb-md-0">
            <div className="d-flex flex-column h-100 align-items-center align-items-md-start text-center text-md-start">
              
              {/* Logo y Esencia */}
              <div className="mb-5">
                <div 
                  className="h3 fw-bold text-uppercase" 
                  style={{ letterSpacing: '2px' }}
                >
                  GUARDIAN
                </div>
                <div 
                  className="text-light-emphasis small fw-light mb-3" 
                  style={{ letterSpacing: '0.5px' }}
                >
                  UNIFORMES
                </div>
                <p className="small text-light-emphasis">
                  UNIFORMES PARA FUERZAS ARMADAS Y SEGURIDAD.
                </p>
                <p className="small text-light-emphasis mt-n2">
                  Envio a todo el pais.
                </p>
              </div>
              
              <hr className="w-50 my-3 border-secondary" />

              {/* Bloque de Contacto */}
              <div className="mt-4">
                <h6 className="fw-bold mb-3 text-uppercase">CONTACTO</h6>
                <div className="d-flex flex-column text-light-emphasis small gap-1">
                  <div>ventas@guardianuniformes.com</div>
                  <div>Teléfono +549 144650-4545</div>
                  
                  {/* WhatsApp */}
                  <div className="mt-2">
                    <small className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-whatsapp text-success"></i>
                      <a
                        className="link-light text-decoration-none"
                        href="https://wa.me/5493876141033"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp Guardian Uniformes"
                      >
                        Nuestro WhatsApp +549 3876141033
                      </a>
                    </small>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* =================================================== */}
          {/* COLUMNA 2 (DERECHA): UBICACIONES, REDES Y LEGAL */}
          {/* =================================================== */}
          <div className="col-md-6 col-12">
            <div className="d-flex flex-column h-100 align-items-center align-items-md-start text-center text-md-start">

              {/* Ubicaciones */}
              <div className="mb-5">
                <h6 className="fw-bold mb-3 text-uppercase">NUESTRAS SUCURSALES</h6>
                <div className="d-flex flex-column text-light-emphasis small gap-1">
                  <div>Buenos Aires, Argentina</div>
                  <div>Jujuy, Argentina</div>
                  <div>Salta, Argentina</div>
                </div>
              </div>
              
              {/* Redes Sociales */}
              <div className="mb-4">
                <h6 className="fw-bold mb-3 text-uppercase">SEGUINOS EN REDES</h6>
                <div className="d-flex gap-4 fs-4">
                  <a href="#" className="text-white text-decoration-none hover-social" aria-label="Instagram">
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="#" className="text-white text-decoration-none hover-social" aria-label="Facebook">
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="#" className="text-white text-decoration-none hover-social" aria-label="LinkedIn">
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href="#" className="text-white text-decoration-none hover-social" aria-label="Twitter">
                    <i className="bi bi-twitter-x"></i>
                  </a>
                </div>
              </div>

              {/* Derechos reservados (Legal) */}
              <div className="mt-auto pt-4 pt-md-5">
                <hr className="my-3 border-secondary" />
                <div className="text-light-emphasis small mb-2">
                  Guardian Uniformes © 2025. Todos los derechos reservados
                </div>
                <div className="text-body-secondary" style={{ fontSize: '0.8rem' }}>
                  <a href="#" className="link-secondary text-decoration-none">Terminos y Condiciones</a> | 
                  <a href="#" className="link-secondary text-decoration-none"> Política de Privacidad</a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;