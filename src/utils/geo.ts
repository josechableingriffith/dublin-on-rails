import { STATIONS_DART } from "../data/stationsDB"; // Get database

const stations = STATIONS_DART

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

export function getClosestStation(userLatitude:number, userLongitude:number) { // Function that get the user position and calculate the closest station
    const closestStation = STATIONS_DART.find((station) => { 
        const distance = getDistanceBetween(userLatitude, userLongitude, station.latitude, station.longitude);
        return distance < 0.1
    })
    return closestStation ? closestStation.stationName : null;
}