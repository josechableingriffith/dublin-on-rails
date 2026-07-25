import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';

function WelcomePhrase() {
    const station = useStore($varActualStation);

    if (!station) {
        console.log("no")
        return (
            <h2>Explore Dublin along the DART lines</h2>
        );
    }
    else {
        console.log(station)
        return (
            <h2>Welcome to {station}</h2>
        );
    }   
}

export default WelcomePhrase;