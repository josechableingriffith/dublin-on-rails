import { useState, useEffect, useRef } from "react";
import { useStore } from "@nanostores/react";
import {    $varClosestStation, 
            $varClosestStationDist, 
            $varActualStation, 
            $varNextStation, 
            $varPreviousStation,
            $currentLang, 
        } from '../utils/store';
import { STATIONS } from "../data/stationsData";
import  Footer  from "../components/footer";
import StationAudio from "../components/audioStation"
import SliderWelcomePage from "../components/slider";
import StationMenu from "../components/stationPlaces";
import { UI_TRANSLATIONS } from "../utils/traslation";


// --------- Welcome Page --------- //

function WelcomePage({closestStation, closestStationDist, closestStationData}){
    
    const { mapsLink = "#" } = closestStationData || {};

    const lang = useStore($currentLang) || "en";
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    return (
        <div id="welcomePage" className="contentBody">
            <div id="title">
                <h1>{traslation.welcome}</h1>
                <h2>{traslation.subWelcome}</h2>
            </div>
            <div id="elements">
                <SliderWelcomePage />
                <div id="closestStation">
                    <p id="heading">{traslation.closest}</p>
                    <div id="station">
                        <div id="infoStation">
                            <p id="nameStation">{closestStation}</p>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M15 18.932c-.966.068-2.002.068-3.04.068c-1.014 0-2.021 0-2.96-.063V21H6v-1l.711-1.423C5.09 18.106 4 17.11 4 15V7c0-4 3.955-4 8-4s8 0 8 4v8c0 2.092-1.095 3.09-2.717 3.566L18 20v1h-3zM7 16a1 1 0 1 0 0-2a1 1 0 0 0 0 2m10 0a1 1 0 1 0 0-2a1 1 0 0 0 0 2M6 6v6h12V6z"/></svg>
                            <p id="distance">{closestStationDist}</p>
                        </div>
                        <div id="btnStation">
                            <a href={mapsLink} target="_blank" rel="noopener noreferrer">Google Maps</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --------- Stationg Page --------- //

function StationPage({actualStationData, children}){

    if (!actualStationData) return null;

    const { stationName, bg } = actualStationData;

    const lang = useStore($currentLang) || "en";
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    return (
        <div id="stationPage" className="contentBody">
            <div id="full-part"
                style={{ '--bg-station': `url('/stations-content/${stationName?.toLowerCase()}/${bg}')` }}
            >
                <div id="station-title">
                    <h2>{traslation.arriveTo}</h2>
                    <h1>{stationName ? stationName :"a DART station"}</h1>
                </div>
                <div id="card-title">   
                    <h3>{traslation.explore} {stationName ? stationName :"the next station"}</h3>
                    <a 
                        href={`/stations/${stationName?.toLowerCase()}`} 
                        className="btn-explore"
                    >
                        <button>{traslation.btnExploring}</button> 
                    </a>
                </div>
            </div>
            {children}
        </div>
    );
}

// --------- Traveling Page --------- //

function TravellingPage({nextStation, nextStationData, children}){

    if (!nextStationData) return null;

    const { info, placesToVisit, placesToEat, bg, audioName } = nextStationData;

    const lang = useStore($currentLang) || "en";
    const traslation = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    return (
        <div id="travellingPage" className="contentBody">
            <div id="top-part"
                style={{ '--bg-station': `url('/stations-content/${nextStation?.toLowerCase()}/${bg}')` }}
            >
                <div id="station-title">
                    <h2>{traslation.onWayTo}</h2>
                    <h1>{nextStation ? nextStation :"the next station"}</h1>
                </div>
                <div id="station-audio">
                    <StationAudio audioSrc={`/stations-content/${nextStation?.toLowerCase()}/${nextStation?.toLowerCase()}-audio-${lang}.mp3`}  audioName={audioName} />
                </div>
                <div id="card-title">   
                    <h3>{traslation.explore} {nextStation ? nextStation :"the next station"}</h3>
                </div>
            </div>
            <div id="bottom-part">
                <StationMenu info={info} placesToVisit={placesToVisit} placesToEat={placesToEat} station={nextStation}/>
            </div>  
            {children}
        </div>
    );
}

function MainContent() {
    const closestStation = useStore($varClosestStation);
    const closestStationDist = useStore($varClosestStationDist);
    const actualStationName = useStore($varActualStation);
    const previousStation = useStore($varPreviousStation);
    const nextStation = useStore($varNextStation);

    const nextStationData = STATIONS.find(s => s.stationName === nextStation);
    const actualStationData = STATIONS.find(s => s.stationName === actualStationName);
    const closestStationData = STATIONS.find(s => s.stationName === closestStation);

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <div className="loading">Cargando GPS...</div>;
    }
    
    if (!actualStationName && !previousStation) {
        return <WelcomePage 
                    closestStation = {closestStation}
                    closestStationDist = {closestStationDist}
                    closestStationData={closestStationData}
                />;
    }

    if (!actualStationName && previousStation) {
        
        return (
            <TravellingPage 
                nextStation={nextStation} 
                nextStationData={nextStationData} 
            >
                <Footer />
            </TravellingPage>
        );
    }

    return (
        <StationPage actualStationData={actualStationData} >
            <Footer />
        </StationPage>
    );
}

export default MainContent;
