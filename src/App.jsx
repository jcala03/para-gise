import React, { useState, useEffect } from 'react';

export default function App() {
  const [petalos, setPetalos] = useState([
    { id: 1, activo: true, rotacion: 0, cayendo: false },
    { id: 2, activo: true, rotacion: 60, cayendo: false },
    { id: 3, activo: true, rotacion: 120, cayendo: false },
    { id: 4, activo: true, rotacion: 180, cayendo: false },
    { id: 5, activo: true, rotacion: 240, cayendo: false },
    { id: 6, activo: true, rotacion: 300, cayendo: false }
  ]);
  
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const quitarPetalo = (id) => {
    setPetalos(petalos.map(p => 
      p.id === id ? { ...p, cayendo: true } : p
    ));
    
    setTimeout(() => {
      setPetalos(prev => prev.map(p => 
        p.id === id ? { ...p, activo: false } : p
      ));
    }, 1000);
  };

  // Detectar cuando caen todos los pétalos
  useEffect(() => {
    const petalosActivos = petalos.filter(p => p.activo).length;
    if (petalosActivos === 0) {
      setTimeout(() => {
        setMostrarAlerta(true);
      }, 600);
    }
  }, [petalos]);

  const handleNoTocar = () => {
    window.location.href = 'https://freeimage.host/i/qHL0pqP';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex items-center justify-center p-8 overflow-hidden">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-teal-800 mb-12 drop-shadow-md">
          Una flor
        </h1>
        <h2>Las primeras de este año jajajaja</h2>
        
        <div className="relative inline-block">
          {/* Tallo - pegado a la flor */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[335px] w-4 h-48 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full shadow-lg z-0" />
          
          {/* Contenedor de la flor */}
          <div className="relative">
            <svg width="500" height="500" viewBox="0 0 500 500" className="drop-shadow-2xl">
              {/* Pétalos externos grandes */}
              {petalos.map((petalo) => (
                petalo.activo && (
                  <g
                    key={petalo.id}
                    onClick={() => quitarPetalo(petalo.id)}
                    className="cursor-pointer"
                    style={{ 
                      transformOrigin: '250px 250px',
                      animation: petalo.cayendo ? 'caer 1s ease-in forwards' : 'none'
                    }}
                  >
                    <g transform={`rotate(${petalo.rotacion}, 250, 250)`}>
                      {/* Pétalo principal */}
                      <ellipse
                        cx="250"
                        cy="130"
                        rx="60"
                        ry="90"
                        fill="url(#gradientPetalo)"
                        stroke="#2dd4bf"
                        strokeWidth="3"
                        className="transition-all duration-300 hover:scale-110"
                        style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                      />
                      {/* Brillo interno del pétalo */}
                      <ellipse
                        cx="250"
                        cy="130"
                        rx="40"
                        ry="60"
                        fill="rgba(255,255,255,0.5)"
                      />
                      {/* Venas del pétalo */}
                      <path
                        d="M 250 90 Q 255 130 250 170"
                        stroke="rgba(20, 184, 166, 0.3)"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M 250 90 Q 240 130 250 170"
                        stroke="rgba(20, 184, 166, 0.3)"
                        strokeWidth="2"
                        fill="none"
                      />
                    </g>
                  </g>
                )
              ))}
              
              {/* Pétalos internos (segunda capa) */}
              {petalos.map((petalo) => (
                petalo.activo && (
                  <g
                    key={`inner-${petalo.id}`}
                    onClick={() => quitarPetalo(petalo.id)}
                    className="cursor-pointer"
                    style={{ 
                      transformOrigin: '250px 250px',
                      animation: petalo.cayendo ? 'caer 1s ease-in forwards' : 'none'
                    }}
                  >
                    <g transform={`rotate(${petalo.rotacion + 30}, 250, 250)`}>
                      <ellipse
                        cx="250"
                        cy="170"
                        rx="55"
                        ry="75"
                        fill="url(#gradientPetalo2)"
                        stroke="#5eead4"
                        strokeWidth="2.5"
                        opacity="0.95"
                        className="transition-all duration-300 hover:scale-110"
                      />
                      <ellipse
                        cx="250"
                        cy="170"
                        rx="35"
                        ry="50"
                        fill="rgba(255,255,255,0.4)"
                      />
                    </g>
                  </g>
                )
              ))}
              
              {/* Centro de la orquídea (labelo) */}
              <g>
                {/* Labelo exterior */}
                <ellipse
                  cx="250"
                  cy="250"
                  rx="65"
                  ry="85"
                  fill="url(#gradientCentro)"
                  stroke="#0d9488"
                  strokeWidth="4"
                  style={{ filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.15))' }}
                />
                {/* Labelo medio */}
                <ellipse
                  cx="250"
                  cy="255"
                  rx="45"
                  ry="60"
                  fill="rgba(240, 253, 250, 0.8)"
                />
                {/* Columna (parte central característica) */}
                <ellipse
                  cx="250"
                  cy="245"
                  rx="25"
                  ry="35"
                  fill="url(#gradientColumna)"
                  stroke="#14b8a6"
                  strokeWidth="2"
                />
                {/* Manchas características de orquídea */}
                <circle cx="235" cy="240" r="5" fill="#0d9488" opacity="0.7" />
                <circle cx="265" cy="240" r="5" fill="#0d9488" opacity="0.7" />
                <circle cx="250" cy="255" r="4" fill="#0d9488" opacity="0.6" />
                <circle cx="240" cy="250" r="3" fill="#0d9488" opacity="0.5" />
                <circle cx="260" cy="250" r="3" fill="#0d9488" opacity="0.5" />
                {/* Detalles adicionales */}
                <ellipse 
                  cx="250" 
                  cy="245" 
                  rx="20" 
                  ry="12" 
                  fill="#14b8a6" 
                  opacity="0.3" 
                />
              </g>
              
              {/* Gradientes */}
              <defs>
                <radialGradient id="gradientPetalo">
                  <stop offset="0%" stopColor="#ccfbf1" />
                  <stop offset="30%" stopColor="#99f6e4" />
                  <stop offset="60%" stopColor="#5eead4" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </radialGradient>
                
                <radialGradient id="gradientPetalo2">
                  <stop offset="0%" stopColor="#a7f3d0" />
                  <stop offset="50%" stopColor="#6ee7b7" />
                  <stop offset="100%" stopColor="#34d399" />
                </radialGradient>
                
                <radialGradient id="gradientCentro">
                  <stop offset="0%" stopColor="#f0fdfa" />
                  <stop offset="40%" stopColor="#ccfbf1" />
                  <stop offset="70%" stopColor="#99f6e4" />
                  <stop offset="100%" stopColor="#5eead4" />
                </radialGradient>
                
                <radialGradient id="gradientColumna">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#ccfbf1" />
                  <stop offset="100%" stopColor="#99f6e4" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Alerta elegante y minimalista */}
      {mostrarAlerta && (
        <div className="fixed inset-0 flex items-center justify-center z-50 animate-alertaAparecer">
          {/* Fondo translúcido */}
          <div className="absolute inset-0 bg-teal-900 bg-opacity-20 backdrop-blur-sm"></div>
          
          {/* Caja de la alerta */}
          <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl shadow-2xl p-12 max-w-md mx-4 border-2 border-teal-200 animate-alertaEscala">
            {/* Imagen del gato arriba */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2">
              <div className="w-32 h-32 rounded-full overflow-hidden shadow-2xl border-4 border-teal-200">
                <img 
                  src="https://preview.redd.it/cute-cat-close-ups-v0-qi019gg9tzaf1.jpg?width=640&crop=smart&auto=webp&s=95ec4dd15b3fedc1b583ca1c2edb067eb8f3988f" 
                  alt="Gato adorable" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Mensaje */}
            <div className="text-center mt-8">
              <p className="text-3xl font-light text-teal-700 tracking-wide leading-relaxed mb-6">
                Hola, Gise jejejejeje. Feliz San Valentin
              </p>
              
              {/* Botón "No tocar" */}
              <button
                onClick={handleNoTocar}
                className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-medium px-8 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                No tocar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animaciones */}
      <style>{`
        @keyframes caer {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 1;
          }
          30% {
            transform: translateY(100px) rotate(120deg) scale(0.9);
            opacity: 0.8;
          }
          70% {
            transform: translateY(300px) rotate(250deg) scale(0.7);
            opacity: 0.4;
          }
          100% {
            transform: translateY(500px) rotate(360deg) scale(0.5);
            opacity: 0;
          }
        }
        
        @keyframes alertaAparecer {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes alertaEscala {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .animate-alertaAparecer {
          animation: alertaAparecer 0.4s ease-out;
        }
        
        .animate-alertaEscala {
          animation: alertaEscala 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}