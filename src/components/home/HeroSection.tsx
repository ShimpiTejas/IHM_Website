import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRef = useRef(null);
  const scrollCueRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });

      wordsRef.current.forEach((el, i) => {
        if (el) {
          tl.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)", opacity: 0 },
            {
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              delay: i * 0.05,
            },
            i * 0.05
          );
        }
      });

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      );

      tl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      );

      gsap.to(glowRef.current, {
        x: 40,
        y: -40,
        scale: 1.1,
        duration: 6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(scrollCueRef.current, {
        y: 12,
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, containerRef);

    // --- MOUSE GLOW LOGIC (fixed) ---
    const moveGlow = (e: MouseEvent) => {
      if (cursorGlowRef.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Get coordinates relative to the container
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const glowWidth = cursorGlowRef.current.offsetWidth;
        const glowHeight = cursorGlowRef.current.offsetHeight;

        // Animate left/top directly for pixel-perfect positioning
        gsap.to(cursorGlowRef.current, {
          left: x - glowWidth / 2,
          top: y - glowHeight / 2,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", moveGlow);

    return () => {
      ctx.revert();
      container?.removeEventListener("mousemove", moveGlow);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center bg-dark text-white overflow-hidden"
      style={{ position: "relative" }} // ensure positioning context for absolute children
    >
      {/* Particle Grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1.4' fill='%23facc15' /%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          opacity: 0.06,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/30 via-dark/80 to-dark z-0" />

      {/* Glow Pulse */}
      <div
        ref={glowRef}
        className="absolute w-[500px] h-[500px] bg-gold/30 blur-[120px] rounded-full z-0"
        style={{
          top: "-150px",
          left: "-150px",
        }}
      />

      {/* Cursor Glow */}
      <div
        ref={cursorGlowRef}
        className="absolute w-[150px] h-[150px] bg-gold/80 blur-[80px] rounded-full pointer-events-none z-0"
        style={{
          mixBlendMode: "screen",
          left: 0,
          top: 0,
        }}
      />

      {/* Hero Content */}
      <div className="text-center px-4 z-10 max-w-4xl mx-auto">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold leading-tight mb-6 relative inline-block"
        >
          {["Discover", "Infinite", "Possibilities"].map((word, i) => (
            <span
              key={i}
              ref={(el) => (wordsRef.current[i] = el)}
              className={`inline-block mx-1 ${i === 1 ? "text-gold" : ""}`}
              style={{ display: "inline-block" }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p ref={subtitleRef} className="text-lg md:text-xl text-gray-300 mb-8">
          We build immersive digital experiences that move your brand forward.
          Scroll to explore more.
        </p>

        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href="#portfolio" className="btn-primary">
            View Our Work
          </a>
          <a href="#services" className="btn-outline group">
            Our Services →
          </a>
        </div>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gold"
      >
        <ArrowDown size={28} />
      </div>
    </section>
  );
};

export default HeroSection;
