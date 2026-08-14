import { useState, useEffect, useRef } from "react";
import { useStore } from "@nanostores/react";
import {    $varClosestStation, 
            $varClosestStationDist, 
            $varActualStation, 
            $varNextStation, 
            $varPreviousStation 
        } from '../utils/store';
import { STATIONS } from "../data/stationsData";
import  Footer  from "../components/footer";
import StationAudio from "../components/audioStation"

// --------- Welcome Page --------- //

function WelcomePage({closestStation, closestStationDist, closestStationData}){
    
    const { mapsLink } = closestStationData;

    return (
        <div id="welcomePage" className="contentBody">
            <div id="title">
                <h1>Welcome!</h1>
                <h2>Head to a station to get started</h2>
            </div>
            <div id="elements">
                <div id="slider">
                    <div id="info">
                        <p id="placeName">Malahide Castle</p>
                        <div id="label">
                            <p>Malahide</p>
                        </div>
                    </div>
                </div>
                <div id="closestStation">
                    <p id="heading">Your closest station</p>
                    <div id="station">
                        <div id="infoStation">
                            <p id="nameStation">{closestStation}</p>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M15 18.932c-.966.068-2.002.068-3.04.068c-1.014 0-2.021 0-2.96-.063V21H6v-1l.711-1.423C5.09 18.106 4 17.11 4 15V7c0-4 3.955-4 8-4s8 0 8 4v8c0 2.092-1.095 3.09-2.717 3.566L18 20v1h-3zM7 16a1 1 0 1 0 0-2a1 1 0 0 0 0 2m10 0a1 1 0 1 0 0-2a1 1 0 0 0 0 2M6 6v6h12V6z"/></svg>
                            <p id="distance">{closestStationDist}</p>
                        </div>
                        <div id="btnStation">
                            <a href={mapsLink} target="_blank">Google Maps</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --------- Stationg Page --------- //

function StationPage({stationData}){
    return (
        <div id="stationPage" className="contentBody">
            s
        </div>
    );
}

// --------- Traveling Page --------- //

function TravellingPage({nextStation, nextStationData, children}){

    const { stationName, info, placesToVisit, placesToEat, bg } = nextStationData;

    return (
        <div id="travellingPage" className="contentBody">
            <div id="top-part"
                style={{ '--bg-station': `url('/stations-content/${nextStation?.toLowerCase()}/${bg}')` }}
            >
                <div id="station-title">
                    <h2>On your way to</h2>
                    <h1>{nextStation ? nextStation :"the next station"}</h1>
                </div>
                <div id="station-audio">
                    <StationAudio audioSrc={`/stations-content/${nextStation?.toLowerCase()}/${nextStation?.toLowerCase()}-audio.mp3`}/>
                </div>
                <div id="card-title">   
                    <h3>Explore {nextStation ? nextStation :"the next station"}</h3>
                    <button>See more</button>
                </div>
            </div>
            <div id="bottom-part">
                <div id="station-menu">
                    <p id="info-station">{info}</p>
                    {placesToVisit && placesToVisit.length > 0 && (
                        <div id="featurePlace">
                            {placesToVisit.map((place, index) => {
                                const isMostVisited = index === 0;
                                return (
                                    <div key={place.id || index} 
                                        className="place"
                                        style={{ '--bg-place': `url('/stations-content/${nextStation?.toLowerCase()}/${place.bg}')` }}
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
                                                        <p>Most Visited</p>
                                                    </>
                                                )}
                                            </div>
                                            
                                            <p className="name-place">{place.name}</p>
                                        </div>

                                        <div className="btn-place">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                <path fill="currentColor" d="M7 1L5.6 2.5L13 10l-7.4 7.5L7 19l9-9z"/>
                                            </svg>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    <div className="cardSubtitle">
                        <h5>Don't forget stop in...</h5>
                    </div>
                    {placesToEat && placesToEat.length > 0 && (
                        <div id="otherPlaces">
                            {placesToEat.map((place, index) => {
                                return (
                                    <div 
                                        key={place.id || index} 
                                        className="place"
                                        style={{ '--bg-eat': `url('/stations-content/${nextStation?.toLowerCase()}/${place.bg}')` }}
                                    >
                                        <p className="name-place">{place.name}</p>
                                        
                                        <div className="btn-place">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                <path fill="currentColor" d="M7 1L5.6 2.5L13 10l-7.4 7.5L7 19l9-9z"/>
                                            </svg>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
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

    return <StationPage actualStationData={actualStationData} />;
}

export default MainContent;
