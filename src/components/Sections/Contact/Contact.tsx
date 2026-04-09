// import BackgroundCircle from "../../BackgroungCircle/BackkgroungCircle";
// import FloatingCircle from "../../FloatingCircle/FloatingCircle";
// import Container from "../../Container/Container";
// import IconButton from "../../IconButton/IconButton";
// import { FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
// import HeroImg from "../../../assets/Hero.jpeg";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen overflow-hidden bg-[#f5f5f5]">

//       {/* Background */}
//       <BackgroundCircle />

//       {/* Floating circles */}
//       <FloatingCircle className="w-32 h-32 top-[20%] right-[10%]" />
//       <FloatingCircle className="w-24 h-24 bottom-[10%] left-[5%]" />

//       <Container>
//         <div className="relative min-h-screen flex items-center justify-between ">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex flex-col text-left max-w-xl">

//             <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1f1f1f] leading-tight tracking-tight">
//               Joseph Riches
//             </h1>

//             <p className="text-lg md:text-xl mt-2 text-black font-medium">
//               Digital Marketer / Content Strategist
//             </p>

//             {/* Divider */}
//             <div className="flex items-center gap-3 mt-4">
//               <div className="w-24 md:w-36 h-[1px] bg-black/70" />
//               <div className="w-2 h-2 bg-black rounded-full" />
//               <div className="w-24 md:w-36 h-[1px] bg-black/70" />
//             </div>

//             {/* Description */}
//             <p className="mt-4 text-black  leading-relaxed text-5xl md:text-base">
//               Driving brand growth through strategy, storytelling & high-performing content.
//             </p>

//             {/* ICONS */}
//             <div className="flex gap-8 mt-8">

//               <IconButton className="hover:scale-110 transition-transform">
//                 <FaInstagram size={18} />
//               </IconButton>

//               <IconButton className="hover:scale-110 transition-transform">
//                 <FaEnvelope size={18} />
//               </IconButton>

//               <IconButton className="hover:scale-110 transition-transform">
//                 <FaPhone size={18} />
//               </IconButton>

//             </div>

//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="relative z-10 flex items-center justify-center">

//             {/* soft glow background (fake background removal effect) */}
//             <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] bg-black/10 rounded-full blur-3xl" />

//             <img
//               src={HeroImg}
//               alt="Hero"
//               className="relative w-[280px] md:w-[360px] lg:w-[420px] object-cover drop-shadow-2xl"
//             />

//           </div>

//         </div>
//       </Container>

//     </section>
//   );
// }


import React from "react";
import BackgroundCircle from "../../BackgroungCircle/BackkgroungCircle";
import FloatingCircle from "../../FloatingCircle/FloatingCircle";
import Container from "../../Container/Container";
import IconButton from "../../IconButton/IconButton";
import { FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import HeroImg from "../../../assets/Hero.jpeg";

export default function Contact() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f3efe9]">
      {/* Background */}
      <BackgroundCircle />

      {/* Floating circles (thin aesthetic lines) */}
      <FloatingCircle className="w-40 h-40 top-[18%] right-[12%] border-pink-200" />
      <FloatingCircle className="w-64 h-64 bottom-[0%] right-[0%] border-pink-100" />

      <Container>
        <div className="relative min-h-screen flex items-center text-center justify-between gap-10">
          {/* LEFT CONTENT */}
          <div className="relative z-10 flex flex-col text-left max-w-xl">
            
            

            <h1 className="text-5xl md:text-6xl lg:text-7xl text-center font-serif font-bold text-[#1f1f1f] leading-tight tracking-tight">
              Let's build
            </h1>

            <p className="text-lg md:text-2xl  text-center text-[#1f1f1f] font-medium">
              Together.
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mt-5 text-center">
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
              <div className="w-2 h-2 bg-black rounded-full" />
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
            </div>

            {/* Description */}
            <p className="mt-5 text-black/70 leading-relaxed text-sm md:text-base max-w-md">
             If you are look for someone who brings creativies, structure, and results let talk </p>

          <div >
            <h2 className="text-2xl font-bold text-[#1f1f1f]">Reach me: <span className="fles">   <IconButton className="hover:scale-110 transition-transform">
                  <FaInstagram size={18} />
                </IconButton> 
                 <IconButton className="hover:scale-110 transition-transform">
                <FaEnvelope size={18} />
              </IconButton>
               <IconButton className="hover:scale-110 transition-transform">
                <FaPhone size={18} />
              </IconButton>
                </span></h2>
          
            </div>
            <h3 className="text-lg font-semibold text-[#1f1f1f] mt-5">just click on the icons to take you straight to my pages!</h3>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative z-10 flex items-center justify-center">
            {/* soft glow */}
            <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] bg-black/10 rounded-full blur-3xl" />

            <img
              src={HeroImg}
              alt="Hero"
              className="relative w-[300px] md:w-[380px] lg:w-[440px] object-cover drop-shadow-2xl"
            />
          </div>
        </div>

        {/* LEFT ARROWS */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-60">
          <div className="w-4 h-4 border-l-2 border-b-2 rotate-45" />
          <div className="w-4 h-4 border-l-2 border-b-2 rotate-45" />
          <div className="w-4 h-4 border-l-2 border-b-2 rotate-45" />
        </div>
      </Container>
    </section>
  );
}
