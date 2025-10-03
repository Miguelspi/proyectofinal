import React from 'react';
import styles from './BenefitsSection.module.css';

const BenefitsSection = () => {
  const benefits = [
    {
      number: '01',
      title: 'Calidad Superior',
      description: 'Materiales de primera calidad que garantizan durabilidad y confort en condiciones extremas.',
      icon: 'bi-award-fill'
    },
    {
      number: '02',
      title: 'Envío Nacional',
      description: 'Llegamos a todas las provincias argentinas con nuestra logística especializada.',
      icon: 'bi-truck'
    },
    {
      number: '03',
      title: 'Asesoramiento',
      description: 'Nuestros expertos te ayudan a elegir el uniforme perfecto para tus necesidades.',
      icon: 'bi-headset'
    },
    {
      number: '04',
      title: 'Garantía',
      description: 'Todos nuestros productos cuentan con garantía de fabricación y calidad.',
      icon: 'bi-shield-check'
    }
  ];

  const stats = [
    { number: '15+', label: 'Años de Experiencia' },
    { number: '25K+', label: 'Uniformes Entregados' },
    { number: '3', label: 'Provincias con Sede' },
    { number: '100%', label: 'Cobertura Nacional' }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className="row">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div>
              <span className={styles.badge}>
                Por Qué Elegirnos
              </span>
              <h2 className={styles.title}>
                Ventajas Guardian
              </h2>
              <p className={styles.description}>
                Somos más que proveedores, somos socios estratégicos en el equipamiento 
                de las fuerzas que protegen nuestro país. Nuestra experiencia y compromiso 
                nos diferencian.
              </p>

              <div className={styles.benefitsList}>
                {benefits.map((benefit, index) => (
                  <div key={index} className={styles.benefitItem}>
                    <div className={styles.numberBadge}>
                      {benefit.number}
                    </div>
                    <div className={styles.benefitContent}>
                      <div className={styles.benefitHeader}>
                        <i className={`bi ${benefit.icon} ${styles.benefitIcon}`}></i>
                        <h5 className={styles.benefitTitle}>{benefit.title}</h5>
                      </div>
                      <p className={styles.benefitDescription}>{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className={styles.statsCard}>
              <h3 className={styles.statsTitle}>
                En Números
              </h3>
              
              <div className={styles.statsGrid}>
                {stats.map((stat, index) => (
                  <div key={index} className={styles.statItem}>
                    <div className={styles.statNumber}>{stat.number}</div>
                    <p className={styles.statLabel}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className={styles.coverageSection}>
                <h5 className={styles.coverageTitle}>Áreas de Cobertura</h5>
                <div className={styles.coverageGrid}>
                  <div className={styles.coverageItem}>
                    <i className={`bi bi-check-circle-fill ${styles.coverageIcon}`}></i>
                    <span className={styles.coverageText}>Jujuy</span>
                  </div>
                  <div className={styles.coverageItem}>
                    <i className={`bi bi-check-circle-fill ${styles.coverageIcon}`}></i>
                    <span className={styles.coverageText}>Salta</span>
                  </div>
                  <div className={styles.coverageItem}>
                    <i className={`bi bi-check-circle-fill ${styles.coverageIcon}`}></i>
                    <span className={styles.coverageText}>Buenos Aires</span>
                  </div>
                  <div className={styles.coverageItem}>
                    <i className={`bi bi-check-circle-fill ${styles.coverageIcon}`}></i>
                    <span className={styles.coverageText}>Todo el País</span>
                  </div>
                </div>
              </div>

              <a href="/about" className={styles.ctaButton}>
                Conocer Más
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;