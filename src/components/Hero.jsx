import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StatsCard from "./StatsCard";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    stat: "58%",
    label: "Increase in pick up point use",
    bg: "linear-gradient(135deg, #2a1f0c, #1a150a)",
    color: "#ffb347",
    labelColor: "rgba(255, 180, 71, 0.7)",
    row: "top",
    col: 1,
  },
  {
    stat: "27%",
    label: "Increase in pick up point use",
    bg: "linear-gradient(135deg, #0f1a18, #0a1412)",
    color: "#2a9d8f",
    labelColor: "rgba(42, 157, 143, 0.7)",
    row: "top",
    col: 2,
  },
  {
    stat: "23%",
    label: "Decreased in customer phone calls",
    bg: "linear-gradient(135deg, #1a1f2a, #0f141f)",
    color: "#7dd3fc",
    labelColor: "rgba(125, 211, 252, 0.7)",
    row: "bottom",
    col: 1,
  },
  {
    stat: "40%",
    label: "Decreased in customer phone calls",
    bg: "linear-gradient(135deg, #2a1a0f, #1f130a)",
    color: "#fb923c",
    labelColor: "rgba(251, 146, 60, 0.7)",
    row: "bottom",
    col: 2,
  },
];

function SplitText({ text, className }) {
  return (
    <span className={`headline ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} className="char">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const carRef = useRef(null);
  const roadRef = useRef(null);
  const roadFillRef = useRef(null);
  const roadGlowRef = useRef(null);
  const streakRef = useRef(null);
  const streakThinRef = useRef(null);
  const outlineRef = useRef(null);
  const fillRef = useRef(null);
  const panelTopRef = useRef(null);
  const panelBotRef = useRef(null);
  const hintRef = useRef(null);
  const atmosphereRef = useRef(null);
  const cardRefs = useRef([]);

  const HEADLINE = "W E L C O M E   I T Z F I Z Z";

  useEffect(() => {
    const hero = heroRef.current;
    const car = carRef.current;
    const road = roadRef.current;
    const roadFill = roadFillRef.current;
    const roadGlow = roadGlowRef.current;
    const streak = streakRef.current;
    const streakThin = streakThinRef.current;
    const panelTop = panelTopRef.current;
    const panelBot = panelBotRef.current;
    const hint = hintRef.current;
    const atmosphere = atmosphereRef.current;
    const cards = cardRefs.current.filter(Boolean);

    const outlineChars = outlineRef.current
      ? [...outlineRef.current.querySelectorAll(".char")]
      : [];
    const fillChars = fillRef.current
      ? [...fillRef.current.querySelectorAll(".char")]
      : [];

    if (!hero || !car || !roadFill) return;

    // Cinematic initial states
    gsap.set(car, {
      x: 0,
      y: "-50%",
      scale: 0.95,
      filter:
        "brightness(0.8) contrast(1.2) drop-shadow(0 0 30px rgba(230, 126, 34, 0.3))",
    });

    gsap.set(panelTop, {
      scaleY: 0,
      transformOrigin: "top center",
      filter: "brightness(0.9)",
    });

    gsap.set(panelBot, {
      scaleY: 0,
      transformOrigin: "bottom center",
      filter: "brightness(0.9)",
    });

    gsap.set(road, {
      scale: 0.9,
      transformOrigin: "center center",
      filter: "brightness(0.7)",
    });

    gsap.set(roadFill, { xPercent: -100 });
    gsap.set(roadGlow, { x: -120, opacity: 0, scale: 0.8 });
    gsap.set([streak, streakThin], { width: 0, opacity: 0 });

    gsap.set([...outlineChars, ...fillChars], {
      y: 62,
      opacity: 0,
      rotateX: -24,
      filter: "blur(4px)",
    });

    gsap.set(cards, {
      opacity: 0,
      y: 38,
      scale: 0.82,
      filter: "brightness(0.7) blur(2px)",
    });

    gsap.set(
      [outlineRef.current, fillRef.current, panelTop, panelBot, ...cards],
      { opacity: 0 },
    );

    // Cinematic timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.85}`,
          scrub: 1.2,
          pin: true,
        },
      });

      tl.to(hint, { opacity: 0, duration: 0.1 }, 0);

      // Car animation with cinematic blur and color shift
      tl.to(
        car,
        {
          x: () => window.innerWidth + 480,
          scale: 1.25,
          ease: "power4.in",
          duration: 1.2,
          filter:
            "brightness(1.4) contrast(1.3) blur(3px) drop-shadow(0 0 50px rgba(230, 126, 34, 0.8))",
        },
        0,
      );

      // Additional car blur keyframes
      tl.to(
        car,
        {
          keyframes: [
            { filter: "brightness(1.2) contrast(1.2) blur(2px)" },
            { filter: "brightness(1.5) contrast(1.4) blur(5px)" },
            { filter: "brightness(1.8) contrast(1.5) blur(8px)" },
          ],
          duration: 1.2,
        },
        0,
      );

      // Cinematic speed streaks with glow
      tl.to(
        streak,
        {
          width: () => window.innerWidth * 0.8,
          opacity: 0.9,
          duration: 0.9,
          filter: "blur(3px) brightness(1.5)",
        },
        0,
      );

      tl.to(
        streakThin,
        {
          width: () => window.innerWidth * 0.6,
          opacity: 0.7,
          duration: 0.8,
        },
        0.1,
      );

      tl.to(
        [streak, streakThin],
        {
          opacity: 0,
          duration: 0.3,
          filter: "blur(5px)",
        },
        0.9,
      );

      // Road reveal with cinematic lighting
      tl.to(
        road,
        {
          scale: 1.05,
          filter: "brightness(1.1)",
          duration: 1.1,
        },
        0,
      );

      tl.to(
        roadFill,
        {
          xPercent: 0,
          duration: 1.1,
          ease: "power2.out",
        },
        0,
      );

      tl.to(
        roadGlow,
        {
          x: () => window.innerWidth * 0.12,
          opacity: 0.8,
          scale: 1.2,
          duration: 0.8,
          filter: "blur(15px) brightness(1.3)",
        },
        0,
      );

      // Panel reveals with cinematic timing
      tl.to(
        panelTop,
        {
          scaleY: 1.02,
          y: -8,
          opacity: 1,
          filter: "brightness(1.1)",
          duration: 0.6,
        },
        0.15,
      );

      tl.to(
        panelBot,
        {
          scaleY: 1.02,
          y: 8,
          opacity: 1,
          filter: "brightness(1.1)",
          duration: 0.6,
        },
        0.15,
      );

      // Headline reveal with cinematic stagger
      tl.to([outlineRef.current, fillRef.current], { opacity: 1 }, 0.3);

      tl.to(
        outlineChars,
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          filter: "blur(0px)",
          stagger: 0.04,
          ease: "back.out(1.2)",
        },
        0.35,
      );

      tl.to(
        fillChars,
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          filter: "blur(0px)",
          stagger: 0.04,
          ease: "back.out(1.4)",
        },
        0.4,
      );

      // Cards reveal with cinematic blur to sharp
      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "brightness(1) blur(0px)",
          stagger: 0.08,
          duration: 0.5,
          ease: "power3.out",
        },
        0.6,
      );

      // Atmosphere enhancement throughout
      tl.to(
        atmosphere,
        {
          opacity: 0.8,
          duration: 1.5,
        },
        0,
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  const topStats = STATS.filter((s) => s.row === "top");
  const bottomStats = STATS.filter((s) => s.row === "bottom");

  return (
    <section ref={heroRef} className="hero">
      {/* Cinematic atmosphere layers */}
      <div ref={atmosphereRef} className="atmosphere">
        <div className="light-ray" />
        <div className="fog" />
      </div>

      <div ref={panelTopRef} className="panel panel-top" />
      <div ref={panelBotRef} className="panel panel-bottom" />

      <div ref={roadRef} className="road">
        <div ref={roadFillRef} className="road-fill" />
        <div ref={roadGlowRef} className="road-glow" />
        <div ref={streakRef} className="speed-streak" />
        <div ref={streakThinRef} className="speed-streak-thin" />

        <img
          ref={carRef}
          className="car"
          src="/car.png"
          alt=""
          draggable={false}
        />
      </div>

      <div className="headline-wrapper">
        <div ref={outlineRef}>
          <SplitText text={HEADLINE} className="outline" />
        </div>
        <div ref={fillRef}>
          <SplitText text={HEADLINE} className="fill" />
        </div>
      </div>

      <div className="stats-grid stats-top">
        {topStats.map((s, i) => (
          <StatsCard
            key={i}
            {...s}
            ref={(el) => (cardRefs.current[i] = el)}
            style={{ gridColumn: `${s.col}` }}
          />
        ))}
      </div>

      <div className="stats-grid stats-bottom">
        {bottomStats.map((s, i) => (
          <StatsCard
            key={i}
            {...s}
            ref={(el) => (cardRefs.current[topStats.length + i] = el)}
            style={{ gridColumn: `${s.col}` }}
          />
        ))}
      </div>

      <div ref={hintRef} className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-hint-bar" />
      </div>
    </section>
  );
}
