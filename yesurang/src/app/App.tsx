import { useState, useRef, useCallback, useEffect, CSSProperties } from "react";
import {
  Menu,
  ChevronLeft,
  ChevronRight,
  Play,
  Plus,
  ArrowUp,
  HeartHandshake,
  BookOpen,
  MapPin,
  Mail,
  Feather,
} from "lucide-react";

/* ── icons ── */
import icon1Url from "../imports/icon_1.svg";
import icon2Url from "../imports/icon_2-1.svg";
import icon3Url from "../imports/icon_3.svg";
import icon4Url from "../imports/icon_4.svg";
import icon5Url from "../imports/icon_5.svg";

/* ── images ── */
import bibleTableImg from "figma:asset/3bcf4a85f9d104fbb51f4d42588286c0e8f745f7.png";
import heroImg from "figma:asset/7cd30ac2fd3e084c014a2bd5eaa96c5b6e081cb7.png";
import newsImg1 from "figma:asset/13523bd19b39161839de5fdd321180ae2cbe2c9a.png";
import newsImg2 from "figma:asset/d4675ba7605fff95b812923bc06d60218789d5ba.png";
import newsImg3 from "figma:asset/8c73e0e95817178a1ff1ebbe03c44b55dad1b5da.png";
import nextGenBg from "figma:asset/231622bf4c0a00ef0a36255a97dc29ca1d9b659a.png";
const HERO_FOREST =
  "https://images.unsplash.com/photo-1741515604251-da2a3efca453?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBzb2Z0JTIwcGFzdGVsJTIwYWJzdHJhY3QlMjBjaHVyY2h8ZW58MXx8fHwxNzczMTQ1OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const BIBLE_IMG =
  "https://images.unsplash.com/photo-1703292227601-d57b5b845c14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMGJvb2slMjBkZXNrJTIwd2FybSUyMGxpZ2h0JTIwd2lkZXxlbnwxfHx8fDE3NzMxMzk2ODh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CROSS_IMG =
  "https://images.unsplash.com/photo-1762978316037-19be31d1adcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjcm9zcyUyMGNodXJjaCUyMGZhaXRofGVufDF8fHx8MTc3MzA0NjE2M3ww&ixlib=rb-4.1.0&q=80&w=800";
const READING_IMG =
  "https://images.unsplash.com/photo-1581832098627-e668242add62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHJlYWRpbmclMjBoYW5kcyUyMHBhZ2VzfGVufDF8fHx8MTc3MzA0NjE2M3ww&ixlib=rb-4.1.0&q=80&w=800";
const PRAISE_IMG =
  "https://images.unsplash.com/photo-1580611887044-f59c827ccafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzdGFuZGluZyUyMGZpZWxkJTIwc3Vuc2V0JTIwd29yc2hpcCUyMHByYWlzZXxlbnwxfHx8fDE3NzMwNDYxNjR8MA&ixlib=rb-4.1.0&q=80&w=800";
const GREEN_LEAVES =
  "https://images.unsplash.com/photo-1541259418332-97b56947904f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGJva2VoJTIwb2xpdmV8ZW58MXx8fHwxNzczMDQ2MTY0fDA&ixlib=rb-4.1.0&q=80&w=1280";
const G_FLOWERS =
  "https://images.unsplash.com/photo-1640379488748-0ff5f81e6d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwc2t5JTIwY2xvdWRzJTIwc2VyZW5lfGVufDF8fHx8MTc3MzcyNTc1MXww&ixlib=rb-4.1.0&q=80&w=700";
const G_COFFEE =
  "https://images.unsplash.com/photo-1639705124640-8336eedfbd49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXAlMjBkZXNrJTIwYm9vayUyMHdvb2RlbiUyMHRhYmxlfGVufDF8fHx8MTc3MzcyNTc1Mnww&ixlib=rb-4.1.0&q=80&w=700";
const G_HANDS =
  "https://images.unsplash.com/photo-1559657608-cf55e9a8b4c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwYmlibGUlMjBwYWdlcyUyMGxpZ2h0fGVufDF8fHx8MTc3MzcyNTc1Mnww&ixlib=rb-4.1.0&q=80&w=700";
const G_BIBLE =
  "https://images.unsplash.com/photo-1705255620917-fcc1300ca0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwd2luZG93JTIwbW9ybmluZyUyMGxpZ2h0JTIwbm8lMjBwZW9wbGV8ZW58MXx8fHwxNzczNzI1NzUzfDA&ixlib=rb-4.1.0&q=80&w=700";
const G_CHERRY =
  "https://images.unsplash.com/photo-1771184319790-0e8f92c92144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5yaXNlJTIwZ29sZGVuJTIwc2t5JTIwaG9yaXpvbiUyMG5hdHVyZXxlbnwxfHx8fDE3NzM3MjU3NTN8MA&ixlib=rb-4.1.0&q=80&w=700";

