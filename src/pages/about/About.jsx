import React from 'react';

const AboutCompact = () => {
  return (
    <div className="bg-light min-vh-100 pt-5">
      {/* Header */}
      <div className="bg-dark text-white py-4 mb-5">
        <div className="container">
          <h1 className="text-uppercase fw-bold mb-0" style={{ letterSpacing: '3px' }}>
            GUARDIAN <span className="text-warning">UNIFORMES</span>
          </h1>
          <p className="text-light-emphasis mb-0">Sobre Nosotros - Alcance Nacional</p>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h3 className="fw-bold mb-3 text-uppercase" style={{ letterSpacing: '1px' }}>
                  Quiénes Somos
                </h3>
                <p className="text-muted mb-4">
                  Guardian Uniformes es una empresa argentina líder en la fabricación 
                  y distribución de uniformes para fuerzas armadas y seguridad. 
                  Con operaciones estratégicas en Jujuy, Salta y Buenos Aires, 
                  llegamos a todo el país con productos de la más alta calidad.
                </p>

                <h4 className="fw-bold mb-3 text-uppercase" style={{ letterSpacing: '1px' }}>
                  Nuestra Presencia
                </h4>
                <div className="row text-center mb-4">
                  <div className="col-md-4 mb-3">
                    <div className="border p-3 rounded">
                      <i className="bi bi-geo-alt-fill text-warning fs-2"></i>
                      <h5 className="fw-bold mt-2">Jujuy</h5>
                      <small className="text-muted">Planta Principal</small>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="border p-3 rounded">
                      <i className="bi bi-geo-alt-fill text-warning fs-2"></i>
                      <h5 className="fw-bold mt-2">Salta</h5>
                      <small className="text-muted">Centro de Distribución</small>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="border p-3 rounded">
                      <i className="bi bi-building text-warning fs-2"></i>
                      <h5 className="fw-bold mt-2">Buenos Aires</h5>
                      <small className="text-muted">Sede Administrativa</small>
                    </div>
                  </div>
                </div>

                <div className="alert alert-warning text-center">
                  <i className="bi bi-truck me-2"></i>
                  <strong>Envíos a todo el país</strong> - Llegamos a todas las provincias argentinas
                </div>

                <h4 className="fw-bold mb-3 text-uppercase" style={{ letterSpacing: '1px' }}>
                  Compromiso Nacional
                </h4>
                <p className="text-muted">
                  Nuestro compromiso es equipar a las fuerzas de seguridad y armadas 
                  en cada provincia argentina con uniformes que cumplan con los más 
                  altos estándares de calidad, durabilidad y profesionalismo.
                </p>
              </div>
            </div>

            {/* Contacto Rápido */}
            <div className="text-center">
              <p className="text-muted mb-3">
                ¿Necesitas uniformes en tu ciudad? Coordinamos envíos a todo el país.
              </p>
              <a href="/contact" className="btn btn-dark btn-lg px-4 me-3">
                Contáctanos
              </a>
              <a href="/products" className="btn btn-outline-dark btn-lg px-4">
                Ver Productos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutCompact;