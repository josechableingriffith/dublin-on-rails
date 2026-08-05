import { useEffect } from "react";
import { getClosestStation } from "../../utils/geo";
import { STATIONS_DART } from "../../data/stationsDB";
import { $varUserCoords, $varActualStation, $varAccessAllowed, $varNextStation, $varDirection } from '../../utils/store';

function TrackingGPS() {	
	useEffect(() => {
		if ("geolocation" in navigator) { 
			navigator.geolocation.watchPosition(
				(position) => {
					$varAccessAllowed.set(true)

					const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

					$varUserCoords.set({
						latitude: userLat,
						longitude: userLng
					});

					const closestStation = getClosestStation(userLat, userLng);

					if (closestStation) {
						$varActualStation.set(closestStation);

						const currIndex = STATIONS_DART.findIndex(s => s.stationName === closestStation);
						const currStationObj = STATIONS_DART[currIndex];

						if (currStationObj) {
							const latDiff = userLat - currStationObj.latitude;
							const safeSpace = 0.0003;

							if (latDiff > safeSpace) {
								$varDirection.set("north");

								console.log("going up")

								const nextObj = STATIONS_DART[currIndex - 1];

								console.log("next is" + nextObj.stationName)

								$varNextStation.set(nextObj ? nextObj.stationName : null);
							}

							else if (latDiff < -safeSpace) {
                                $varDirection.set("south");

								console.log("going down")
                                
                                const nextObj = STATIONS_DART[currIndex + 1];
								
								console.log("next is" + nextObj.stationName)

                                $varNextStation.set(nextObj ? nextObj.stationName : null);
                            }
						}
						else {
                            $varDirection.set(null);
                        }	
					}
				},
				(error) => console.error("Error en GPS Tracker:", error),
                {
                    enableHighAccuracy: true,
                    maximumAge: 1000,
                    timeout: 5000
                }
			);

		}
		else {
			$varActualStation.set(null);
		}

	}, []);
	
	return null;
}

export default TrackingGPS;