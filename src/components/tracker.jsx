import { useEffect, useState } from "react";
import { getClosestStation } from "../utils/geo";

function TrackingGPS() {
	const [userLatitude, setlatitude] = useState(0);
	const [userLongitude, setlongitude] = useState(1);
	const [actualStation, setactualStation] = useState("Buscando..")
	
	useEffect(() => {
		if ("geolocation" in navigator) { 
			navigator.geolocation.watchPosition(
				(position) => {
					setlatitude(position.coords.latitude);
					setlongitude(position.coords.longitude);

					const closestStation = getClosestStation(position.coords.latitude, position.coords.longitude);
					setactualStation(closestStation);
				}
			);
		}
	}, []);
	
	return (
		<div>
			<p>tu latitud es: {userLatitude}</p>
			<p>tu longitud es: {userLongitude}</p>
			<p>Tu estas en la estación: {actualStation}</p>
		</div>
		
	);
}

export default TrackingGPS;