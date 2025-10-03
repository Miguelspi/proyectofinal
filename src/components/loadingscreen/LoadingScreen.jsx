import React, { useEffect } from 'react';

const LoadingScreen = ({ onLoadingComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  const loadingScreenStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #0c2461 0%, #1e3799 50%, #0c2461 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    fontFamily: 'Arial, sans-serif'
  };

  const contentStyle = {
    textAlign: 'center',
    color: 'white',
    padding: '2rem'
  };

  const logoStyle = {
    width: '150px',
    height: '150px',
    marginBottom: '1.5rem',
    borderRadius: '50%',
    border: '3px solid white',
    objectFit: 'cover',
    backgroundColor: 'white'
  };

  const guardianTextStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    textShadow: '3px 3px 6px rgba(0,0,0,0.5)',
    letterSpacing: '2px'
  };

  const uniformesTextStyle = {
    fontSize: '1.8rem',
    fontWeight: '300',
    marginBottom: '2rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    letterSpacing: '1px'
  };

  const spinnerStyle = {
    width: '4rem',
    height: '4rem',
    border: '4px solid rgba(255,255,255,0.3)',
    borderTop: '4px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '2rem auto'
  };

  const keyframesStyle = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  return (
    <>
      <style>{keyframesStyle}</style>
      <div style={loadingScreenStyle}>
        <div style={contentStyle}>
          
          <img 
            src="/guardian-logo.png.png" 
            alt="Guardián Uniformes"
            style={logoStyle}
            onError={(e) => {
              console.log('Error cargando logo');
             
              e.target.style.display = 'none';
              const container = e.target.parentElement;
              const fallback = document.createElement('div');
              fallback.innerHTML = '🛡️';
              fallback.style.fontSize = '80px';
              fallback.style.marginBottom = '1rem';
              container.insertBefore(fallback, e.target.nextSibling);
            }}
            onLoad={(e) => {
              console.log('Logo cargado correctamente');
            }}
          />
          
          <div style={guardianTextStyle}>
            GUARDIAN
          </div>
          <div style={uniformesTextStyle}>
            UNIFORMES
          </div>
          
          <div style={spinnerStyle}></div>
          
          <p style={{
            marginTop: '1rem',
            fontSize: '1rem',
            opacity: 0.8
          }}>
            Cargando aplicación...
          </p>
        </div>
      </div>
    </>
  );
};

export default LoadingScreen;