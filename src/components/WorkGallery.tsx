import { useEffect, useRef, useState, type CSSProperties } from "react";

type WorkGalleryProps = {
  images?: string[];
  height?: string;
  durationMs?: number;
};

const defaultImages = [
  "./projects/aflex1.png",
  "./projects/aflex2.png",
  "./projects/upick1.png",
  "./projects/upick2.png",
  "./projects/hospital1.png",
  "./projects/hospital2.png",
  "./projects/ecommerce.jpg",
  "./projects/ecommerce2.jpg",
];

export default function WorkGallery({
  images = defaultImages,
  height = "h-[40vh]",
  durationMs = 12000,
}: WorkGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animNameRef = useRef<string>(
    `marquee-${Math.random().toString(36).slice(2, 9)}`
  );

  const display = [...images, ...images];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const animName = animNameRef.current;
  const styleTag = `
    @keyframes ${animName} {
      from {
        transform: translateX(0%);
      }
      to {
        transform: translateX(-50%);
      }
    }

    @keyframes sheen {
      from {
        transform: translateX(-120%);
      }
      to {
        transform: translateX(120%);
      }
    }

    .tile-sheen {
      position: absolute;
      left: -120%;
      top: 0;
      height: 100%;
      width: 40%;
      background: linear-gradient(
        90deg,
        rgba(255, 255, 255, 0) 0%,
        rgba(255, 255, 255, 0.12) 50%,
        rgba(255, 255, 255, 0) 100%
      );
      transform: skewX(-20deg);
    }

    .tile-sheen.animate {
      animation: sheen 1.6s linear infinite;
    }
  `;

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      /* intentional no-op; keeps layout observations alive for smooth marquee */
    });

    if (trackRef.current) {
      ro.observe(trackRef.current);
    }

    return () => ro.disconnect();
  }, [images]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenIndex(null);
      }

      if (openIndex !== null) {
        if (event.key === "ArrowRight") {
          setOpenIndex((index) =>
            index === null ? null : (index + 1) % images.length
          );
        }

        if (event.key === "ArrowLeft") {
          setOpenIndex((index) =>
            index === null ? null : (index - 1 + images.length) % images.length
          );
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, images.length]);

  return (
    <section
      className={`relative w-full overflow-hidden ${height} select-none`}
      aria-label="Recent work gallery"
    >
      <style>{styleTag}</style>
      <div className="absolute left-0 top-0 h-full w-full">
        <div
          ref={trackRef}
          className="flex h-full items-stretch"
          style={{
            width: "200%",
            display: "flex",
            transform: "translate3d(0,0,0)",
            animationName: animName,
            animationDuration: `${durationMs}ms`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState: "running",
          }}
        >
          {display.map((src, index) => {
            const tileStyle: CSSProperties = {
              minWidth: "50vw",
              ["--tilt" as string]: `${((index % 5) - 2) * 1.2}deg`,
            };

            return (
              <div
                key={`${src}-${index}`}
                className="group relative flex h-full flex-shrink-0 cursor-pointer items-center justify-center overflow-hidden"
                style={tileStyle}
                onClick={() => setOpenIndex(index % images.length)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    setOpenIndex(index % images.length);
                  }
                }}
              >
                <img
                  loading="lazy"
                  src={src}
                  alt={`work-${index}`}
                  className="max-h-full max-w-full transform object-contain transition-transform duration-500 ease-out group-hover:scale-105 group-hover:brightness-110"
                  style={{ display: "block" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div
                  className={`tile-sheen ${index % 2 === 0 ? "animate" : ""}`}
                  style={{ animationDelay: `${(index % 5) * 120}ms` }}
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded transition-shadow duration-300 group-hover:shadow-2xl"
                  style={{
                    transform: "perspective(800px) rotateY(var(--tilt))",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setOpenIndex(null)}
        >
          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-[90vw] items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={images[openIndex]}
              alt={`open-${openIndex}`}
              className="max-h-full max-w-full rounded object-contain shadow-2xl"
              loading="lazy"
            />

            <button
              aria-label="Close"
              className="absolute right-6 top-6 rounded-full bg-black/40 p-2 text-white"
              onClick={() => setOpenIndex(null)}
            >
              ✕
            </button>

            <button
              aria-label="Previous"
              className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white"
              onClick={() =>
                setOpenIndex((index) =>
                  index === null
                    ? null
                    : (index - 1 + images.length) % images.length
                )
              }
            >
              ‹
            </button>

            <button
              aria-label="Next"
              className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white"
              onClick={() =>
                setOpenIndex((index) =>
                  index === null ? null : (index + 1) % images.length
                )
              }
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
