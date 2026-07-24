import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';

function WelcomeButton() {
    const station = useStore($varActualStation);

    if (!station) {
        return (
            <button>Find my nearest station</button>
        );
    }
    else {
        const redirection  = () => {
            window.location.href="/main-content";
        }
        return (
            <button onClick={redirection}>Start journey</button>
        );
    }
}

export default WelcomeButton;