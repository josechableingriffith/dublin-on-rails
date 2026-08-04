import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';

function Footer() {
    const station = useStore($varActualStation);

    return (
        <div></div>
    )
}

export default Footer;

