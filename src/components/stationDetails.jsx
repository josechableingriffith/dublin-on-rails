import { useStore } from "@nanostores/react";
import { $currentLang } from "../utils/store";
import { UI_TRANSLATIONS } from "../utils/traslation";
import StationMenu from "../components/stationPlaces";
import StationVideo from "../components/stationVideo";

export default function StationDetailView({ stationData, folderName }) {
    const lang = useStore($currentLang) || "en";
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    return (
        <div id="stationDetails">
            <div 
                id="head-part" 
                style={{ '--bg-station': `url('/stations-content/${folderName}/bg-${folderName}.jpg')` }}
            >
                <div id="back">
                    <a href="/main-page">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                            <path fill="currentColor" d="m4 10l-.707.707L2.586 10l.707-.707zm17 8a1 1 0 1 1-2 0zM8.293 15.707l-5-5l1.414-1.414l5 5zm-5-6.414l5-5l1.414 1.414l-5 5zM4 9h10v2H4zm17 7v2h-2v-2zm-7-7a7 7 0 0 1 7 7h-2a5 5 0 0 0-5-5z"/>
                        </svg>
                        <p>{traslation.btnBack}</p>
                    </a>
                </div>
                <div id="details-station">
                    <div id="station-name">
                        <h1>{stationData.stationName}</h1>
                        <h3>{stationData.county}</h3>
                    </div>
                    <StationVideo videoSrc={stationData.video 
                        ? `/stations-content/${folderName}/${stationData.video}` 
                        : null 
                    }/>
                </div>
            </div>

            <div id="bottom-part">
                <h2>{traslation.explore} {stationData.stationName}</h2>
                <div id="gallery">
                    <img src={`/stations-content/${folderName}/gallery-${folderName}-1.jpg`} alt="gallery" />
                    <img src={`/stations-content/${folderName}/gallery-${folderName}-2.jpg`} alt="gallery" />
                    <img src={`/stations-content/${folderName}/gallery-${folderName}-3.jpg`} alt="gallery" />
                    <img src={`/stations-content/${folderName}/gallery-${folderName}-4.jpg`} alt="gallery" />
                </div>
                <StationMenu 
                    info={stationData.info} 
                    placesToVisit={stationData.placesToVisit} 
                    placesToEat={stationData.placesToEat} 
                    station={stationData.stationName} 
                    audioName={stationData.audioName}
                />
            </div> 
        </div>
    );
}