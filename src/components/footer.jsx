import { useState } from "react";
import { useStore } from "@nanostores/react";
import { $currentLang } from "../utils/store"
import  RouteMap  from "../components/routeMap"
import { UI_TRANSLATIONS } from "../utils/traslation";
import { LinearRoute } from "../components/footerRoute";


function Footer() {
    
    const lang = useStore($currentLang)
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    // Cerrar al hacer clic en el fondo oscuro exterior
    const handleBackdropClick = (e) => {
        if (e.target.id === "myModal") {
            closeModal();
        }
    };

    return (
        <>
            {/* --------- FOOTER --------- */}
            <footer id="footer">
                <button id="myBtn" onClick={openModal}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path fill="currentColor" d="M10 20a10 10 0 1 1 0-20a10 10 0 0 1 0 20M7.88 7.88l-3.54 7.78l7.78-3.54l3.54-7.78zM10 11a1 1 0 1 1 0-2a1 1 0 0 1 0 2"/>
                    </svg>
                        {traslation.exploreRoute}
                </button>
                <div id="route">
                    <LinearRoute client:only="react" />
                </div>
            </footer>

            <div 
                id="myModal" 
                className={`modal ${isOpen ? "show" : ""}`.trim()}
                onClick={handleBackdropClick}
            >
                <div id="modal-content" className="modal-content">
                    <div id="modal-top-part">
                        <div id="back-button" className="close" onClick={closeModal}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path fill="currentColor" d="m16.192 6.344l-4.243 4.242l-4.242-4.242l-1.414 1.414L10.535 12l-4.242 4.242l1.414 1.414l4.242-4.242l4.243 4.242l1.414-1.414L13.364 12l4.242-4.242z"/>
                            </svg>
                        </div>
                        <div id="title">
                            <h1>{traslation.exploreRoute}</h1>
                        </div>
                        <div className="subtitle">
                            <h2>{traslation.north}</h2>
                        </div>
                    </div>
                    <div id="modal-bottom-part">
                        <RouteMap />
                        <div className="subtitle">
                            <h2>{traslation.south}</h2>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Footer;  