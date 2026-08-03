import { useStore } from "@nanostores/react";
import { $varAccessAllowed } from '../../utils/store';
import { useState } from "react";

function AllowAcess() {
    const status = useStore($varAccessAllowed);
    const [loadingGps, setLoadingGps] = useState(false); 

    const requestGPS = () => {
        setLoadingGps(true);
        
        if ("geolocation" in navigator) {
			navigator.geolocation.getCurrentPosition(
                (position) => {
                    $varAccessAllowed.set(true);
                    window.location.replace("/welcome");
                },
                (error) => {
                    $varAccessAllowed.set(false);
                    window.location.replace("/error");   
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        }
        else {
            alert("Your browser does not support geolocation.");
            setLoadingGps(false);
        }
    };

    return (
        <button onClick={requestGPS} disabled={loadingGps}>
            {loadingGps ? "Connecting..." : "Allow gps access"}
        </button>
    );
}

export default AllowAcess;