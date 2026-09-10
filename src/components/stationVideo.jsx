import React, { useState, useRef, useEffect } from 'react';

export default function StationVideo({ videoSrc }) {
    const [isOpen, setIsOpen] = useState(false);
    const videoRef = useRef(null);

    if (!videoSrc) return null;

    const handleOpen = (e) => {
        e.stopPropagation(); 
        setIsOpen(true);
    };

    const handleClose = (e) => {
        if (e) e.stopPropagation();
        if (videoRef.current) {
        videoRef.current.pause();
        }
        setIsOpen(false);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
        if (e.key === 'Escape' && isOpen) {
            handleClose();
        }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return (
        <>
            <button type="button" onClick={handleOpen} className='play-button'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path fill="currentColor" fillRule="evenodd" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2S2 6.477 2 12s4.477 10 10 10m-1.306-6.154l4.72-2.787c.781-.462.781-1.656 0-2.118l-4.72-2.787C9.934 7.706 9 8.29 9 9.214v5.573c0 .923.934 1.507 1.694 1.059" clipRule="evenodd" />
                </svg>
            </button>

        {isOpen && (
            <div className="backdrop" onClick={handleClose}>
                <div className="video-frame" onClick={(e) => e.stopPropagation()}>
                    <video src={videoSrc} autoPlay className="video"></video>
                </div>
            </div>
        )}
        </>
    );
}