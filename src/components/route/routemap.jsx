import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';
import { STATIONS_DART } from "../../data/stationsDB"; // Tu array con las 32 estaciones

export default function RouteMap() {

    const currentStation = useStore($varActualStation);

    // 1. Array personalizado con el orden exacto deseado
    const customOrderIDs = [12, 9, 11, 8, 10, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9, -10, -11, -12, -13, -14, -15, -16, -17, -18, -19];

    // 2. Reordenamos el array de STATIONS_DART basándonos en el orden de IDs anterior
    const orderedStations = customOrderIDs
        .map(id => STATIONS_DART.find(station => station.stationID === id))
        .filter(Boolean); // Filtro de seguridad por si algún ID no existe

    return (
        <div id="stations">
            <ol id="listStations">
                {orderedStations.map((station) => {

                    const isCurrent = station.stationName === currentStation;
                    
                    // 3. Verificamos si la estación pertenece al ramal derecho (IDs: 9, 8, 7)
                    const isRightBranch = [9, 8, 7].includes(station.stationID);

                    // 4. Construimos la clase dinámicamente agregando 'rStation' si corresponde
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
                                <p>{isCurrent ? "You are here" : ""}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}