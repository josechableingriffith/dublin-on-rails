import { STATIONS } from "../data/stationsData";

function toRad(d) { 
    return d * Math.PI / 180;
}

export function getDistanceBetween(userLatitude, userLongitude, stationLatitude, stationLongitude) { 

    const R = 6371;
    
    const dLat = toRad(stationLatitude - userLatitude);
    const dLon = toRad(stationLongitude - userLongitude);
    
    const a =
        Math.sin(dLat/2)**2 +
        Math.cos(toRad(userLatitude)) *
        Math.cos(toRad(stationLatitude)) *
        Math.sin(dLon/2)**2;

    const result = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 

    return result;
}

export function getActualStation(userLatitude, userLongitude) {
    const THRESHOLD_METERS = 80; 

    let ActualStation = null;
    let minDistance = Infinity;

    for (const station of STATIONS) {
        const dist = getDistanceBetween(userLatitude, userLongitude, station.latitude, station.longitude) * 1000;
        if (dist < minDistance) {
            minDistance = dist;
            ActualStation = station.stationName;
        }
    }

    if (minDistance <= THRESHOLD_METERS) {
        return ActualStation;
    }

    return null;
}

export function getClosestStation(userLatitude, userLongitude) {

    let closestStation = null;
    let minDistance = Infinity;

    for (const station of STATIONS) {
        const dist = getDistanceBetween(userLatitude, userLongitude, station.latitude, station.longitude) * 1000;
        if (dist < minDistance) {
            minDistance = Math.round(dist);
            closestStation = station.stationName;
        }
    }

    return ([closestStation, minDistance]);
}