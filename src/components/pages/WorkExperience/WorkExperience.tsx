import { useRef, useState } from "react";
import { PiArrowFatRightThin } from "react-icons/pi";
import drive from "../../../assets/drive.png";

// 🎬 Video Card
export function VideoCard({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handleClick = () => {
    if (!videoRef.current) return;

    if (playing) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="relative cursor-pointer rounded-[2.5rem] border-[8px] border-black w-full max-w-[180px] aspect-[9/16] bg-black overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300"
    >
      {/* Notch */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-10" />

      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center text-white text-sm bg-black/40">
          ▶ Play
        </div>
      )}
    </div>
  );
}

// 📄 Page
export default function WorkExperience() {
  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
    "/videos/video3.mp4",
    "/videos/video4.mp4",
  ];

  return (
    <section className="min-h-screen bg-[#e6e0db] px-6 md:px-20 py-20 flex flex-col items-center">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight">
          WORK EXPERIENCE
        </h1>
        <p className="text-sm md:text-lg tracking-wide mt-2">
          Click on a thumbnail to play the video
        </p>
      </div>

      {/* Videos */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {videos.map((src, index) => (
          <VideoCard key={index} src={src} />
        ))}
      </div>

      {/* 🔥 FIXED GOOGLE DRIVE SECTION */}
      <div className="mt-12 flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
        
        <p className="font-serif text-lg md:text-xl">
          For more video click on the google drive icon to see the rest of my videos
        </p>

        <div className="flex items-center gap-3">
          <PiArrowFatRightThin size={30} className="text-[#D1B8B0]" />

          <a
            href="https://drive.google.com/" // 🔥 replace with your actual link
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition"
          >
            <img src={drive} alt="Google Drive" className="w-10" />
          </a>
        </div>
      </div>
    </section>
  );
}