const GALLERY_IMGS = [G_FLOWERS, G_COFFEE, G_HANDS, G_BIBLE, G_CHERRY];

const FONT = "'Noto Sans KR','Apple SD Gothic Neo',sans-serif";

/* ── Typography rem tokens (base 18px desktop) ── */
const T = {
  heroDisplay: "4.17rem",
  display1: "14.58rem",
  display2: "8.33rem",
  display3: "5.56rem",
  h1: "2.22rem",
  h2: "1.67rem",
  h3: "1.39rem",
  p1: "1.67rem",
  p2: "1.25rem",
  p3: "1rem",
};

/* ── Spacing rem tokens ── */
const S = {
  pt1: "1rem", pt2: "2rem", pt3: "3rem", pt4: "4rem",
  pt5: "5rem", pt6: "6rem", pt8: "8rem",
  pb1: "1rem", pb2: "2rem", pb3: "3rem", pb4: "4rem",
  pb5: "5rem", pb6: "6rem", pb8: "8rem",
};

/* ── Breakpoints ── */
const BP = {
  xs: 576,
  sm: 768,
  md: 1024,
};

/* ── style helpers ── */
const arrowBtn = (side: "left" | "right"): CSSProperties => ({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  [side]: 18,
  background: "rgba(255,255,255,0.12)",
  border: "none",
  width: 52,
  height: 52,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  zIndex: 10,
});

const sermonBtn = (live?: boolean): CSSProperties => ({
  padding: "0.55rem 1rem",
  background: live ? "#0a1628" : "transparent",
  border: live ? "none" : "1px solid #1352b7",
  color: "#fff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "0.44rem",
  fontSize: T.p3,
});

const galBtn = (): CSSProperties => ({
  width: 34,
  height: 34,
  border: "1px solid #1352b7",
  background: "transparent",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  color: "#1352b7",
});

/* ── quick-link icons ── */
const iconMap = [HeartHandshake, BookOpen, MapPin, Mail, Feather];
const iconLabels = ["인사말", "교회비전", "오시는 길", "교회일정", "기도요청", "기도제안"];

/* ── nav links ── */
const NAV = ["교회소개", "예배", "다음 세대", "선교와 전도", "나눔과 교제", "열린문 미디어"];

/* ── news cards ── */
const NEWS = [
  { label: "1:1 Discipline", title: "일대일제자양육", img: newsImg1, desc: "예수그리스도 중심의 그리스도인으로 세우도록 돕습니다." },
  { label: "Education Seminar", title: "교육세미나", img: newsImg2, desc: "각 세대의 영적 성장을 돕습니다." },
  { label: "Cell Reader Seminar", title: "셀리더세미나", img: newsImg3, desc: "서로를 섬기고 돕는 공동체로 자라도록 돕습니다." },
];

/* ── next-gen ── */
const NEXT_GEN = ["유치부", "초등부", "중.고등부", "청년대학부"];

