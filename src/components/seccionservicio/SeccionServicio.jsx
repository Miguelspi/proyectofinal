import React from 'react';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const services = [
    {
      icon: 'bi-shield-check',
      title: 'Uniformes Militares',
      description: 'Fabricación especializada para todas las ramas de las fuerzas armadas y fuerzas de seguridad con materiales de primera calidad.',
      features: ['Resistentes', 'Durables', 'Reglamentarios']
    },
    {
      icon: 'bi-person-badge',
      title: 'Seguridad Privada',
      description: 'Equipamiento completo para empresas de seguridad, vigilancia y protección personal.',
      features: ['Profesionales', 'Identificables', 'Confortables']
    },
    
    {
      icon: 'bi-tools',
      title: 'Personalización',
      description: 'Servicio de bordado, estampado y adaptación según necesidades específicas.',
      features: ['Logos', 'Grados', 'Especialidades']
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            Nuestras Especialidades
          </span>
          <h2 className={styles.title}>
            Soluciones Integrales
          </h2>
          <p className={styles.subtitle}>
            Ofrecemos una amplia gama de uniformes especializados para cada necesidad 
            de las fuerzas de seguridad y armadas.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.cardBody}>
                <div className={styles.cardContent}>
                  <div className={styles.iconContainer}>
                    <i className={`bi ${service.icon} ${styles.icon}`}></i>
                  </div>
                  <div className={styles.content}>
                    <h4 className={styles.cardTitle}>{service.title}</h4>
                    <p className={styles.cardDescription}>{service.description}</p>
                    <div className={styles.features}>
                      {service.features.map((feature, featureIndex) => (
                        <span key={featureIndex} className={styles.featureBadge}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <div className={styles.ctaText}>
              <h5>¿No encontrás lo que necesitás?</h5>
              <p>Desarrollamos uniformes personalizados según tus requerimientos específicos.</p>
            </div>
            <a href="/contact" className={styles.ctaButton}>
              Consultar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;