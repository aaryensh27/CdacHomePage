import React, { useEffect, useState, useRef } from "react";

/**
 * HeroBox with automatic sliding images.
 *
 * Place images in: public/images/slide1.jpg, slide2.jpg, slide3.jpg ...
 * or update the `slides` array below to match your filenames.
 */
export default function HeroBox() {
  // slides - update filenames if you want
  const slides = [
    "/images/slide1.jpeg",
    "/images/slide2.jpg",
    "/images/images.jpeg",
  ];

  const AUTO_MS = 1000; // 1 seconds
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  // advance to next slide (wrap-around)
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () =>
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goTo = (i) => setIndex(i);

  // auto-advance effect
  useEffect(() => {
    // clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!isPaused && slides.length > 1) {
      intervalRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % slides.length);
      }, AUTO_MS);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPaused, slides.length]);

  // handle keyboard left/right for accessibility
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []); // empty deps - attach once

  // check if an image exists by trying to load it (non-blocking)
  const imageExists = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });

  // optional: verify first slide exists; if none exist we'll show placeholder
  const [hasAnyImage, setHasAnyImage] = useState(true);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const checks = await Promise.all(slides.map((s) => imageExists(s)));
      if (mounted) setHasAnyImage(checks.some(Boolean));
    })();
    return () => {
      mounted = false;
    };
  }, [slides]);

  return (
    <section
      className="hero-box"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-title">
        Welcome note with scrolling pictures (Buildings, Group photos, Alumni meets & etc)
      </div>

      <div className="hero-stage" aria-roledescription="carousel">
        {hasAnyImage ? (
          <>
            <div className="slides-wrapper">
              {slides.map((src, i) => (
                <div
                  key={src + i}
                  className={`slide ${i === index ? "active" : ""}`}
                  aria-hidden={i !== index}
                >
                  <img
                    src={src}
                    alt={`Slide ${i + 1}`}
                    onError={(e) => {
                      // hide broken images gracefully
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>

            {/* controls */}
            <button
              className="slider-arrow prev"
              aria-label="Previous slide"
              onClick={() => {
                prev();
                setIsPaused(true);
              }}
            >
              ‹
            </button>

            <button
              className="slider-arrow next"
              aria-label="Next slide"
              onClick={() => {
                next();
                setIsPaused(true);
              }}
            >
              ›
            </button>

            {/* dots */}
            <div className="dots" role="tablist" aria-label="Slide indicators">
              {slides.map((_, i) => (
                <button
                  key={"dot" + i}
                  className={`dot ${i === index ? "active" : ""}`}
                  onClick={() => {
                    goTo(i);
                    setIsPaused(true);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                  role="tab"
                  aria-selected={i === index}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="hero-placeholder">
            [ No slider images found — put images in public/images/slide1.jpg ... ]
          </div>
        )}
      </div>
    </section>
  );
}
