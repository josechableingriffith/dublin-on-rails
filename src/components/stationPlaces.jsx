import { useState, useEffect, useRef } from "react";
import { useStore } from "@nanostores/react";
import { $currentLang } from "../utils/store"
import { getLangText } from "../utils/traslation";
import { UI_TRANSLATIONS } from "../utils/traslation";


function StationMenu({ info, placesToVisit, placesToEat, station }) {

    const lang = useStore($currentLang)
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    const [selectedPlace, setSelectedPlace] = useState(null);
    const [modalType, setModalType] = useState(null); 

    const importantModalRef = useRef(null);
    const shortModalRef = useRef(null);

    const folderName = station?.toLowerCase();

    useEffect(() => {
        if (modalType === "important" && importantModalRef.current) {
            importantModalRef.current.showModal();
        } else if (modalType === "short" && shortModalRef.current) {
            shortModalRef.current.showModal();
        }
    }, [modalType]);

    const handleOpenModal = (place) => {
        setSelectedPlace(place);
        setModalType(place.important ? "important" : "short");
        document.body.style.overflow = "hidden";
    };

    const handleCloseModal = () => {
        if (importantModalRef.current?.open) importantModalRef.current.close();
        if (shortModalRef.current?.open) shortModalRef.current.close();
        setSelectedPlace(null);
        setModalType(null);
        document.body.style.overflow = "";
    };

    // Generar nombres base de las 4 fotos para la galería
    const baseName = selectedPlace?.bg?.replace(/\.[^/.]+$/, "") || "photo";
    const gallerySources = selectedPlace?.images?.length === 4
        ? selectedPlace.images
        : [
            selectedPlace?.images?.[0] || `gallery-1-${baseName}.jpg`,
            selectedPlace?.images?.[1] || `gallery-2-${baseName}.jpg`,
            selectedPlace?.images?.[2] || `gallery-3-${baseName}.jpg`,
            selectedPlace?.images?.[3] || `gallery-4-${baseName}.jpg`,
        ];

    return (
        <div id="station-menu">
            <div className="btn">
                <button type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M6 5.912c0-.155.037-.307.107-.443c.23-.44.75-.599 1.163-.354l10.29 6.088c.14.083.255.206.332.355c.23.44.08.995-.332 1.239L7.27 18.885a.8.8 0 0 1-.415.115C6.383 19 6 18.592 6 18.089z"/></svg>
                    Play audioguide
                    <span className="time">01:20</span>
                </button>
            </div>
            <p id="info-station">{getLangText(info, lang)}</p>

            {placesToVisit && placesToVisit.length > 0 && (
                <div id="featurePlace">
                    {placesToVisit.map((place, index) => {
                        const isMostVisited = index === 0;
                        return (
                            <button
                                type="button"
                                key={place.id || index}
                                className="place"
                                onClick={() => handleOpenModal(place)}
                                style={{
                                    "--bg-place": `url('/stations-content/${folderName}/${place.bg}')`
                                }}
                            >
                                <div className="info-place">
                                    <div className="lable-place">
                                        {isMostVisited && (
                                            <>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                                    <path
                                                        fill="currentColor"
                                                        d="M21.947 9.179a1 1 0 0 0-.868-.676l-5.701-.453l-2.467-5.461a.998.998 0 0 0-1.822-.001L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.213 4.107l-1.49 6.452a1 1 0 0 0 1.53 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4l4.536-4.082c.297-.268.406-.686.278-1.065"
                                                    />
                                                </svg>
                                                <p>{traslation.mostVisited}</p>
                                            </>
                                        )}
                                    </div>
                                    <p className="name-place">{getLangText(place.name, lang)}</p>
                                </div>

                                <div className="btn-place">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                        <path fill="currentColor" d="M7 1L5.6 2.5L13 10l-7.4 7.5L7 19l9-9z"/>
                                    </svg>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
            
            {placesToEat && placesToEat.length > 0 && (
            <div className="cardSubtitle">
                <h4>{traslation.stopIn}</h4>
            </div>
            )}

            {placesToEat && placesToEat.length > 0 && (
                <div id="otherPlaces">
                    {placesToEat.map((place, index) => {
                        return (
                            <button
                                type="button"
                                key={place.id || index}
                                className="place"
                                onClick={() => handleOpenModal(place)}
                                style={{
                                    "--bg-eat": `url('/stations-content/${folderName}/${place.bg}')`
                                }}
                            >
                                <div className="info-place">
                                    <p className="name-place">{getLangText(place.name, lang)}</p>
                                </div>
                                <div className="btn-place">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                        <path fill="currentColor" d="M7 1L5.6 2.5L13 10l-7.4 7.5L7 19l9-9z"/>
                                    </svg>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            {modalType === "important" && selectedPlace && (
                <dialog 
                    id="modal-important" 
                    className="modal" 
                    ref={importantModalRef}
                    onCancel={handleCloseModal}
                    onClick={(e) => { 
                        if (e.target === importantModalRef.current) handleCloseModal(); 
                    }}
                >
                    <div className="modal-content">
                        <div 
                            className="top-content"
                            style={{ "--bg-modal": `url('/stations-content/${folderName}/${selectedPlace.bg}')` }}
                        >
                            <div className="back-button">
                                <button type="button" className="modal-close" onClick={handleCloseModal} aria-label="Close modal">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64"/><path fill="currentColor" d="m237.2 512l265.5 265.3a32 32 0 0 1-45.4 45.4l-288-288a32 32 0 0 1 0-45.4l288-288a32 32 0 1 1 45.4 45.4z"/></svg>
                                </button>
                            </div>
                            <div className="play-button">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M6 5.912c0-.155.037-.307.107-.443c.23-.44.75-.599 1.163-.354l10.29 6.088c.14.083.255.206.332.355c.23.44.08.995-.332 1.239L7.27 18.885a.8.8 0 0 1-.415.115C6.383 19 6 18.592 6 18.089z"/></svg>
                            </div>
                            <div className="name">
                                <h1 className="place-name">{getLangText(selectedPlace.name, lang)}</h1>
                            </div>
                        </div>

                        <div className="bar">
                            <div className="detail-item detail-distance">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M8.04 20.384q-1.54-.617-1.54-1.596q0-.465.44-.891q.439-.426 1.204-.724l.787.668q-.417.157-.863.417q-.445.26-.557.511q.172.497 1.452.864T12 20q1.737 0 3.03-.367t1.464-.864q-.078-.257-.575-.517t-.938-.417l.78-.673q.835.304 1.287.73q.452.425.452.896q0 .98-1.54 1.596T12 21t-3.96-.616M12 18q-3.025-2.292-4.512-4.454Q6 11.385 6 9.304q0-1.563.541-2.738q.542-1.174 1.407-1.968t1.933-1.196T12 3t2.12.402q1.067.402 1.932 1.196t1.407 1.968T18 9.304q0 2.08-1.487 4.242T12 18m0-7.211q.671 0 1.143-.463t.472-1.153q0-.671-.472-1.143T12 7.558q-.652 0-1.134.472t-.481 1.143q0 .69.481 1.153t1.134.462"/></svg>
                                <div className="text">
                                    <span className="detail-label">{traslation.distance}:</span>
                                    <span className="detail-value val-distance">{selectedPlace.distance || "--"}</span>
                                </div>
                            </div>

                            <div className="detail-item detail-walking">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g fill="currentColor"><path d="M31.25 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-5.557 20.397l5.193 5.124a2 2 0 0 1 .457.693l2.769 7.055a2 2 0 0 1-3.724 1.462l-2.614-6.661l-8.928-8.81a2 2 0 0 1-.583-1.649l.715-6.32c-1.724 1.714-3.054 4.123-4.073 7.316a2 2 0 1 1-3.81-1.216c1.87-5.86 4.975-10.246 10.185-12.257l.023-.009c1.327-.493 2.707-.453 3.937.182c1.181.611 2.022 1.666 2.573 2.848l.648 1.4c.488 1.058.898 1.95 1.293 2.732c.553 1.1.998 1.83 1.438 2.342c.408.474.813.766 1.33.968c.556.217 1.335.367 2.538.403a2 2 0 1 1-.12 3.998c-1.445-.043-2.728-.228-3.873-.675c-1.183-.462-2.116-1.165-2.91-2.09c-.5-.582-.94-1.247-1.35-1.97z"/><path d="m18.263 30.22l3.315 3.18l-1.526 5.147a2 2 0 0 1-.684 1.006l-5.134 4.023a2 2 0 0 1-2.467-3.15l4.632-3.628l1.395-4.71z"/></g></svg>
                                <div className="text">
                                    <span className="detail-label">{traslation.walking}:</span>
                                    <span className="detail-value val-walking">{selectedPlace.walkingTime || "--"}</span>
                                </div>
                            </div>

                            <div className="detail-item detail-maps">
                                <a className="val-maps-link" href={selectedPlace.mapsLink || "#"} target="_blank" rel="noopener noreferrer">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m5.253 4.196l-1.227.712c-.989.573-1.483.86-1.754 1.337C2 6.722 2 7.302 2 8.464v8.164c0 1.526 0 2.29.342 2.714c.228.282.547.472.9.535c.53.095 1.18-.282 2.478-1.035c.882-.511 1.73-1.043 2.785-.898c.48.065.937.293 1.853.748l3.813 1.896c.825.41.833.412 1.75.412H18c1.886 0 2.828 0 3.414-.599c.586-.598.586-1.562.586-3.49v-6.74c0-1.927 0-2.89-.586-3.49c-.586-.598-1.528-.598-3.414-.598h-2.079c-.917 0-.925-.002-1.75-.412L10.84 4.015C9.449 3.323 8.753 2.977 8.012 3S6.6 3.415 5.253 4.196M8 3v14.5m7-11v14"/></svg>
                                    <div className="text">
                                        <span>Google Maps</span>
                                    </div>
                                </a>
                            </div>

                            {selectedPlace.isFree === false && selectedPlace.ticketLink && (
                                <div className="detail-item detail-ticket">
                                    <a className="val-ticket-link" href={selectedPlace.ticketLink} target="_blank" rel="noopener noreferrer">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M21 5H3c-.55 0-1 .45-1 1v3.55c0 .48.33.89.8.98a1.499 1.499 0 0 1 0 2.94c-.47.09-.8.5-.8.98V18c0 .55.45 1 1 1h18c.55 0 1-.45 1-1v-3.55c0-.48-.33-.89-.8-.98a1.499 1.499 0 0 1 0-2.94c.47-.09.8-.5.8-.98V6c0-.55-.45-1-1-1m-1 3.84c-1.2.57-2 1.79-2 3.16s.8 2.59 2 3.16V17h-4v-2h-1v2H4v-1.84c1.2-.57 2-1.79 2-3.16s-.8-2.59-2-3.16V7h11v1h1V7h4z"/><path fill="currentColor" d="M15 9h1v2h-1zm0 3h1v2h-1z"/></svg>
                                        <div className="text">
                                            <span>{traslation.tickets}</span>
                                        </div>
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="bottom-content">
                            <div className="place-description">{getLangText(selectedPlace.description, lang)}</div>
                            {selectedPlace.doYouKnow && (
                                <div className="dyk">
                                    <h4>{traslation.doYouKnow}</h4>
                                    <p>{getLangText(selectedPlace.doYouKnow, lang)}</p>
                                </div>
                            )}
                            <div className="gallery">
                                {gallerySources.map((src, idx) => (
                                    <img
                                        key={idx}
                                        className="gallery-img"
                                        src={src.startsWith("/") ? src : `/stations-content/${folderName}/${src}`}
                                        alt={`${getLangText(selectedPlace.name, lang)} - ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </dialog>
            )}

            {modalType === "short" && selectedPlace && (
                <dialog 
                    id="modal-short" 
                    className="modal" 
                    ref={shortModalRef}
                    onCancel={handleCloseModal}
                    onClick={(e) => { 
                        if (e.target === shortModalRef.current) handleCloseModal(); 
                    }}
                >
                    <div className="modal-content">
                        <div className="title">
                            <h3>{traslation.aboutPlace}</h3>
                        </div>
                        <div className="image">
                            <img
                                src={`/stations-content/${folderName}/${selectedPlace.bg}`}
                                alt={getLangText(selectedPlace.name, lang) || "Place image"}
                                className="place-img"
                            />
                        </div>
                        <div className="info">
                            <h3 className="place-name">{getLangText(selectedPlace.name, lang)}</h3>
                            <p className="place-description">{getLangText(selectedPlace.description, lang)}</p>
                        </div>
                    </div>
                </dialog>                
            )}
        </div>
    );
}

export default StationMenu;