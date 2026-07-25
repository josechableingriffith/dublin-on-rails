import { useEffect } from "react";
import { getClosestStation } from "../utils/geo";
import { $varActualStation } from '../store';
import { $varAccessAllowed } from '../store';


function TrackingGPS() {	
	useEffect(() => {
		if ("geolocation" in navigator) { 
			navigator.geolocation.watchPosition(
				(position) => {
					$varAccessAllowed.set(true)
					const closestStation = getClosestStation(position.coords.latitude, position.coords.longitude);
					$varActualStation.set(closestStation);
				},
				
			);
		}
		else {
			$varActualStation.set(null);
		}
	}, []);
	return null;
}

export default TrackingGPS;