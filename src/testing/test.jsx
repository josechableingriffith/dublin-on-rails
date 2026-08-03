import React, { useState } from 'react';
import { STATIONS_DART } from "../data/stationsDB";


// Ejemplo de lista de estaciones en formato JSON
const estacionesData = [
  { id: 1, nombre: 'Howth' },
  { id: 2, nombre: 'Sutton' },
  { id: 3, nombre: 'Bayside' },
  { id: 4, nombre: 'Howth Junction' },
  { id: 5, nombre: 'Kilbarrack' },
  { id: 6, nombre: 'Raheny' }
];

export const EstacionesLinea = () => {
  // Índice de la estación actual (por defecto la primera o segunda)
  const [indiceActual, setIndiceActual] = useState(12); // 1 = Sutton

  // Muestra 3 estaciones visibles alrededor de la estación actual
  // Si estamos en la primera, muestra [0, 1, 2]
  let inicio = Math.max(0, indiceActual - 1);
  if (inicio + 3 > STATIONS_DART.length) {
    inicio = Math.max(0, STATIONS_DART.length - 3);
  }
  const estacionesVisibles = STATIONS_DART.slice(inicio, inicio + 3);

  const avanzar = () => {
    if (indiceActual < STATIONS_DART.length - 1) {
      setIndiceActual(indiceActual + 1);
    }
  };

  const retroceder = () => {
    if (indiceActual > 0) {
      setIndiceActual(indiceActual - 1);
    }
  };

  return (
    <div style={styles.cardContainer}>
      {/* Sección principal de la línea con las estaciones */}
      <div style={styles.lineSection}>
        {/* Línea horizontal continua de fondo */}
        <div style={styles.line} />

        <div style={styles.stationsList}>
          {estacionesVisibles.map((estacion) => {
            const indexOriginal = STATIONS_DART.findIndex(e => e.stationID === estacion.stationID);
            const esActual = indexOriginal === indiceActual;

            return (
              <div 
                key={estacion.stationID} 
                style={styles.stationItem}
                onClick={() => setIndiceActual(indexOriginal)}
              >
                {/* Círculo (Gris claro o Oscuro si es la actual) */}
                <div 
                  style={{
                    ...styles.circle,
                    backgroundColor: esActual ? '#2c2c2c' : '#9e9e9e'
                  }} 
                />
                {/* Nombre de la estación */}
                <span style={styles.stationName}>
                  {estacion.stationName}
                </span>
              </div>
            );
          })}

          {/* Flecha indicadora de dirección/avance */}
          <button 
            onClick={avanzar} 
            disabled={indiceActual === STATIONS_DART.length - 1}
            style={styles.arrowButton}
            title="Siguiente estación"
          >
            ➔
          </button>
        </div>
      </div>

      {/* Botón / Sección lateral "Full route" */}
      <button 
        style={styles.fullRouteButton} 
        onClick={() => alert(`Estación actual: ${STATIONS_DART[indiceActual].stationName}`)}
      >
        Full route
      </button>
    </div>
  );
};

// Estilos CSS-in-JS calcados a la imagen
const styles = {
  cardContainer: {
    display: 'flex',
    alignItems: 'stretch',
    backgroundColor: '#dcdcdc',
    borderRadius: '4px',
    overflow: 'hidden',
    fontFamily: 'Helvetica Neue, Arial, sans-serif',
    maxWidth: '650px',
    margin: '20px auto',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  lineSection: {
    position: 'relative',
    flex: 1,
    padding: '24px 20px 16px 20px',
    display: 'flex',
    alignItems: 'center'
  },
  line: {
    position: 'absolute',
    top: '38px', // Centrado horizontal con respecto a los círculos
    left: '0',
    right: '0',
    height: '2px',
    backgroundColor: '#000000',
    zIndex: 1
  },
  stationsList: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    position: 'relative',
    zIndex: 2
  },
  stationItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
    flex: 1
  },
  circle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    transition: 'background-color 0.3s ease',
    marginBottom: '10px'
  },
  stationName: {
    fontSize: '18px',
    color: '#000000',
    fontWeight: '400',
    textAlign: 'center'
  },
  arrowButton: {
    background: 'none',
    border: 'none',
    fontSize: '22px',
    color: '#000',
    cursor: 'pointer',
    padding: '0 5px',
    marginTop: '-2px',
    alignSelf: 'flex-start',
    lineHeight: '28px'
  },
  fullRouteButton: {
    border: 'none',
    borderLeft: '1px solid #c0c0c0',
    backgroundColor: '#dcdcdc',
    boxShadow: '-3px 0px 6px rgba(0,0,0,0.08)',
    padding: '0 25px',
    fontSize: '22px',
    color: '#000000',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap'
  }
};