import { useEffect, useState } from "react";
import { SpineStage } from "./spine/SpineStage";
import { SpinePerformanceDashboard } from "./components/SpinePerformanceDashboard";

const IMG = {
  catAll:       "/assets/images/cat-all.png",
  catSlot:      "/assets/images/cat-slot.png",
  catLottery:   "/assets/images/cat-lottery.png",
  catFish:      "/assets/images/cat-fish.png",
  catFavourite: "/assets/images/cat-favourite.png",
  catOthers:    "/assets/images/cat-others.png",
  dailyTasks:   "/assets/images/featured-daily-tasks.png",
  fishing:      "/assets/images/game-jackpot-fishing.png",
  dice:         "/assets/images/game-10k-dice.png",
  ageOfGod:     "/assets/images/game-age-of-god.png",
  bloodEternal: "/assets/images/game-blood-eternal.png",
  wildWest:     "/assets/images/game-wild-west.png",
  crabAvenger:  "/assets/images/game-crab-avenger.png",
  mermaids:     "/assets/images/game-mermaids-beauty.png",
  baoZhaiCai:   "/assets/images/game-bao-zhai-cai.png",
  jackpotText:  "/assets/images/jackpot-text.png",
  iconRanking:  "/assets/images/icon-ranking.png",
  iconNotify:   "/assets/images/icon-notification.png",
  iconSpin:     "/assets/images/icon-spinwheel.png",
  iconCashback: "/assets/images/icon-cashback.png",
  iconPower:    "/assets/images/icon-powerhour.png",
};

const CATEGORIES = [
  { label: "ALL",       img: IMG.catAll },
  { label: "SLOT",      img: IMG.catSlot },
  { label: "LOTTERY",   img: IMG.catLottery },
  { label: "FISH",      img: IMG.catFish },
  { label: "FAVOURITE", img: IMG.catFavourite },
  { label: "OTHERS",    img: IMG.catOthers },
  { label: "TABLE",     icon: "🃏" },
  { label: "CRASH",     icon: "🚀" },
];

const SLIDES = [
  { cls: "slide-1", img: IMG.dailyTasks, text: "COMPLETE DAILY TASKS" },
  { cls: "slide-2", img: null,           text: "WIN BIG TODAY",  sub: "Mega Jackpots Await!" },
  { cls: "slide-3", img: null,           text: "VIP CASHBACK",   sub: "Up To 50% Back!" },
];

const JACKPOTS = [
  { tier: "MAJOR", amount: "7,679.08" },
  { tier: "GRAND", amount: "11,262.41" },
  { tier: "MEGA",  amount: "12,886.11" },
];

const GAME_CARDS: Array<{
  title: string; img: string; isNew: boolean;
  spine?: string; version?: number; scale?: number;
  spineClass?: string;
}> = [
  { title: "JACKPOT FISHING",  img: IMG.fishing,      isNew: false, spine: "thunder_ring",  version: 1, scale: 0.85 },
  { title: "AGE OF GOD",       img: IMG.ageOfGod,     isNew: false, spine: "thunder_bolt",  version: 2, scale: 0.85 },
  { title: "10K DICE",         img: IMG.dice,         isNew: false, spine: "coin_electric", version: 2, scale: 0.35, spineClass: "coin-corner" },
  { title: "BLOOD ETERNAL",    img: IMG.bloodEternal, isNew: false, spine: "wild_storm",    version: 4, scale: 0.85 },
  { title: "CRAB AVENGER",     img: IMG.crabAvenger,  isNew: true,  spine: "thunder_ring",  version: 3, scale: 0.85 },
  { title: "MERMAID'S BEAUTY", img: IMG.mermaids,     isNew: true,  spine: "jackpot_flash", version: 2, scale: 0.85 },
  { title: "BAO ZHAI CAI",     img: IMG.baoZhaiCai,   isNew: true,  spine: "coin_electric", version: 3, scale: 0.35, spineClass: "coin-corner-right" },
  { title: "WILD WEST",        img: IMG.wildWest,     isNew: true,  spine: "wild_storm",    version: 2, scale: 0.85 },
];

type View = "lobby" | "perf";

