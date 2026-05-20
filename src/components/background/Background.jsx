import "./Background.css"
import video2 from "../../assets/background_1.mp4"
import { useRef, useEffect } from "react";


export default function Background ({stopAtY = 500}) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleScroll = () => {
            const scrollY = window.scrollY;
            if (scrollY >= stopAtY) {
                video.pause();
            } else {
                // Resume playing when scrolled back above the threshold
                video.play().catch(e => console.log("Playback prevented:", e));
            }
        };

        // Initial check in case page loads already scrolled past threshold
            handleScroll();

            window.addEventListener("scroll", handleScroll);
            return () => window.removeEventListener("scroll", handleScroll);
    }, [stopAtY]);


    return(
        <div className="video-container">
            <video 
            ref={videoRef}
            src={video2} 
            autoPlay 
            muted 
            loop
            />
            
        </div>
    );
}
