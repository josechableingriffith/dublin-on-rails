import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';

function Footer() {
    const station = useStore($varActualStation);
    console.log("d")
    
    return (
        <footer>
            <div>
                <p>{station}</p>
            </div>
            <div>
                <a href="/route">Full route</a>
            </div>
        </footer>
    )
}

export default Footer;

