import { useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { STATIONS } from '../data/stationsData';
import { $varActualStation, $varPreviousStation } from '../utils/store';

const MALAHIDE_BRANCH = [12, 11, 10];
const HOWTH_BRANCH = [9, 8, 7];

const CUSTOM_ORDER_IDS = [
    12, 9, 11, 8, 10, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9, -10, -11, -12, -13, -14, -15, -16, -17, -18, -19];

export const LinearRoute = () => {
    const currentStation = useStore($varActualStation);
    const previousStation = useStore($varPreviousStation);

    const lastKnownStationRef = useRef(STATIONS[0]?.stationName || null);

    useEffect(() => {
        if (currentStation) {
        lastKnownStationRef.current = currentStation;
        } else if (previousStation) {
        lastKnownStationRef.current = previousStation;
        }
    }, [currentStation, previousStation]);

    const activeStationName = currentStation || previousStation || lastKnownStationRef.current;

    const activeStationObj = STATIONS.find(s => s.stationName === activeStationName);
    const currentBranch = activeStationObj
        ? MALAHIDE_BRANCH.includes(activeStationObj.stationID)
        ? 'MALAHIDE'
        : HOWTH_BRANCH.includes(activeStationObj.stationID)
            ? 'HOWTH'
            : 'MAIN'
        : 'MAIN';

    const filteredStations = CUSTOM_ORDER_IDS
        .map(id => STATIONS.find(s => s.stationID === id))
        .filter(Boolean)
        .filter(st => {
            if (currentBranch === 'MALAHIDE' && HOWTH_BRANCH.includes(st.stationID)) return false;
            if (currentBranch === 'HOWTH' && MALAHIDE_BRANCH.includes(st.stationID)) return false;
            return true;
        });

    let activeIndex = filteredStations.findIndex(s => s.stationName === activeStationName);
    if (activeIndex === -1) activeIndex = 0;

    let startIndex = Math.max(0, activeIndex - 1);
    if (startIndex + 3 > filteredStations.length) {
        startIndex = Math.max(0, filteredStations.length - 3);
    }
    const visibleStations = filteredStations.slice(startIndex, startIndex + 3);

    return (
        <div id='linear-route'>
            <div id='line' />
            <div id='stations'>
                {visibleStations.map((estacion) => {
                    const esActual = estacion.stationName === currentStation;

                    return (
                        <div 
                            key={estacion.stationID} 
                            id="stationItem"
                        >
                            <div id='circle'
                                style={{
                                    backgroundColor: esActual ? 'green' : 'rgb(246, 242, 233)',
                                    transform: esActual ? 'scale(1.5)' : 'scale(1)',
                                    transition: 'all 0.3s ease'
                                }}
                            />
                            <span id='station-name'>{estacion.stationName}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};