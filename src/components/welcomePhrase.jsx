import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';

function WelcomePhrase() {
    const station = useStore($varActualStation);

    if (!station) {
        console.log("no")
        return (
            <h2></h2>
        );
    }
    else {
        console.log(station)
        return (
            <h2>Welcome to <span>{station}</span></h2>
        );
    }   
}

export default WelcomePhrase;