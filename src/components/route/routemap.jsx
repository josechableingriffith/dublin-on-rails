import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';
import { STATIONS_DART } from "../../data/stationsDB"; 

export default function RouteMap() {

    const currentStation = useStore($varActualStation);

    const customOrderIDs = [12, 9, 11, 8, 10, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9, -10, -11, -12, -13, -14, -15, -16, -17, -18, -19];
    const MALAHIDE_BRANCH = [12, 11, 10];
    const HOWTH_BRANCH = [9, 8, 7];

    const orderedStations = customOrderIDs
        .map(id => STATIONS_DART.find(station => station.stationID === id))
        .filter(Boolean); 

    const getCurrentBranch = (stationName) => {
        const currObj = STATIONS_DART.find(s => s.stationName === stationName);
        if (!currObj) return "MAIN"; // Tronco común
        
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

        // 🚫 SI EL USUARIO ESTÁ EN UN RAMAL Y LA ESTACIÓN DESTINO ESTÁ EN EL OTRO RAMAL:
        // Ejemplo: Usuario en Portmarnock (Malahide) preguntando por Sutton (Howth).
        if (
            (currentBranch === "MALAHIDE" && targetBranch === "HOWTH") ||
            (currentBranch === "HOWTH" && targetBranch === "MALAHIDE")
        ) {
            return null; // No mostramos tiempo porque no están en la misma ruta directa
        }

        // Si la estación actual y destino son válidas en la misma ruta, calculamos los minutos acumulados:
        const currentIndex = orderedStations.findIndex(s => s.stationName === currentStation);
        const targetIndex = orderedStations.findIndex(s => s.stationName === targetStationName);

        if (currentIndex === -1 || targetIndex === -1) return null;

        let totalMinutes = 0;

        // Trayecto hacia el Sur
        if (targetIndex > currentIndex) {
            for (let i = currentIndex + 1; i <= targetIndex; i++) {
                const st = orderedStations[i];
                // Ignoramos las estaciones del ramal contrario en la suma del recorrido
                if (currentBranch === "MALAHIDE" && HOWTH_BRANCH.includes(st.stationID)) continue;
                if (currentBranch === "HOWTH" && MALAHIDE_BRANCH.includes(st.stationID)) continue;
                
                totalMinutes += st.travelTimeMinutes;
            }
        } 
        // Trayecto hacia el Norte
        else {
            for (let i = currentIndex - 1; i >= targetIndex; i--) {
                const st = orderedStations[i];
                // Ignoramos las estaciones del ramal contrario en la suma del recorrido
                if (currentBranch === "MALAHIDE" && HOWTH_BRANCH.includes(st.stationID)) continue;
                if (currentBranch === "HOWTH" && MALAHIDE_BRANCH.includes(st.stationID)) continue;

                totalMinutes += orderedStations[i + 1].travelTimeMinutes;
            }
        }

        return totalMinutes;
    };

    return (
        <div id="stations">
            <ol id="listStations">
                {orderedStations.map((station) => {

                    const isCurrent = station.stationName === currentStation;
                    
                    const isRightBranch = [9, 8, 7].includes(station.stationID);

                    const stationClass = `station ${isRightBranch ? "rStation" : ""}`.trim();

                    const minutes = getTravelTimeFromCurrent(station.stationName);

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
                                <p>
                                    {isCurrent 
                                        ? "You are here" 
                                        : minutes !== null 
                                            ? `${minutes} min` 
                                            : ""}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}