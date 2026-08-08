import { useStore } from "@nanostores/react";
import { $varActualStation, $varUserCoords } from '../../utils/store';
import { STATIONS_DART } from "../../data/stationsDB";
import { getDistanceBetween } from "../../utils/geo"; // Tu función Haversine en km

export default function RouteMap() {

    const currentStation = useStore($varActualStation);
    const userCoords = useStore($varUserCoords); // 📍 GPS en tiempo real

    const customOrderIDs = [12, 9, 11, 8, 10, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9, -10, -11, -12, -13, -14, -15, -16, -17, -18, -19];
    const MALAHIDE_BRANCH = [12, 11, 10];
    const HOWTH_BRANCH = [9, 8, 7];

    const orderedStations = customOrderIDs
        .map(id => STATIONS_DART.find(station => station.stationID === id))
        .filter(Boolean); 

    const getCurrentBranch = (stationName) => {
        const currObj = STATIONS_DART.find(s => s.stationName === stationName);
        if (!currObj) return "MAIN";
        
        if (MALAHIDE_BRANCH.includes(currObj.stationID)) return "MALAHIDE";
        if (HOWTH_BRANCH.includes(currObj.stationID)) return "HOWTH";
        return "MAIN";
    };

    const getTravelTimeFromCurrent = (targetStationName) => {
        if (!currentStation || currentStation === targetStationName) return null;

        const currentBranch = getCurrentBranch(currentStation);
        const targetObj = STATIONS_DART.find(s => s.stationName === targetStationName);
        if (!targetObj) return null;

        const targetBranch = MALAHIDE_BRANCH.includes(targetObj.stationID) 
            ? "MALAHIDE" 
            : HOWTH_BRANCH.includes(targetObj.stationID) 
                ? "HOWTH" 
                : "MAIN";

        if (
            (currentBranch === "MALAHIDE" && targetBranch === "HOWTH") ||
            (currentBranch === "HOWTH" && targetBranch === "MALAHIDE")
        ) {
            return null;
        }

        const currentIndex = orderedStations.findIndex(s => s.stationName === currentStation);
        const targetIndex = orderedStations.findIndex(s => s.stationName === targetStationName);

        if (currentIndex === -1 || targetIndex === -1) return null;

        let totalMinutes = 0;

        if (targetIndex > currentIndex) {
            for (let i = currentIndex + 1; i <= targetIndex; i++) {
                const st = orderedStations[i];
                if (currentBranch === "MALAHIDE" && HOWTH_BRANCH.includes(st.stationID)) continue;
                if (currentBranch === "HOWTH" && MALAHIDE_BRANCH.includes(st.stationID)) continue;
                
                totalMinutes += st.travelTimeMinutes;
            }
        } else {
            for (let i = currentIndex - 1; i >= targetIndex; i--) {
                const st = orderedStations[i];
                if (currentBranch === "MALAHIDE" && HOWTH_BRANCH.includes(st.stationID)) continue;
                if (currentBranch === "HOWTH" && MALAHIDE_BRANCH.includes(st.stationID)) continue;

                totalMinutes += orderedStations[i + 1].travelTimeMinutes;
            }
        }

        return totalMinutes;
    };

    // 🟢 FUNCIÓN HELPER PARA CONSEGUIR LA DISTANCIA CUANDO NO HAY ESTACIÓN ACTIVA
    const getFormattedDistance = (station) => {
        if (!userCoords || !station.latitude || !station.longitude) return "";

        // Tu función devuelve la distancia en Kilómetros (ej. 0.45 o 5.2)
        const km = getDistanceBetween(
            userCoords.latitude,
            userCoords.longitude,
            station.latitude,
            station.longitude
        );

        if (km === null || isNaN(km)) return "";

        const meters = Math.round(km * 1000);

        // Si es menos de 1000 metros, lo mostramos en metros (ej. 450 m)
        if (meters < 1000) {
            return `${meters} m`;
        }

        // Si es igual o mayor a 1 km, lo mostramos en km con 1 decimal (ej. 3.2 km)
        return `${km.toFixed(1)} km`;
    };

    // 🟢 RENDERIZADO DEL TEXTO DE ESTADO
    const renderStatusText = (station, isCurrent) => {
        // 1. Si el usuario está físicamente en esta estación
        if (isCurrent) {
            return "You are here";
        }

        // 2. Si hay una estación actual detectada, mostramos los minutos acumulados
        if (currentStation) {
            const minutes = getTravelTimeFromCurrent(station.stationName);
            return minutes !== null ? `${minutes} min` : "";
        }

        // 3. FALLBACK: Si NO hay estación actual detectada (ej. caminando por la ciudad), mostramos distancia física
        return getFormattedDistance(station);
    };

    return (
        <div id="stations">
            <ol id="listStations">
                {orderedStations.map((station) => {

                    const isCurrent = station.stationName === currentStation;
                    const isRightBranch = HOWTH_BRANCH.includes(station.stationID);
                    const stationClass = `station ${isRightBranch ? "rStation" : ""}`.trim();

                    return (
                        <li 
                            key={station.stationID} 
                            className={stationClass}
                            id={isCurrent ? "currentStation" : undefined}
                        >
                            <div className="circle">
                                <span className="dot"></span>
                            </div>
                            
                            <div className="stationName">
                                <p>{station.stationName}</p>
                            </div>
                            
                            <div className="status">
                                <p>{renderStatusText(station, isCurrent)}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}