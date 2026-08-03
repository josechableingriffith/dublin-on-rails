import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';

function Footer() {
    const station = useStore($varActualStation);

    const redirection  = () => {
        window.location.href="/route";
    }

    return (
        <footer id="footer">
            <div id="route">
                <p>{station}</p>
            </div>
            <div id="button">
                <button onClick={redirection}>Full route</button>
            </div>
        </footer>
    )
}

export default Footer;

