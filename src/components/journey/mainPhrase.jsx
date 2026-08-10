import { useState, useEffect } from "react";
import { useStore } from "@nanostores/react";
import { $varActualStation, $varNextStation, $varPreviousStation } from '../../utils/store';

function MainPhrase() {
    const actualStation = useStore($varActualStation);
    const previousStation = useStore($varPreviousStation);
    const nextStation = useStore($varNextStation);
    
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // 🟢 EFECTO PARA REDIRIGIR:
    // Solo se ejecuta si NO hay estación actual Y TAMPOCO hay estación previa (Usuario fuera de la línea/app recién abierta).
    useEffect(() => {
        if (isMounted) {
            // Solo redirige a /welcome si el componente ya se montó,
            // NO hay estación actual Y TAMPOCO hay estación previa (fuera del trayecto DART)
            if (!actualStation && !previousStation) {
                window.location.href = "/welcome";
            }
        }
    }, [isMounted, actualStation, previousStation]);

    if (!isMounted) {
        return null;
    }

    // 🟢 REGLA 1: Si no hay datos (mientras se procesa la redirección)
    if (!actualStation && !previousStation) {
        return (
            <div>
                <p>Cargando ubicación...</p>
            </div>
        );
    }

    // 🟢 REGLA 2: No hay estación actual PERO sí hay estación previa
    // (El tren está en tránsito entre dos estaciones)
    if (!actualStation && previousStation) {
        return (
            <div id="station-title">
                <h2>On your way to </h2>
                <h1>{nextStation}</h1>
            </div>
        );
    }

    // 🟢 REGLA 3: Está detenido/dentro del rango de una estación
    return (
        <div id="station-title">
            <h2>You have arrived at</h2>
            <h1>{actualStation}</h1>
            <h3>{$varActualStation.stationID}</h3>
        </div>
    );
}

export default MainPhrase;