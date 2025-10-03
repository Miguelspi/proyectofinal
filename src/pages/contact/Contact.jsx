import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    console.log('Datos del formulario:', data);
    
    // Simulamos el envío
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('¡Mensaje enviado! Te contactaremos pronto.');
      reset();
    } catch (error) {
      alert('Error al enviar el mensaje. Intenta nuevamente.');
    }
  };

  return (
    <section className="container py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>
          <li className="breadcrumb-item active">Contacto</li>
        </ol>
      </nav>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          {/* Tarjeta del formulario */}
          <div className="card border-0 shadow-lg">
            <div className="card-header bg-dark text-white py-3">
              <h2 className="h4 mb-0 text-center">📧 Contáctanos</h2>
            </div>
            
            <div className="card-body p-4">
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Nombre */}
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-semibold">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                    id="nombre"
                    placeholder="Tu nombre completo"
                    {...register('nombre', {
                      required: 'El nombre es obligatorio',
                      minLength: {
                        value: 2,
                        message: 'Mínimo 2 caracteres'
                      }
                    })}
                  />
                  {errors.nombre && (
                    <div className="invalid-feedback d-block">
                      ⚠️ {errors.nombre.message}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email *
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    placeholder="tu@email.com"
                    {...register('email', {
                      required: 'El email es obligatorio',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email no válido'
                      }
                    })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback d-block">
                      ⚠️ {errors.email.message}
                    </div>
                  )}
                </div>

                {/* Asunto */}
                <div className="mb-3">
                  <label htmlFor="asunto" className="form-label fw-semibold">
                    Asunto *
                  </label>
                  <select
                    className={`form-select ${errors.asunto ? 'is-invalid' : ''}`}
                    id="asunto"
                    defaultValue=""
                    {...register('asunto', {
                      required: 'Selecciona un asunto'
                    })}
                  >
                    <option value="" disabled>¿Sobre qué quieres contactarnos?</option>
                    <option value="consulta">Consulta General</option>
                    <option value="producto">Información de Productos</option>
                    <option value="soporte">Soporte Técnico</option>
                    <option value="otros">Otros</option>
                  </select>
                  {errors.asunto && (
                    <div className="invalid-feedback d-block">
                      ⚠️ {errors.asunto.message}
                    </div>
                  )}
                </div>

                {/* Mensaje */}
                <div className="mb-4">
                  <label htmlFor="mensaje" className="form-label fw-semibold">
                    Mensaje *
                  </label>
                  <textarea
                    className={`form-control ${errors.mensaje ? 'is-invalid' : ''}`}
                    id="mensaje"
                    rows="4"
                    placeholder="Escribe tu mensaje aquí..."
                    {...register('mensaje', {
                      required: 'El mensaje es obligatorio',
                      minLength: {
                        value: 10,
                        message: 'Mínimo 10 caracteres'
                      }
                    })}
                  />
                  {errors.mensaje && (
                    <div className="invalid-feedback d-block">
                      ⚠️ {errors.mensaje.message}
                    </div>
                  )}
                </div>

                {/* Botones */}
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-dark btn-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Enviando...
                      </>
                    ) : (
                      '📨 Enviar Mensaje'
                    )}
                  </button>
                  
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                  >
                    Limpiar Formulario
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Información de contacto simple */}
          <div className="text-center mt-4">
            <p className="text-muted">
              ¿Prefieres contactarnos directamente?<br />
              📞 <strong>+54 11 1234-5678</strong> | 
              📧 <strong>info@guardianuniformes.com</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;