/* ─────────────────── Component ─────────────────── */
export default function App() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredGen, setHoveredGen] = useState<number | null>(null);
  const [hoverTop, setHoverTop] = useState(false);
  const [hoveredSermon, setHoveredSermon] = useState<number | null>(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  /* scroll animation visibility */
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  /* track window resize for responsive design */
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Intersection Observer for scroll animations */
  useEffect(() => {
    /* ── 1. immediately mark elements already above the fold ── */
    const initialIds: string[] = [];
    document.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
      if (!el.id) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        initialIds.push(el.id);
      }
    });
    if (initialIds.length) setVisibleSections(new Set(initialIds));

    /* ── 2. observe the rest with IntersectionObserver (off main thread) ── */
    const observer = new IntersectionObserver(
      (entries) => {
        const newIds = entries
          .filter((e) => e.isIntersecting && e.target.id)
          .map((e) => e.target.id);
        if (!newIds.length) return;
        setVisibleSections((prev) => {
          if (newIds.every((id) => prev.has(id))) return prev; // nothing new → skip re-render
          const next = new Set(prev);
          newIds.forEach((id) => next.add(id));
          return next;
        });
      },
      { threshold: 0.08, rootMargin: "0px" }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isMobile = windowWidth < BP.xs;
  const isTablet = windowWidth >= BP.xs && windowWidth < BP.md;
  const isDesktop = windowWidth >= BP.md;

  /* gallery infinite carousel */
  const GW = 380;
  const GAP = 14;
  const GSTEP = GW + GAP;
  const total = GALLERY_IMGS.length;
  const half = Math.floor(total / 2);

  const [gIdx, setGIdx] = useState(0);

  /*
   * itemXRef: each item's ABSOLUTE pixel x position.
   * Initial layout — items fill slots -half … +half centred on slot 0:
   *   i=0 → x=0,   i=1 → x=394,  i=2 → x=788
   *   i=3 → x=-788, i=4 → x=-394
   */
  const itemXRef = useRef<number[]>(
    GALLERY_IMGS.map((_, i) => (i <= half ? i : i - total) * GSTEP)
  );
  const itemRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const carouselRef = useRef<HTMLDivElement>(null);

  /* drag state refs (no re-render during drag) */
  const isDragging    = useRef(false);
  const dragStartX    = useRef(0);
  const dragDelta     = useRef(0);
  const dragStartTime = useRef(0);
  const dragLastX     = useRef(0);
  const dragVelocity  = useRef(0);
  const rafId         = useRef(0);

  /*
   * navigateDelta(steps, animate)
   *
   * Moves every item by steps*GSTEP in the logical "next" direction.
   * Items that are ALREADY fully off-screen on the trailing side are
   * silently recycled to the leading off-screen side — they never
   * visibly jump because the teleport happens out of sight.
   *
   * steps > 0 → forward / right
   * steps < 0 → backward / left
   * steps = 0 → rubber-band back to current positions
   */
  function navigateDelta(steps: number, animate: boolean) {
    if (steps === 0) {
      GALLERY_IMGS.forEach((_, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        el.style.transition = "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
        el.style.transform   = `translateX(${itemXRef.current[i]}px)`;
      });
      return;
    }

    const containerW = carouselRef.current?.offsetWidth ?? 700;
    const totalW     = total * GSTEP;
    const goingRight = steps > 0;
    const dx         = steps * GSTEP;

    GALLERY_IMGS.forEach((_, i) => {
      const el = itemRefs.current[i];
      if (!el) return;

      let x          = itemXRef.current[i];
      let teleported = false;

      /*
       * Recycle rule:
       *   going right → any item whose right edge is behind the left border
       *                 (x ≤ -GW) gets moved one full ring-width to the right.
       *   going left  → any item whose left edge is past the right border
       *                 (x ≥ containerW) gets moved one full ring-width to the left.
       * Both the before and after positions are off-screen, so the user
       * never sees the instant repositioning.
       */
      if (goingRight && x <= -GW) {
        x += totalW;
        teleported = true;
      } else if (!goingRight && x >= containerW) {
        x -= totalW;
        teleported = true;
      }

      const newX = x - dx;
      itemXRef.current[i] = newX;   // commit the new logical position

      if (teleported) {
        /* 1. snap to recycled position (invisible — off-screen) */
        el.style.transition = "none";
        el.style.transform   = `translateX(${x}px)`;
        /* 2. on the very next paint, slide to destination */
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (!itemRefs.current[i]) return;
            itemRefs.current[i]!.style.transition = animate
              ? "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
              : "none";
            itemRefs.current[i]!.style.transform = `translateX(${newX}px)`;
          })
        );
      } else {
        el.style.transition = animate
          ? "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
          : "none";
        el.style.transform = `translateX(${newX}px)`;
      }
    });
  }

  /* set initial positions after first paint (no animation) */
  useEffect(() => {
    GALLERY_IMGS.forEach((_, i) => {
      const el = itemRefs.current[i];
      if (!el) return;
      el.style.transition = "none";
      el.style.transform   = `translateX(${itemXRef.current[i]}px)`;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* momentum helper – compute how many slides to advance */
  const resolveSnap = useCallback(() => {
    const delta = dragDelta.current;
    const v     = dragVelocity.current;
    const absV  = Math.abs(v);

    if (absV > 0.4) {
      const extra = Math.min(Math.floor(absV / 0.6), 2);
      const count = 1 + extra;
      return v < 0 ? count : -count;
    }
    if (Math.abs(delta) > GSTEP * 0.25) {
      const count = Math.round(Math.abs(delta) / GSTEP) || 1;
      return delta < 0 ? count : -count;
    }
    return 0;
  }, [GSTEP]);

  /* track velocity via RAF for smooth sampling */
  const trackVelocity = useCallback((clientX: number) => {
    const now = performance.now();
    const dt  = now - dragStartTime.current;
    if (dt > 0) {
      const instantV = (clientX - dragLastX.current) / Math.max(dt, 8);
      dragVelocity.current = dragVelocity.current * 0.6 + instantV * 0.4;
    }
    dragLastX.current    = clientX;
    dragStartTime.current = now;
  }, []);

  const galPrev = () => { setGIdx((p) => p - 1); navigateDelta(-1, true); };
  const galNext = () => { setGIdx((p) => p + 1); navigateDelta( 1, true); };

  const activeDot = ((gIdx % total) + total) % total;

  return (
    <div style={{ fontFamily: FONT, overflowX: "hidden", fontSize: 18 }}>
      {/* ═══ 1. HEADER ═══ */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: isMobile ? "4.5rem" : "6.22rem",
          background: "transparent",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "none",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            width: "100%",
            padding: isMobile ? "1rem" : "1.5rem 1.33rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "none",
            boxShadow: "inset 0 -1px 0 rgba(255,255,255,0.3)",
            height: "100%",
            boxSizing: "border-box",
          }}
        >
          {/* left */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <span
              style={{
                border: "1px solid white",
                fontSize: isMobile ? "0.875rem" : T.p3,
                fontWeight: 700,
                padding: "0.11rem 0.28rem",
                color: "#fff",
              }}
            >
              SP
            </span>
            <span style={{ fontSize: isMobile ? T.p2 : T.h3, fontWeight: 700, color: "#fff" }}>
              디모데교회
            </span>
          </div>

          {/* center nav */}
          {!isMobile && (
            <nav style={{ display: "flex", gap: isTablet ? "1rem" : "1.44rem", alignItems: "center" }}>
              {["교회소개", "예배", "다음 세대", "선교와 전도", "나눔과 교제", "열린문 미디어"].map((n) => (
                <a
                  key={n}
                  href="#"
                  style={{
                    fontSize: isTablet ? "0.875rem" : "20px",
                    color: "rgba(255,255,255,0.88)",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {n}
                </a>
              ))}
            </nav>
          )}

          {/* right */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.88rem" }}>
            {!isMobile && (
              <>
                <span style={{ fontSize: T.p3, color: "#fff", cursor: "pointer" }}>
                  로그인
                </span>
                <span style={{ fontSize: T.p3, color: "#fff", cursor: "pointer" }}>
                  회원가입
                </span>
              </>
            )}
            <Menu size={20} color="#fff" style={{ cursor: "pointer" }} />
          </div>
        </div>
      </header>

      {/* ═══ 2. HERO ═══ */}
      <section
        style={{
          position: "relative",
          minHeight: isMobile ? "70vh" : isTablet ? "80vh" : 1000,
          zIndex: 1,
          overflow: "hidden",
          paddingBottom: isMobile ? "8rem" : isTablet ? "10rem" : "15rem",
        }}
      >
        <img
          src={heroImg}
          alt="hero"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* arrows */}
        {!isMobile && (
          <>
            <button
              style={arrowBtn("left")}
              onClick={() => setHeroSlide((p) => (p - 1 + 4) % 4)}
            >
              <ChevronLeft size={46} strokeWidth={1.5} color="rgba(255,255,255,0.7)" />
            </button>
            <button
              style={arrowBtn("right")}
              onClick={() => setHeroSlide((p) => (p + 1) % 4)}
            >
              <ChevronRight size={46} strokeWidth={1.5} color="rgba(255,255,255,0.7)" />
            </button>
          </>
        )}

        {/* center content */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: isMobile ? "45vh" : isTablet ? "50vh" : "58vh",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          
          

          {/* 6 icon boxes */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: isMobile ? "0.75rem" : T.p2,
              flexWrap: "wrap",
              marginBottom: isMobile ? "2rem" : S.pb2,
              maxWidth: 1200,
              width: "100%",
              padding: `0 ${S.pt1}`,
              boxSizing: "border-box",
              pointerEvents: "auto",
            }}
          >
            {/* 인사말 */}
            <IconBox label="인사말" isMobile={isMobile} isTablet={isTablet}>
              <img src={icon1Url} alt="인사말" width={isMobile ? 32 : isTablet ? 36 : 44} height={isMobile ? 32 : isTablet ? 36 : 44} style={{ display: "block" }} />
            </IconBox>

            {/* 교회연혁 */}
            <IconBox label="교회연혁" isMobile={isMobile} isTablet={isTablet}>
              <img src={icon2Url} alt="교회연혁" width={isMobile ? 32 : isTablet ? 36 : 44} height={isMobile ? 32 : isTablet ? 36 : 44} style={{ display: "block" }} />
            </IconBox>

            {/* 예배안내 */}
            <IconBox label="예배안내" isMobile={isMobile} isTablet={isTablet}>
              <img src={icon3Url} alt="예배안내" width={isMobile ? 32 : isTablet ? 36 : 44} height={isMobile ? 32 : isTablet ? 36 : 44} style={{ display: "block" }} />
            </IconBox>

            {/* 오시는길 */}
            <IconBox label="오시는길" isMobile={isMobile} isTablet={isTablet}>
              <img src={icon4Url} alt="오시는길" width={isMobile ? 32 : isTablet ? 36 : 44} height={isMobile ? 32 : isTablet ? 36 : 44} style={{ display: "block" }} />
            </IconBox>

            {/* 섬기는사람들 */}
            <IconBox label="섬기는사람들" isMobile={isMobile} isTablet={isTablet}>
              <img src={icon5Url} alt="섬기는사람들" width={isMobile ? 32 : isTablet ? 36 : 44} height={isMobile ? 32 : isTablet ? 36 : 44} style={{ display: "block" }} />
            </IconBox>
          </div>

          {/* slide dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: isMobile ? "1rem" : S.pt2, pointerEvents: "auto" }}>
            {[0, 1, 2, 3].map((d) => (
              <div
                key={d}
                onClick={() => setHeroSlide(d)}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background:
                    d === heroSlide ? "#fff" : "rgba(255,255,255,0.32)",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. 설교 + 교제와 나눔 ═══ */}
      <section
        style={{
          background: "#0d1b3e",
          position: "relative",
          zIndex: 5,
          paddingTop: isMobile || isTablet ? S.pt3 : 0,
        }}
      >
        {/* background image + navy overlay */}
        <img
          src="https://images.unsplash.com/photo-1708718267783-a8a569a99b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW1wbGUlMjBtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwYnVpbGRpbmclMjBleHRlcmlvcnxlbnwxfHx8fDE3NzM3MjQ4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="architecture background"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            clipPath: isMobile || isTablet ? "none" : "inset(0)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255, 255, 255, 0.88)",
            zIndex: 1,
          }}
        />
        {/* 3-1 sermon */}
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: `0 ${S.pt1}`,
            display: "flex",
            flexDirection: isMobile || isTablet ? "column" : "row",
            gap: 0,
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* left: bible image */}
          <div
            id="sermon-image"
            data-animate
            style={{
              width: isMobile || isTablet ? "100%" : "48%",
              flexShrink: 0,
              marginTop: isMobile || isTablet ? 0 : -60,
              position: "relative",
              zIndex: 20,
              overflow: "visible",
              opacity: visibleSections.has("sermon-image") ? 1 : 0,
              transform: visibleSections.has("sermon-image") ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
          >
            <img
              src={bibleTableImg}
              alt="bible"
              style={{ width: "100%", height: isMobile ? 220 : isTablet ? 280 : 340, objectFit: "cover", objectPosition: "center top", display: "block" }}
            />
            {/* play btn */}
            <button
              style={{
                position: "absolute",
                bottom: "5%",
                right: "8%",
                width: isMobile ? 50 : 65,
                height: isMobile ? 50 : 65,
                borderRadius: "50%",
                background: "#1a5dc8",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Play size={isMobile ? 18 : 22} fill="#fff" color="#fff" style={{ marginLeft: 3 }} />
            </button>
          </div>

          {/* right: sermon info */}
          <div
            id="sermon-info"
            data-animate
            style={{
              flex: 1,
              padding: isMobile ? `${S.pt2} 0` : isTablet ? `${S.pt2} ${S.pt2}` : `${S.pt3} ${S.pt3}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: visibleSections.has("sermon-info") ? 1 : 0,
              transform: visibleSections.has("sermon-info") ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s",
            }}
          >
            <div style={{ fontSize: isMobile ? 28 : isTablet ? 32 : 40, fontWeight: 700, color: "#0f1738" }}>예수랑 설교</div>
            <div
              style={{
                fontSize: isMobile ? T.p2 : T.h2,
                fontStyle: "italic",
                color: "#1352b7",
                marginBottom: isMobile ? "1rem" : S.pb2,
              }}
            >Sermon</div>
            <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
              {/* LIVE button */}
              <div
                onMouseEnter={() => setHoveredSermon(0)}
                onMouseLeave={() => setHoveredSermon(null)}
                style={{
                  width: isMobile ? 80 : 108,
                  height: isMobile ? 80 : 108,
                  border: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  cursor: "pointer",
                  background: "#1a5dc8",
                  transition: "transform 0.3s",
                  transform: hoveredSermon === 0 ? "translateY(-6px)" : "translateY(0)",
                }}
              >
                <Play size={isMobile ? 14 : 18} color="#fff" fill="#fff" style={{ marginLeft: 2 }} />
                <span style={{ fontSize: isMobile ? "0.875rem" : T.p3, color: "#fff", fontWeight: 600 }}>LIVE</span>
              </div>
              {/* worship buttons */}
              {[
                { top: "주일", bottom: "오예배" },
                { top: "킹덤", bottom: "스토리" },
                { top: "특별", bottom: "절기예배" },
              ].map((t, i) => (
                <div
                  key={t.top}
                  onMouseEnter={() => setHoveredSermon(i + 1)}
                  onMouseLeave={() => setHoveredSermon(null)}
                  style={{
                    width: isMobile ? 80 : 108,
                    height: isMobile ? 80 : 108,
                    border: "1px solid #0f1738",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                    cursor: "pointer",
                    background: "transparent",
                    transition: "transform 0.3s",
                    transform: hoveredSermon === i + 1 ? "translateY(-6px)" : "translateY(0)",
                  }}
                >
                  <span style={{ fontSize: isMobile ? "0.875rem" : T.p3, color: "#0f1738" }}>{t.top}</span>
                  <span style={{ fontSize: isMobile ? "0.875rem" : T.p3, color: "#0f1738" }}>{t.bottom}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3-2 교제와 나눔 */}
        <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: isMobile ? S.pt2 : S.pt4, paddingBottom: isMobile ? S.pb2 : S.pb4, paddingLeft: S.pt1, paddingRight: S.pt1, position: "relative", zIndex: 2 }}>
          <div
            id="community-title"
            data-animate
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.77rem",
              marginBottom: isMobile ? "1rem" : S.pb2,
              flexWrap: "wrap",
              opacity: visibleSections.has("community-title") ? 1 : 0,
              transform: visibleSections.has("community-title") ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
          >
            <span style={{ fontSize: isMobile ? 28 : isTablet ? 32 : 40, fontWeight: 700, color: "#0f1738" }}>양육과 훈련</span>
            <span
              style={{
                fontSize: isMobile ? T.p2 : T.h2,
                fontStyle: "italic",
                color: "#1352b7",
                fontWeight: 400,
              }}
            >Nurture&Training</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2,1fr)" : "repeat(3,1fr)",
              gap: isMobile ? "1.5rem" : S.pt2,
            }}
          >
            {NEWS.map((c, i) => (
              <div
                key={c.title}
                id={`community-card-${i}`}
                data-animate
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  cursor: "pointer",
                  transition: "transform 0.3s, opacity 0.8s ease-out, transform 0.8s ease-out",
                  transform: hoveredCard === i ? "translateY(-4px)" : visibleSections.has(`community-card-${i}`) ? "translateY(0)" : "translateY(40px)",
                  position: "relative",
                  opacity: visibleSections.has(`community-card-${i}`) ? 1 : 0,
                  transitionDelay: `${i * 0.15}s`,
                }}
              >
                {/* image */}
                <div style={{ overflow: "hidden", marginBottom: "0.44rem" }}>
                  <img
                    src={c.img}
                    alt={c.title}
                    style={{
                      width: "100%",
                      height: 240,
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.3s",
                      transform: hoveredCard === i ? "scale(1.03)" : "scale(1)",
                      clipPath: "polygon(0 0, 100% 0, 100% 100%, 70% 100%, 70% 78%, 0 78%)",
                    }}
                  />
                </div>
                {/* label row - positioned to align with clip path */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.44rem",
                    marginTop: "-3rem",
                  }}
                >
                  <span
                    style={{
                      color: "#1352b7",
                      fontSize: T.p3,
                      letterSpacing: "0.06em",
                      fontWeight: 600,
                    }}
                  >{c.label}</span>
                  <span style={{ flex: 1 }} />
                  <Plus size={16} color="#1352b7" style={{ marginRight: "32%" }} />
                </div>
                {/* title */}
                <div style={{ fontSize: T.h3, fontWeight: 700, color: "#0f1738", marginBottom: "0.33rem" }}>
                  {c.title}
                </div>
                {/* desc */}
                <div style={{ fontSize: T.p3, color: "#1352b7" }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. 다음세대 ═══ */}
      <section
        id="nextgen-section"
        data-animate
        style={{
          position: "relative",
          overflow: "hidden",
          opacity: visibleSections.has("nextgen-section") ? 1 : 0,
          transform: visibleSections.has("nextgen-section") ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
        }}
      >
        <img
          src={nextGenBg}
          alt="next generation background"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(15,35,90,0.25), rgba(10,25,70,0.2), rgba(5,15,60,0.25))",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingTop: isMobile ? S.pt3 : S.pt5,
            paddingBottom: isMobile ? S.pb3 : S.pb5,
            paddingLeft: S.pt1,
            paddingRight: S.pt1,
            textAlign: "center",
          }}
        >
          {/* circle decoration */}
          
          <div
            style={{
              fontSize: isMobile ? "0.875rem" : T.p3,
              letterSpacing: isMobile ? "0.18em" : "0.24em",
              color: "rgba(255,255,255,0.82)",
              marginBottom: "0.55rem",
            }}
          >
            Next Generation
          </div>
          <div
            style={{
              fontSize: isMobile ? 28 : isTablet ? 32 : 40,
              fontWeight: 700,
              color: "#fff",
              marginBottom: isMobile ? "0.5rem" : S.pb1,
            }}
          >예수랑교회 다음세대</div>
          <p
            style={{
              fontSize: isMobile ? T.p3 : T.p2,
              color: "rgba(255,255,255,0.88)",
              maxWidth: "100%",
              margin: `0 auto ${isMobile ? "1.5rem" : S.pb3}`,
              lineHeight: 1.8,
            }}
          >예수님의 사랑으로 변화되어 사랑으로 세상을 이기고<br />하나님 나라를 꿈꾸도록 돕는 부서들입니다.</p>

          {/* 5 circle buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: isMobile ? "1rem" : S.pt2,
              flexWrap: "wrap",
            }}
          >
            {["주일학교", "청소년부", "청년부"].map((g, i) => (
              <div
                key={g}
                onMouseEnter={() => setHoveredGen(i)}
                onMouseLeave={() => setHoveredGen(null)}
                style={{
                  width: isMobile ? 100 : isTablet ? 110 : 130,
                  height: isMobile ? 100 : isTablet ? 110 : 130,
                  borderRadius: "50%",
                  border: hoveredGen === i
                    ? "none"
                    : "2px solid rgba(255,255,255,0.9)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: isMobile ? T.p2 : T.h3,
                  fontWeight: 600,
                  cursor: "pointer",
                  background:
                    hoveredGen === i
                      ? "rgba(30, 75, 160, 0.65)"
                      : "transparent",
                  transition: "background 0.3s, border 0.3s",
                }}
              >
                {g}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. GALLERY ═══ */}
      <section
        id="gallery-section"
        data-animate
        style={{
          background: "#0b1730",
          paddingTop: isMobile ? S.pt3 : S.pt6,
          paddingBottom: isMobile ? S.pb3 : S.pb6,
          overflow: "hidden",
          position: "relative",
          opacity: visibleSections.has("gallery-section") ? 1 : 0,
          transform: visibleSections.has("gallery-section") ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
        }}
      >
        {/* background image */}
        <img
          src="https://images.unsplash.com/photo-1769755410067-a1ea14b0602a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25ncmVnYXRpb24lMjB3b3JzaGlwJTIwcHJhaXNlJTIwaGFuZHMlMjByYWlzZWR8ZW58MXx8fHwxNzczNzMxOTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="church interior background"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        {/* dark desaturated navy overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10, 18, 55, 0.82)",
            zIndex: 1,
          }}
        />
        
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: "flex-start",
            maxWidth: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* left panel */}
          <div
            style={{
              width: isMobile ? "100%" : "30%",
              minWidth: isMobile ? "auto" : 300,
              flexShrink: 0,
              paddingRight: isMobile ? 0 : 48,
              paddingLeft: isMobile ? S.pt1 : "max(24px, calc(50vw - 576px))",
              boxSizing: "border-box",
              paddingTop: isMobile ? 0 : S.pt2,
              paddingBottom: isMobile ? S.pt2 : 0,
            }}
          >
            <div style={{ fontStyle: "italic", color: "#7ba3e3", fontSize: isMobile ? T.p3 : T.p2 }}>
              Gallery
            </div>
            <div
              style={{
                fontSize: isMobile ? 28 : 40,
                fontWeight: 700,
                color: "#fff",
                marginBottom: "0.33rem",
              }}
            >교회행사</div>
            <div style={{ color: "#7ba3e3", fontSize: T.p3, marginBottom: isMobile ? S.pb1 : S.pb1 }}>예수랑교회의 행사를 살펴보세요</div>
          </div>

          {/* right: sliding strip with dots above — overflows right edge */}
          <div style={{ 
            flex: 1,
            minWidth: 0,
            width: isMobile ? "100%" : "auto",
            overflow: "hidden",
            paddingLeft: isMobile ? 0 : S.pt1,
            paddingRight: 0,
            boxSizing: "border-box",
          }}>
            {/* dots - above the first image */}
            <div style={{ display: "flex", gap: 10, marginBottom: 12, paddingLeft: isMobile ? S.pt1 : 4 }}>
              {GALLERY_IMGS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === activeDot ? 24 : 8,
                    height: 8,
                    borderRadius: i === activeDot ? 4 : "50%",
                    background: i === activeDot ? "#7ba3e3" : "rgba(123,163,227,0.35)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    const curr = ((gIdx % total) + total) % total;
                    let diff = (i - curr + total) % total;
                    if (diff > half) diff -= total; // shortest path
                    if (diff !== 0) {
                      setGIdx((p) => p + diff);
                      navigateDelta(diff, true);
                    }
                  }}
                />
              ))}
            </div>
            {/* carousel: only N items in DOM, positions computed via JS modulo */}
            <div
              style={{ overflow: "hidden", paddingLeft: isMobile ? S.pt1 : 0 }}
            >
              <div
                ref={carouselRef}
                onMouseDown={(e) => {
                  e.preventDefault();
                  isDragging.current = true;
                  dragStartX.current = e.clientX;
                  dragLastX.current  = e.clientX;
                  dragDelta.current  = 0;
                  dragVelocity.current = 0;
                  dragStartTime.current = performance.now();

                  // disable transitions while dragging
                  GALLERY_IMGS.forEach((_, i) => {
                    if (itemRefs.current[i])
                      itemRefs.current[i]!.style.transition = "none";
                  });

                  /* ── global handlers: work even when mouse leaves the div ── */
                  const onMove = (ev: MouseEvent) => {
                    if (!isDragging.current) return;
                    dragDelta.current = ev.clientX - dragStartX.current;
                    GALLERY_IMGS.forEach((_, i) => {
                      const el = itemRefs.current[i];
                      if (!el) return;
                      el.style.transform = `translateX(${itemXRef.current[i] + dragDelta.current}px)`;
                    });
                    trackVelocity(ev.clientX);
                  };

                  const onUp = () => {
                    if (!isDragging.current) return;
                    isDragging.current = false;
                    document.removeEventListener("mousemove", onMove);
                    document.removeEventListener("mouseup",   onUp);
                    const snap = resolveSnap();
                    setGIdx((p) => p + snap);
                    navigateDelta(snap, true);
                    dragDelta.current    = 0;
                    dragVelocity.current = 0;
                  };

                  document.addEventListener("mousemove", onMove);
                  document.addEventListener("mouseup",   onUp);
                }}
                onTouchStart={(e) => {
                  isDragging.current = true;
                  dragStartX.current = e.touches[0].clientX;
                  dragLastX.current  = e.touches[0].clientX;
                  dragDelta.current  = 0;
                  dragVelocity.current = 0;
                  dragStartTime.current = performance.now();
                  GALLERY_IMGS.forEach((_, i) => {
                    if (itemRefs.current[i]) itemRefs.current[i]!.style.transition = "none";
                  });
                }}
                onTouchMove={(e) => {
                  if (!isDragging.current) return;
                  dragDelta.current = e.touches[0].clientX - dragStartX.current;
                  GALLERY_IMGS.forEach((_, i) => {
                    const el = itemRefs.current[i];
                    if (!el) return;
                    el.style.transform = `translateX(${itemXRef.current[i] + dragDelta.current}px)`;
                  });
                  trackVelocity(e.touches[0].clientX);
                }}
                onTouchEnd={() => {
                  if (!isDragging.current) return;
                  isDragging.current = false;
                  const snap = resolveSnap();
                  setGIdx((p) => p + snap);
                  navigateDelta(snap, true);
                  dragDelta.current    = 0;
                  dragVelocity.current = 0;
                }}
                style={{
                  position: "relative",
                  height: 260,
                  cursor: "grab",
                  userSelect: "none",
                }}
              >
                {GALLERY_IMGS.map((img, i) => (
                  <div
                    key={i}
                    ref={(el) => { itemRefs.current[i] = el; }}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: GW,
                      willChange: "transform",
                    }}
                  >
                    <GalleryImage src={img} width={GW} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. FOOTER ═══ */}
      <footer style={{ background: "#060d22", paddingTop: S.pt2, paddingBottom: S.pb2, paddingLeft: S.pt1, paddingRight: S.pt1 }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "flex-start",
            gap: isMobile ? S.pt2 : 0,
          }}
        >
          <div>
            <div style={{ fontSize: T.p3, fontWeight: 600, color: "#fff" }}>
              대한예수교장로회 디모데교회
            </div>
            <div style={{ color: "#5a7aaa", fontSize: T.p3, marginTop: "0.22rem" }}>
              감장행 담임목사
            </div>
            <div
              style={{
                width: 30,
                height: 1,
                background: "#1a3060",
                margin: `${S.pt1} 0`,
              }}
            />
            <div style={{ color: "#5a7aaa", fontSize: T.p3, lineHeight: 1.9 }}>
              주소: 서울특별시 강남구 디모데로 123
              <br />
              전화: 02-1234-5678
            </div>
          </div>
          <div style={{ color: "#3a5880", fontSize: T.p3, textAlign: isMobile ? "left" : "right" }}>
            © 2026 디모데교회. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ═══ 7. SCROLL-TO-TOP ═══ */}
      <button
        onMouseEnter={() => setHoverTop(true)}
        onMouseLeave={() => setHoverTop(false)}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 42,
          height: 42,
          background: hoverTop ? "#2660a8" : "#1e4a8a",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 300,
          transition: "background 0.2s",
        }}
      >
        <ArrowUp size={18} color="#fff" />
      </button>
    </div>
  );
}

/* ── Gallery image with hover scale ─ */
function GalleryImage({ src, width }: { src: string; width: number }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{
        width,
        flexShrink: 0,
        overflow: "hidden",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <img
        src={src}
        alt="gallery"
        style={{
          width: "100%",
          height: 260,
          objectFit: "cover",
          display: "block",
          transform: hov ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.3s",
        }}
      />
    </div>
  );
}

/* ── IconBox component ── */
function IconBox({ label, children, isMobile, isTablet }: { label: string; children: React.ReactNode; isMobile: boolean; isTablet: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: isMobile ? 85 : isTablet ? 110 : 138,
        height: isMobile ? 85 : isTablet ? 110 : 138,
        background: "rgba(255,255,255,0.92)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isMobile ? "0.35rem" : "0.55rem",
        cursor: "pointer",
        transition: "transform 0.3s, box-shadow 0.3s",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        boxShadow: "none",
      }}
    >
      {children}
      <span style={{ fontSize: isMobile ? "0.875rem" : T.p3, color: "#0f1738", fontWeight: 600 }}>{label}</span>
    </div>
  );
}