export function App() {
  const [slide, setSlide] = useState(0);
  const [jp, setJp]       = useState(1);
  const [view, setView]   = useState<View>("lobby");

  useEffect(() => {
    const s = setInterval(() => setSlide(i => (i + 1) % SLIDES.length), 3500);
    const j = setInterval(() => setJp(i => (i + 1) % JACKPOTS.length), 2500);
    return () => { clearInterval(s); clearInterval(j); };
  }, []);

  return (
    <div className="lobby">

      {/* ══ HEADER ══ */}
      <header className="header">
        <div className="player-card">
          <div className="avatar">🤡</div>
          <div className="player-meta">
            <div className="player-name">PLAYER61</div>
            <div className="player-balance">💵 946,443.398</div>
          </div>
        </div>
        <button className="pill-btn hide-xs">LOTTERY</button>
        <div className="logo-wrap">
          <div className="logo-diamond">
            <span className="logo-text">DING<br/>DING</span>
          </div>
        </div>
        <button className="pill-btn hide-xs">SPORTSBOOK</button>

        {/* ── Perf toggle ── */}
        <button
          className="pill-btn perf-btn"
          onClick={() => setView(v => v === "perf" ? "lobby" : "perf")}
          style={{
            background: view === "perf" ? "#3a4bcc" : undefined,
            color: view === "perf" ? "#fff" : undefined,
            border: view === "perf" ? "1px solid #7c9bff" : undefined,
            fontSize: "11px",
          }}
        >
          {view === "perf" ? "◀ LOBBY" : "⚡ PERF"}
        </button>

        <div className="level-card">
          <div className="level-badge">6</div>
          <div className="xp-wrap">
            <span className="xp-label">LV.6</span>
            <div className="xp-bar"><div className="xp-fill" /></div>
          </div>
        </div>
      </header>

      {/* ══ TICKER ══ */}
      <div className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>★ READY FOR PRODUCTION — DING DING CASINO ★</span>
          ))}
        </div>
      </div>

      {/* ══ PERFORMANCE DASHBOARD ══ */}
      {view === "perf" && (
        <div style={{ flex: 1, overflowY: "auto" }}>
          <SpinePerformanceDashboard />
        </div>
      )}

      {/* ══ LOBBY VIEW ══ */}
      {view === "lobby" && (
        <>
          {/* Mobile category strip */}
          <div className="sidebar-mobile">
            {CATEGORIES.map((c) => (
              <button key={c.label} className="cat-btn-mobile">
                {c.img
                  ? <img src={c.img} alt={c.label} className="cat-strip-img" />
                  : <span className="cat-icon">{c.icon}</span>}
                <span className="cat-label">{c.label}</span>
              </button>
            ))}
          </div>

          {/* Main scroll */}
          <div className="main-scroll">
            <div className="main">

              {/* Desktop sidebar */}
              <aside className="sidebar">
                {CATEGORIES.map((c) => (
                  <button key={c.label} className="cat-btn">
                    {c.img
                      ? <img src={c.img} alt={c.label} className="cat-sidebar-img" />
                      : <span className="cat-icon">{c.icon}</span>}
                  </button>
                ))}
              </aside>

              {/* Center column */}
              <div className="center-col">

                {/* Featured banner */}
                <div className="featured-card">
                  {SLIDES.map((s, i) => (
                    <div
                      key={s.cls}
                      className={`featured-slide ${s.cls}${s.img ? " has-img" : ""}`}
                      style={{ opacity: slide === i ? 1 : 0, pointerEvents: slide === i ? "auto" : "none" }}
                    >
                      {s.img
                        ? <img src={s.img} alt={s.text} className="slide-bg-img" />
                        : (
                          <div className="slide-text-content">
                            <div className="slide-title">{s.text}</div>
                            {s.sub && <div className="slide-sub">{s.sub}</div>}
                            <div className="slide-xp-row">
                              <div className="slide-xp-pill">XP</div>
                              <span>Level Up Every Day</span>
                            </div>
                          </div>
                        )
                      }
                    </div>
                  ))}
                  <SpineStage skeleton="thunder_ring" version={2} scale={0.85} />
                  <div className="slide-dots">
                    {SLIDES.map((_, i) => (
                      <button key={i} className={`slide-dot${slide === i ? " active" : ""}`} onClick={() => setSlide(i)} />
                    ))}
                  </div>
                </div>

                <div className="section-title">⭐ HOT GAMES ⭐</div>

                {/* Game grid */}
                <div className="game-grid">
                  {GAME_CARDS.map((g) => (
                    <div key={g.title} className="game-card">
                      <img src={g.img} alt={g.title} className="game-card-img" />
                      {g.spine && (
                        <div className={g.spineClass || "spine-full"}>
                          <SpineStage skeleton={g.spine} version={g.version!} scale={g.scale!} />
                        </div>
                      )}
                      {g.isNew && <span className="new-badge">NEW</span>}
                      <span className="game-title">{g.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right column */}
              <div className="right-col">
                <div className="featured-card wild-west-card">
                  <img src={IMG.wildWest} alt="Wild West" className="slide-bg-img" />
                  <SpineStage skeleton="wild_storm" version={1} scale={0.85} />
                  <div className="feat-overlay">
                    <span className="new-badge feat-new-badge">NEW</span>
                    <div className="feat-overlay-title">WILD WEST</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom bar */}
          <footer className="bottom">
            <div className="bottom-icons">
              <div className="b-icon"><div className="b-emoji">👥</div><span className="b-label">SHARE</span></div>
              <div className="b-icon">
                <img src={IMG.iconRanking} alt="Ranking" className="b-img-icon" />
                <span className="b-label">RANKING</span>
              </div>
              <div className="b-icon">
                <img src={IMG.iconNotify} alt="Notify" className="b-img-icon" />
                <span className="b-label">NOTIFY</span>
              </div>
            </div>

            <div className="jackpot">
              <img src={IMG.jackpotText} alt="JACKPOT" className="jackpot-img" />
              <div className="jackpot-amount">💰 {JACKPOTS[jp].amount}</div>
              <div className="jackpot-tier">{JACKPOTS[jp].tier}</div>
            </div>

            <div className="bottom-icons right">
              <div className="b-icon">
                <img src={IMG.iconSpin} alt="Spinwheel" className="b-img-icon" />
                <span className="b-label">SPINWHEEL</span>
              </div>
              <div className="b-icon">
                <img src={IMG.iconCashback} alt="Cashback" className="b-img-icon" />
                <span className="b-label">CASHBACK</span>
              </div>
              <div className="b-icon">
                <img src={IMG.iconPower} alt="Powerhour" className="b-img-icon" />
                <span className="b-label">POWERHOUR</span>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
