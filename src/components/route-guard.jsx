import { useStore } from "@nanostores/react";
import { $varAccessAllowed } from '../store';
import { useEffect } from "react";

function IsGpsAllowed() {

    const status = useStore($varAccessAllowed);
        console.log(status)

    if ("geolocation" in navigator) { 
			navigator.geolocation.getCurrentPosition(
                (position) => {
                    $varAccessAllowed.set(true);
                },
                (error) => {    
                    window.location.replace("/");
                    console.log("El usuario rechazó el permiso o hubo un error.");
                }
            );
        }

    
    return ([]);
    
}

export default IsGpsAllowed;