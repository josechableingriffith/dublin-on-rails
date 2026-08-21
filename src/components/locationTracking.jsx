import { useEffect, useRef } from "react";
import { STATIONS } from "../data/stationsData"
import { getClosestStation, getActualStation } from "../utils/locationSystem"
import {    $varClosestStation,
            $varClosestStationDist,
            $varActualStation, 
            $varNextStation, 
            $varPreviousStation, 
            $varUserCoords, 
            $varDirection
        } from '../utils/store';


function TrackingLocationUser() {
    const actualStationRef = useRef(null); 

    useEffect(() => {

        const savedPrevious = sessionStorage.getItem('previousStation');
        const savedNext = sessionStorage.getItem('nextStation');
        const savedDirection = sessionStorage.getItem('direction');

        if (savedPrevious) $varPreviousStation.set(savedPrevious);
        if (savedNext) $varNextStation.set(savedNext);
        if (savedDirection) $varDirection.set(savedDirection);

        if (!("geolocation" in navigator)) {
            $varActualStation.set(null);
            console.log("Estas en: " + $varActualStation.get())
            return;
        }

        const watchId = navigator.geolocation.watchPosition(
            (position) => {

                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                $varUserCoords.set({ latitude: userLat, longitude: userLng });

                const closestStation = getClosestStation(userLat, userLng)
                const actualStation = getActualStation(userLat, userLng);

                // ----------- Closest station -----------

                if (closestStation) {

                    const meters = closestStation[1];

                    if (meters < 1000) {
                        const distance = `${meters} m`;
                        $varClosestStationDist.set(distance);
                    }
                    else {
                        const distance = `${Math.round(meters/1000)} km`;
                        $varClosestStationDist.set(distance);
                    }

                    $varClosestStation.set(closestStation[0]);
                    
                }
                else {
                    $varClosestStation.set(null);
                }

                // ----------- Actual Station -----------

                if (actualStation) {

                    $varActualStation.set(actualStation);
                    actualStationRef.current = actualStation; 
                    
                    console.log("Estás en la estación: " + actualStation);

                    $varPreviousStation.set(actualStation);
                    sessionStorage.setItem('previousStation', actualStation);

                } 
                
                // ----------- In Transit -----------
                else {

                    const lastKnownStation = actualStationRef.current || sessionStorage.getItem('previousStation');

                    if (lastKnownStation) {

                        $varPreviousStation.set(lastKnownStation);
                        sessionStorage.setItem('previousStation', lastKnownStation);

                        const currIndex = STATIONS.findIndex(
                            eachStation => eachStation.stationName === lastKnownStation
                        );

                        const currStationObj = STATIONS[currIndex];

                        if (currStationObj) {

                            const isMovingNorth = userLat > currStationObj.latitude;

                            // ----------- Junction -----------

                            if (lastKnownStation.includes("Howth Junction & Donaghmede")) {

                                if (!isMovingNorth) {

                                    $varDirection.set("south");
                                    sessionStorage.setItem('direction', 'south');

                                    const southStation = STATIONS.find(s => s.stationName.includes("Kilbarrack"));
                                    const nextName = southStation ? southStation.stationName : "Kilbarrack";
                                    
                                    $varNextStation.set(nextName);
                                    sessionStorage.setItem('nextStation', nextName);
                                }

                                else {

                                    $varDirection.set("north");
                                    sessionStorage.setItem('direction', 'north');

                                    const isHeadingEast = userLng > -6.1541;
                                    const nextName = isHeadingEast ? "Bayside" : "Clongriffin";

                                    $varNextStation.set(nextName);
                                    sessionStorage.setItem('nextStation', nextName);

                                }
                            }
                            
                            else {
                                
                                if (isMovingNorth) {

                                    $varDirection.set("north");
                                    sessionStorage.setItem('direction', 'north');
                                    
                                    const nextObj = STATIONS[currIndex - 1];
                                    const nextName = nextObj ? nextObj.stationName : null;

                                    $varNextStation.set(nextName);
                                    if (nextName) sessionStorage.setItem('nextStation', nextName);

                                } else {

                                    $varDirection.set("south");
                                    sessionStorage.setItem('direction', 'south');

                                    const nextObj = STATIONS[currIndex + 1];
                                    const nextName = nextObj ? nextObj.stationName : null;

                                    $varNextStation.set(nextName);
                                    if (nextName) sessionStorage.setItem('nextStation', nextName);

                                }
                            }
                        }

                        actualStationRef.current = null;
                    }

                    $varActualStation.set(null);
                }
            },
            (error) => {
                console.error("Error GPS Tracker:", error);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 1000,
                timeout: 5000
            }
        );

        return () => navigator.geolocation.clearWatch(watchId);
    },[]);
    

    return (
        null
    )
}

export default TrackingLocationUser;