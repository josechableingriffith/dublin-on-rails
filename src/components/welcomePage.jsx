import { useStore } from "@nanostores/react";
import { $varAccessAllowed } from '../utils/store';
import { useState } from "react";

function WelcomePage() {
    const status = useStore($varAccessAllowed);
    const [loadingGps, setLoadingGps] = useState(false); 
    const [errorMessage, setErrorMessage] = useState(null);

    const requestGPS = () => {
        setLoadingGps(true);
        setErrorMessage(null);
        
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    $varAccessAllowed.set(true);
                    setLoadingGps(false);
                },
                (error) => {
                    $varAccessAllowed.set(false);
                    setLoadingGps(false);

                    if (error.code === error.PERMISSION_DENIED) {
                        setErrorMessage("Location access was denied. Please enable GPS in your browser settings.");
                    } else {
                        setErrorMessage("Unable to retrieve location. Please check your signal and try again.");
                    }
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            setErrorMessage("Your browser does not support geolocation.");
            setLoadingGps(false);
        }
    };

    return (
        <div id="indexPage">
            <div id="gradient"></div>
            <div id="mainbox">
                <img src="/DublinOnRail-Alpha-Combination Mark.png" alt="Dublin On Rails Logo" className="img" id="indexLogo" />
                <div id="description">
                    <h2>Explore the coast, history and culture along the DART route</h2>
                </div>
                <div id="features">
                    <div className="individual-feature">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none"><path d="M12 2a8 8 0 0 1 8 8c0 6.5-8 12-8 12s-8-5.5-8-12a8 8 0 0 1 8-8m0 5a3 3 0 1 0 0 6a3 3 0 0 0 0-6" clipRule="evenodd"/><path stroke="currentColor" strokeWidth="2" d="M20 10c0 6.5-8 12-8 12s-8-5.5-8-12a8 8 0 1 1 16 0Z"/><path stroke="currentColor" strokeWidth="2" d="M15 10a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z"/></g></svg>
                        </div>
                        <p className="feature">Discover places</p>
                    </div>
                    <div className="individual-feature">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M17 21a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2v-1a7 7 0 1 0-14 0v1h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H3v-9a9 9 0 0 1 18 0v9zm2-6h-2v4h2zM7 15H5v4h2z" clipRule="evenodd"/></svg>
                        </div>
                        <p className="feature">Listen to stories</p>
                    </div>
                    <div className="individual-feature">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none"><path d="M4.929 19.071c-3.905-3.905-3.905-10.237 0-14.142s10.237-3.905 14.142 0s3.905 10.237 0 14.142s-10.237 3.905-14.142 0"/><path d="M7.4 11.493L15.702 8.3l-3.193 8.301l-1.35-3.757z"/><path stroke="currentColor" strokeLinecap="square" strokeWidth="2" d="M4.929 19.071c-3.905-3.905-3.905-10.237 0-14.142s10.237-3.905 14.142 0s3.905 10.237 0 14.142s-10.237 3.905-14.142 0Z"/><path stroke="currentColor" strokeLinecap="square" strokeWidth="2" d="M7.4 11.493L15.702 8.3l-3.193 8.301l-1.35-3.757z"/></g></svg>
                        </div>
                        <p className="feature">Enjoy the journey</p>
                    </div>
                </div>
                <div id="button">
                    <button onClick={requestGPS} disabled={loadingGps}>
                        {loadingGps ? "Connecting..." : "Start journey"}
                    </button>
                    {errorMessage && (
                        window.alert(errorMessage)
                    )}
                </div>
            </div>
        </div>
    );
}

export default WelcomePage;