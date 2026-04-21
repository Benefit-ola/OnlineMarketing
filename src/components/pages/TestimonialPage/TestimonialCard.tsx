import React from "react";

export default function TestimonialCard({ title, tag, children }) {
  return (
    <div className="border border-black bg-black rounded-xl p-5 hover:bg-black transition">

      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-white">{title}</h2>
        <span className="text-xs text-green-400">{tag}</span>
      </div>

      {/* Content */}
      <div className="text-sm text-white/70 leading-relaxed">
        {children}
      </div>
    </div>
  );
}