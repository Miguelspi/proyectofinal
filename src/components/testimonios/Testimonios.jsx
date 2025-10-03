import React from 'react';
import styles from './TestimonialsSection.module.css';


import testimonio1 from '../images/testimonio1.jpg';
import testimonio2 from '../images/testimonio2.jpg';
import testimonio3 from '../images/testimonio3.jpg';
import testimonio4 from '../images/testimonio4.jpg';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Comandante Martínez",
      position: "Fuerza Aérea Argentina",
      image: testimonio1,
      text: "Los uniformes Guardian han superado nuestras expectativas en calidad y durabilidad. Materiales de primera para nuestras operaciones.",
      rating: 5
    },
    {
      id: 2,
      name: "Capitán Rodríguez",
      position: "Policía Federal",
      image: testimonio2,
      text: "Trabajamos con Guardian Uniformes hace más de 5 años. Su atención al detalle y cumplimiento en los plazos es excepcional.",
      rating: 5
    },
    {
      id: 3,
      name: "Teniente Gómez",
      position: "Ejército Argentino",
      image: testimonio3,
      text: "El confort y resistencia de sus uniformes es incomparable. Nuestro personal opera con mayor comodidad en todas las condiciones.",
      rating: 4
    },
    {
      id: 4,
      name: "Directora López",
      position: "Seguridad Privada",
      image: testimonio4,
      text: "La personalización de nuestros uniformes corporativos fue perfecta. Guardian entendió exactamente lo que necesitábamos.",
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index} 
        className={`bi ${index < rating ? 'bi-star-fill' : 'bi-star'} ${styles.star}`}
      ></i>
    ));
  };

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            Testimonios
          </span>
          <h2 className={styles.title}>
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className={styles.subtitle}>
            Instituciones y profesionales que confían en la calidad de nuestros uniformes
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>
                <i className="bi bi-quote"></i>
              </div>
              
              <div className={styles.testimonialContent}>
                <p className={styles.testimonialText}>
                  "{testimonial.text}"
                </p>
                
                <div className={styles.rating}>
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              <div className={styles.testimonialAuthor}>
                <div className={styles.authorImage}>
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className={styles.avatar}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = styles.avatarFallback;
                      fallback.textContent = testimonial.name.split(' ').map(n => n[0]).join('');
                      e.target.parentNode.appendChild(fallback);
                    }}
                  />
                  <div className={styles.avatarFallback} style={{display: 'none'}}>
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className={styles.authorInfo}>
                  <h4 className={styles.authorName}>{testimonial.name}</h4>
                  <p className={styles.authorPosition}>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <div className={styles.ctaText}>
              <h3>¿Listo para experimentar la calidad Guardian?</h3>
              <p>Únete a las instituciones que ya confían en nosotros</p>
            </div>
            <div className={styles.ctaButtons}>
              <a href="/contact" className={styles.primaryButton}>
                Solicitar Muestras
              </a>
              <a href="/products" className={styles.secondaryButton}>
                Ver Productos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;