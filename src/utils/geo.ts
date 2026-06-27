import { STATIONS_DART } from "../data/stationsDB";

const stations = STATIONS_DART

export function getClosestStation(userLatitude:number, userLongitude:number) {
    const closestStation = STATIONS_DART.find((station) => {
        const distance = getDistanceBetween(userLatitude, userLongitude, station.latitude, station.longitude);
        console.log(distance)
        return distance < 0.1
    })
    return closestStation ? closestStation.stationName : "En trayecto... 🚇";
}

function toRad(d) {
    return d * Math.PI / 180;
}

function getDistanceBetween(userLatitude, userLongitude, stationLatitude, stationLongitude) {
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