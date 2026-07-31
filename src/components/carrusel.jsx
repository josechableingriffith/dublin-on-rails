import { useEffect, useRef } from "react";
import { Blossom } from "@blossom-carousel/core";
import "@blossom-carousel/core/style.css";

export default function ParallaxCarrusel() {
    const containerRef = useRef(null);

    useEffect(() => {
        let blossom = null;

        if (containerRef.current) {
            blossom = Blossom(containerRef.current);
            blossom.init();
        }

        return () => {
            if (blossom && typeof blossom.destroy === "function") {
                blossom.destroy();
            }
        };
    }, []);

    return (
        <div className="carousel-wrapper">
            {/* Contenedor principal controlado por Blossom */}
            <div ref={containerRef} className="carousel">
                
                {/* Slide 1 */}
                <div className="slide">
                    <div className="card station-pearse">
                        <div className="card-overlay">
                            <span className="badge">Estación Detectada</span>
                            <h3>Pearse Station 🚉</h3>
                            <p>Descubre el centro victoriano de Dublín.</p>
                        </div>
                    </div>
                </div>

                {/* Slide 2 */}
                <div className="slide">
                    <div className="card station-tara">
                        <div className="card-overlay">
                            <span className="badge">Ruta Norte</span>
                            <h3>Tara Street 🚇</h3>
                            <p>El corazón financiero a orillas del Liffey.</p>
                        </div>
                    </div>
                </div>

                {/* Slide 3 */}
                <div className="slide">
                    <div className="card station-connolly">
                        <div className="card-overlay">
                            <span className="badge">Punto Central</span>
                            <h3>Connolly Station 🏛️</h3>
                            <p>Conexión principal y Custom House.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}