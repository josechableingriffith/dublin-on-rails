import { STATIONS_DART } from "../data/stationsDB"; // Get database

function toRad(d) { // To transform into radians 
    return d * Math.PI / 180;
}

export function getDistanceBetween(userLatitude, userLongitude, stationLatitude, stationLongitude) { // Function to calculate distance between user and each station

    const R = 6371; // earth ratio
    
    const dLat = toRad(stationLatitude - userLatitude);
    const dLon = toRad(stationLongitude - userLongitude);
    
    const a =
        Math.sin(dLat/2)**2 +
        Math.cos(toRad(userLatitude)) *
        Math.cos(toRad(stationLatitude)) *
        Math.sin(dLon/2)**2;

    const result = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));   // Haversine formula

    return result;
}

export function getClosestStation(userLatitude, userLongitude) {
    const THRESHOLD_METERS = 200; // Distancia máxima para considerar que "llegó" a la estación
    
    let closestStation = null;
    let minDistance = Infinity;

    for (const station of STATIONS_DART) {
        const dist = getDistanceBetween(userLatitude, userLongitude, station.latitude, station.longitude) * 1000; // en metros

        if (dist < minDistance) {
            minDistance = dist;
            closestStation = station.stationName;
        }
    }

    // Solo retornamos la estación si el usuario está físicamente DENTRO del área de la estación
    if (minDistance <= THRESHOLD_METERS) {
        return closestStation;
    }

    return null; // Está en el trayecto libre entre estaciones
}
