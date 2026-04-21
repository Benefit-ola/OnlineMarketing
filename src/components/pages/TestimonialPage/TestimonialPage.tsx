import React from "react";
import TestimonialCard from "./TestimonialCard";


export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#e6e0db] text-white px-6 md:px-12 py-8">

      {/* HEADER */}
      <header className="mb-12 text-center">
        
        <h1 className="text-3xl md:text-5xl text-black font-extrabold">
          Testimonials / Social Proof
        
        </h1>
      </header>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        <TestimonialCard title="Instagram" tag="5 Comments">
          My girl I love your content 🔥<br />
          This is helpful 😊<br />
          Girl you speak so well!
        </TestimonialCard>

        <TestimonialCard title="WhatsApp Group" tag="Group Chat">
          Team announcement went well 📌<br />
          Staff of the month recognition 🏆
        </TestimonialCard>

        <TestimonialCard title="WhatsApp DM" tag="DM">
          You are wonderful, Glorious 😩<br />
          Best coach ever ❤️
        </TestimonialCard>

        <TestimonialCard title="Mentorship Chat" tag="DM">
          I will meet you physically someday 🤗<br />
          Thank you for all you do 🙏🏾
        </TestimonialCard>

      </div>
    </main>
  );
}