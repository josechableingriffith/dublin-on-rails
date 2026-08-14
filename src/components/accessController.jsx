import { useStore } from "@nanostores/react";

import { $varAccessAllowed } from "../utils/store"
import MainPage from "../components/mainPage";
import WelcomePage from "../components/welcomePage";

export default function AccessController({children}) {
    const isLocationAllowed = useStore($varAccessAllowed);
    console.log(isLocationAllowed);

    if (isLocationAllowed === false) {
        return <WelcomePage />
    }

    return (
        <div>
            {children}
            <MainPage />
        </div>
    )
}