import { useState, useEffect } from "react";

function DeviceChecker() {
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        
        const checkDevice = () => {
            const device = navigator.userAgent;
            setIsMobile(navigator.userAgent.match(/Android/i) || navigator.userAgent.match(/webOS/i) || navigator.userAgent.match(/iPhone/i)); 
        };

        checkDevice();

    },[]);

    if (!isMobile) {
        const element = document.getElementById("slot");
        element.remove(); 
        return (
            <div>
                <h1>No access</h1>
            </div>
        );
    }

    return null;

}

export default DeviceChecker;