import { useEffect, useRef } from "react";
import { getClosestStation } from "../../utils/geo";
import { STATIONS_DART } from "../../data/stationsDB";
import { 
    $varUserCoords, 
    $varActualStation, 
    $varPreviousStation, 
    $varNextStation, 
    $varDirection, 
    $varAccessAllowed 
} from '../../utils/store';

function TrackingGPS() {    
    // Guardamos la última estación conocida en una referencia
    const activeStationRef = useRef(null);

    useEffect(() => {
        if (!("geolocation" in navigator)) {
            $varAccessAllowed.set(false);
            $varActualStation.set(null);
            return;
        }

        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                $varAccessAllowed.set(true);

                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                $varUserCoords.set({ latitude: userLat, longitude: userLng });

                const closestStation = getClosestStation(userLat, userLng);

                // ========================================================
                // CASO 1: El usuario está dentro del área de una ESTACIÓN
                // ========================================================
                if (closestStation) {
                    $varActualStation.set(closestStation);
                    activeStationRef.current = closestStation; // Guardamos la estación actual
					console.log("Estas en " + closestStation)
                } 
                // ========================================================
                // CASO 2: El usuario SALIÓ de la estación (en tránsito)
                // ========================================================
                else {
                    // ⚡ CLAVE DEL FIX: Si teníamos una estación guardada y ahora closestStation es NULL,
                    // significa que EL TREN ACABA DE SALIR de esa estación.
                    if (activeStationRef.current) {
                        const justLeftName = activeStationRef.current;

                        // 1. Asignamos la estación de la que salió como 'Previous'
                        $varPreviousStation.set(justLeftName);
						console.log("La anterior fue" + justLeftName)

                        // 2. Buscamos el objeto de esa estación en la base de datos
                        const currIndex = STATIONS_DART.findIndex(s => s.stationName === justLeftName);
                        const currStationObj = STATIONS_DART[currIndex];

                        if (currStationObj) {
                            // 3. ⚡ DETERMINAMOS LA DIRECCIÓN DE INMEDIATO
                            // Comparamos la latitud GPS en vivo contra la latitud de la estación de la que acaba de salir
                            const isMovingNorth = userLat > currStationObj.latitude;

                            if (isMovingNorth) {
                                $varDirection.set("north");
                                // En tu lista ordenada, ir al Norte es subir hacia el índice menor (-1)
                                const nextObj = STATIONS_DART[currIndex - 1];
                                $varNextStation.set(nextObj ? nextObj.stationName : null);
								console.log("al norte");
								console.log("la siguiente es: " + nextObj.stationName)
                            } else {
                                $varDirection.set("south");
                                // Ir al Sur es bajar hacia el índice mayor (+1)
                                const nextObj = STATIONS_DART[currIndex + 1];
                                $varNextStation.set(nextObj ? nextObj.stationName : null);
								console.log("al sur")
								console.log("la siguiente es: " + nextObj.stationName)
                            }
                        }

                        // Limpiamos la referencia actual ya que estamos en tránsito
                        activeStationRef.current = null;
                    }

                    // La estación actual pasa a ser NULL porque estamos en movimiento libre
                    $varActualStation.set(null);
                }
            },
            (error) => {
                console.error("Error en GPS Tracker:", error);
                $varAccessAllowed.set(false);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 1000,
                timeout: 5000
            }
        );

        return () => navigator.geolocation.clearWatch(watchId);
    }, []);

    return null;
}

export default TrackingGPS;