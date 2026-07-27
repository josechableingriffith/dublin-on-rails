import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';
import { useState, useEffect } from "react";

function WelcomePhrase() {
    const station = useStore($varActualStation);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    if (!station) {
        console.log("Esperando ubicación...");
        return (
        <h2>Esperando ubicación...</h2>
    ); 
    }

    console.log("Estación encontrada:", station);
    return (
        <h2>Welcome to <span>{station}</span></h2>
    ); 
}

export default WelcomePhrase;