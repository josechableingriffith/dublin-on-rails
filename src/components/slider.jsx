import { useEffect, useMemo, useRef, useState } from "react";
import { STATIONS } from "../data/stationsData";
import { Blossom } from "@blossom-carousel/core";
import { useStore } from "@nanostores/react";
import { $currentLang } from "../utils/store"
import { getLangText } from "../utils/traslation";

function getPlaces() {

    const stationPlaces = useMemo(() => {

        const allPlaces = STATIONS.flatMap((station) => {
            if (!station.placesToVisit || station.placesToVisit.length === 0) {
                return [];
            }

            return station.placesToVisit.map((place) => ({
                ...place,
                station: station.stationName,
                stationFolder: station.stationName?.toLowerCase(),
            }));
        });

        return allPlaces.sort(() => Math.random() - 0.5).slice(0, 5);
        
    }, []);

    if (stationPlaces.length === 0) return null;
    
    return stationPlaces;
}

function SliderWelcomePage() {
    const places = getPlaces();
    const carouselRef = useRef(null);
    const blossomRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const lang = useStore($currentLang)

    useEffect(() => {
        const element = carouselRef.current;
        
        if (!element || places.length === 0) return;

        const blossom = Blossom(element);
        blossom.init();
        blossomRef.current = blossom;

        const handleScroll = () => {
            const scrollLeft = element.scrollLeft;
            const slideWidth = element.offsetWidth || 1;
            const currentIndex = Math.round(scrollLeft / slideWidth);
            setActiveIndex(currentIndex);
        };

        element.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            element.removeEventListener("scroll", handleScroll);

            if (blossomRef.current) {
                blossomRef.current.destroy();
            }
        };
    }, [places]);

    return (
        <div id="slider-wrapper">
            <div id="carousel" ref={carouselRef}>
                { places.map((place, index) => {
                    const stationFolder = (place.station || place.stationFolder).toLowerCase();
                    const bgUrl = place.bg ? `/stations-content/${stationFolder}/${place.bg}` : "#";
                    const stationUrl = place.bg ? `/stations/${stationFolder}` : "#";

                    return (
                        <a
                            key={place.id || index}
                            href={stationUrl}
                            data-blossom-slide
                            className="slide"
                            style={{ '--bg-place': `url('${bgUrl}')` }}
                            aria-label={`Go to ${place.station} station`}
                        >
                            <div id="info">
                                <p id="placeName">{getLangText(place.name, lang)}</p>
                                <div id="label">
                                    <p>{place.station}</p>
                                </div>
                            </div>
                        </a>
                    );
                })}
            </div>
            {
                places.length > 1 && (
                    <div className="blossom-dots" role="tablist">
                        {places.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                className={`dot ${activeIndex === index ? "active" : ""}`}
                                onClick={() => goToSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                )
            }
        </div>
    );
}

export default SliderWelcomePage;