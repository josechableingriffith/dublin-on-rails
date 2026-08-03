import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';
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

    if (station) {
        console.log("Estación encontrada");
        return (
        <h2>Welcome to <span>{station}</span></h2>
        ); 
    }

    return (
        <h2>Busca estación más cercana</h2>
    ); 
}

export default WelcomePhrase;