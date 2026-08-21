import { useStore } from "@nanostores/react";

import { $varAccessAllowed } from "../utils/store"
import WelcomePage from "../components/welcomePage";

export default function AccessController() {

    const isLocationAllowed = useStore($varAccessAllowed);
    
    console.log("location is " + isLocationAllowed);

    if (isLocationAllowed === false) {
        return <WelcomePage />
    }

    return (
        window.location.replace("/main-page")
    )
}