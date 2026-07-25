import { useEffect, useRef } from "react";
import { Blossom } from "@blossom-carousel/core";
import "../styles/carrusel.css";

export default function Carrusel() {
    const containerRef = useRef(null);
    const instanceRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            instanceRef.current = Blossom(containerRef.current, {
                repeat: false,
            });

            if (instanceRef.current && typeof instanceRef.current.init === 'function') {
                instanceRef.current.init();
            }
        }

        return () => {
            if (instanceRef.current && typeof instanceRef.current.destroy === 'function') {
                instanceRef.current.destroy();
            }
        };
    }, []);

    return (
        <div className="carrusel-container">
            <div ref={containerRef} className="blossom-carousel">
                <div className="blossom-track">
                    
                    {/* Tarjeta Estación 1 */}
                    <div className="station-card">
                        <span className="badge">Siguiente Parada</span>
                        <h3>Pearse Station 🚉</h3>
                        <p>Historia de Trinity College y el centro victoriano.</p>
                        <button className="play-btn">▶ Reproducir Audio (3 min)</button>
                    </div>

                    {/* Tarjeta Estación 2 */}
                    <div className="station-card">
                        <span className="badge">Ruta Norte</span>
                        <h3>Tara Street 🚇</h3>
                        <p>El corazón financiero y las orillas del Río Liffey.</p>
                        <button className="play-btn">▶ Reproducir Audio (2 min)</button>
                    </div>

                    {/* Tarjeta Estación 3 */}
                    <div className="station-card">
                        <span className="badge">Punto Central</span>
                        <h3>Connolly Station 🏛️</h3>
                        <p>Conexión principal hacia el norte y Custom House.</p>
                        <button className="play-btn">▶ Reproducir Audio (4 min)</button>
                    </div>

                </div>
            </div>
        </div>
    );
}