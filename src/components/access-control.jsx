import { useStore } from "@nanostores/react";
import { $varAccessAllowed } from '../store';
import { useEffect, useState } from "react";

function AllowAcess() {
    const status = useStore($varAccessAllowed);
    const [loadingGps, setLoadingGps] = useState(false); 

    console.log(status)

    useEffect(() => {
        if (status) {
            window.location.replace("/welcome-page");
        }
    }, [status]);

    const requestGPS = () => {
        setLoadingGps(true);
        if ("geolocation" in navigator) { 
			navigator.geolocation.getCurrentPosition(
                (position) => {
                    $varAccessAllowed.set(true);
                },
                (error) => {
                    window.location.replace("/error-page");
                    $varAccessAllowed.set(false);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        }
    };

    if (!status) {
        return (
            <button onClick={requestGPS} disabled={loadingGps}>
                {loadingGps ? "Connecting..." : "Allow gps access"}
            </button>
        );
    }
    
    return (
        <button>
                Connecting...
        </button>
    );
}

export default AllowAcess;