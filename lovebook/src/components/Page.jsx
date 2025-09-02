import React from "react";
import Heart from "../assets/Heart.jsx";
import Sparkle from "../assets/Sparkle.jsx";
import Flower from "../assets/Flower.jsx";

const Doodle = ({ type, size = 28, className = "" }) => {
  if (type === "heart") return <Heart size={size} className={className} />;
  if (type === "sparkle") return <Sparkle size={size} className={className} />;
  if (type === "flower") return <Flower size={size} className={className} />;
  return null;
};

export default function Page({ data, className = "" }) {
  const { kind, content, doodles = [] } = data;

  return (
    <div
      className={`relative bg-page-bg border-2 border-page-border rounded-2xl shadow-page p-8 
                  lined-paper ${className}`}
      style={{ minHeight: 580 }}
    >
      {/* Doodles placed naturally, not just corners */}
      {doodles.map((d, i) => (
        <div key={i} className={`absolute ${d.pos}`}>
          <Doodle type={d.type} size={d.size} />
        </div>
      ))}

      {kind === "cover" && (
        <div className="h-full flex flex-col items-center justify-center text-center">
          <div className="font-display text-4xl text-rose-700 mb-3">
            Our Love Book
          </div>
          <div className="font-script text-2xl text-rose-500">
            By You & Your Girl
          </div>
          <p className="mt-6 text-rose-700/70 font-body">
            Tap Next to open the first page.
          </p>
        </div>
      )}

      {kind === "text" && (
        <div className="font-body text-[15.5px] leading-7 text-stone-800 select-none">
          <p className="drop-cap whitespace-pre-wrap">
            {content}
          </p>
        </div>
      )}

      {kind === "end" && (
        <div className="h-full flex flex-col items-center justify-center text-center">
          <div className="font-display text-3xl text-rose-700 mb-3">The End</div>
          <p className="font-script text-2xl text-rose-500">
            …but our story never ends.
          </p>
        </div>
      )}
    </div>
  );
}
