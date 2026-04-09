import { useRef } from "react";

// ✅ Reusable Video Card Component
export function VideoCard({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-[2.5rem] border-[8px] border-black w-[180px] h-[360px] bg-black overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300"
    >
      {/* Notch */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-10" />

      <video
        ref={videoRef}
        src={src}
        muted
        loop
        className="w-full h-full object-cover"
      />
    </div>
  );
}

// ✅ Reusable Section Component
export default function WorkExperience() {
  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
    "/videos/video3.mp4",
    "/videos/video4.mp4",
  ];

  return (
    <section className="min-h-screen bg-[#e6e0db] px-6 md:px-20 py-20 flex flex-col items-center relative">
      {/* Page Badge */}
      <div className="absolute right-10 top-10 text-center border rounded-full w-20 h-20 flex flex-col items-center justify-center text-sm">
     
      </div>

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight">
          WORK EXPERIENCE
        </h1>
        <p className="text-sm md:text-base tracking-wide mt-2">
          P.S: CLICK ON THE THUMBNAIL TO PLAY THE VIDEO
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {videos.map((src, index) => (
          <VideoCard key={index} src={src} />
        ))}
      </div>
    </section>
  );
}
