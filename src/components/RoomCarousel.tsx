"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  images: string[];
  alt: string;
  /** ms between slides while hovering */
  interval?: number;
};

export default function RoomCarousel({ images, alt, interval = 1100 }: Props) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-advance only while the mouse is over the card.
  useEffect(() => {
    if (!hovering || images.length <= 1) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [hovering, images.length, interval]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setIndex(0);
      }}
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
          style={{ opacity: i === index ? 1 : 0 }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      ))}

      {/* Slide indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === index ? "16px" : "6px",
                background: i === index ? "#f2ecdc" : "rgba(242,236,220,0.55)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
