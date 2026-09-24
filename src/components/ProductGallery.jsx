import React, { useState } from "react";
import { Search } from "lucide-react";

export default function ProductGallery({ images, alt }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex gap-3">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setActiveIndex(i)}
            className={`h-16 w-14 overflow-hidden rounded-sm border transition ${
              activeIndex === i
                ? "border-[#1B1712]"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <img src={src} alt={`${alt} thumbnail ${i + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="relative flex-1 overflow-hidden rounded-sm bg-[#eee]">
        <img
          src={images[activeIndex]}
          alt={alt}
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90">
          <Search className="h-4 w-4 text-[#1B1712]/60" />
        </span>
        <span className="absolute bottom-3 left-3 rounded-sm bg-black/70 px-2 py-1 text-[10px] text-white">
          {activeIndex + 1} of {images.length}
        </span>
      </div>
    </div>
  );
}
