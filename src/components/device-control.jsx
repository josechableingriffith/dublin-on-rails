import { useState, useEffect } from "react";

function DeviceChecker() {
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        
        const checkDevice = () => {
            const width = window.innerWidth;
            setIsMobile(width <= 500); 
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