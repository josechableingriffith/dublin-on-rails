import { useState, useEffect } from "react";

function DeviceChecker() {
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        
        const checkDevice = () => {
            const navigator = navigator.userAgent;
            setIsMobile(navigator.userAgent.match(/Android/i) || navigator.userAgent.match(/webOS/i) || navigator.userAgent.match(/iPhone/i)); 
        };

        checkDevice();

    },[]);

    if (!isMobile) {
        return (
            <h2>This DART audio guide is designed exclusively for mobile phones.</h2>
        );
    }

    return ([]);

}

export default DeviceChecker;