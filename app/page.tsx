"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Widget from "@/components/Widget";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

import { useDraggable } from "@/hooks/useDraggable";
import { useResizable } from "@/hooks/useResizable";
import { useSound } from "@/hooks/useSound";

function playRetroStartupSound() {
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return;

  const ctx = new AudioContextClass();
  const now = ctx.currentTime;

  const humOsc = ctx.createOscillator();
  const humGain = ctx.createGain();
  humOsc.type = "sawtooth";
  humOsc.frequency.setValueAtTime(55, now);
  humOsc.frequency.exponentialRampToValueAtTime(110, now + 0.45);

  const humFilter = ctx.createBiquadFilter();
  humFilter.type = "lowpass";
  humFilter.frequency.setValueAtTime(240, now);

  humGain.gain.setValueAtTime(0.001, now);
  humGain.gain.linearRampToValueAtTime(0.05, now + 0.12);
  humGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);

  humOsc.connect(humFilter);
  humFilter.connect(humGain);
  humGain.connect(ctx.destination);
  humOsc.start(now);
  humOsc.stop(now + 0.6);

  const notes = [523.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = now + 0.08 + idx * 0.09;
    const duration = 0.65;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = idx === 2 ? "triangle" : "square";
    osc.frequency.setValueAtTime(freq, start);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.06, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.05);
  });

  setTimeout(() => {
    ctx.close().catch(() => {});
  }, 1500);
}

export default function Home() {
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);

  const [openWindows, setOpenWindows] = useState({
    info: false,
    projects: false,
    contact: false,
  });

  const [activeWindow, setActiveWindow] = useState<string>("master");
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  const kbSound = useSound("./audio/kb1.wav", 0.4);

  const toggleWindow = (windowName: keyof typeof openWindows) => {
    kbSound.play();
    setOpenWindows((prev) => ({ ...prev, [windowName]: !prev[windowName] }));
    setActiveWindow(windowName);
  };

  const closeWindow = (windowName: keyof typeof openWindows) => {
    kbSound.play();
    setOpenWindows((prev) => ({ ...prev, [windowName]: false }));
  };

  const masterDrag = useDraggable(0, 0);
  const welcomeDrag = useDraggable(180, 90);
  const infoDrag = useDraggable(140, 60);
  const projectsDrag = useDraggable(260, 100);
  const contactDrag = useDraggable(200, 160);

  const masterResize = useResizable(2200, 900, 600, 450);
  const infoResize = useResizable(800, 500, 320, 250);
  const projectsResize = useResizable(1000, 650, 350, 250);
  const contactResize = useResizable(700, 450, 250, 500);

  const gridStyle: React.CSSProperties = {
    backgroundColor: "#efeee9",
    backgroundImage: `
      linear-gradient(to right, rgba(0, 0, 0, 0.25) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 1px, transparent 1px)
    `,
    backgroundSize: "40px 40px",
    animation: "gridPan 2.5s linear infinite",
  };

  const deskBgStyle: React.CSSProperties = {
    backgroundImage: "url('/deskbg.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 100%",
  };

  const getIconLabelStyle = (isHovered: boolean): React.CSSProperties =>
    isHovered
      ? {
          backgroundColor: "#000000",
          color: "#ffffff",
          textShadow: "none",
        }
      : {
          backgroundColor: "transparent",
          color: "#000000",
          textShadow:
            "1px 0 0 #efeee9, -1px 0 0 #efeee9, 0 1px 0 #efeee9, 0 -1px 0 #efeee9, 1px 1px 0 #efeee9",
        };

  return (
    <main
      style={gridStyle}
      className="relative h-screen w-screen overflow-hidden font-rainy select-none"
    >
      <style>{`
        @keyframes gridPan {
          0% {
            background-position: 0px 0px;
          }
          100% {
            background-position: 40px 40px;
          }
        }
      `}</style>

      {isPortfolioOpen ? (
        <div
          onClick={() => setActiveWindow("master")}
          className={`fixed inset-0 w-screen h-screen bg-white flex flex-col ${
            activeWindow === "master" ? "z-10" : "z-0"
          }`}
        >
          <div className="bg-white flex flex-col h-full w-full relative overflow-hidden justify-between">
            {/* ─── FULL-WIDTH PASTEL BLUE WINDOW HEADER ─────────────────── */}
            <div
              onMouseDown={masterDrag.onMouseDown}
              className={`cursor-move border-b border-black px-3 py-1.5 grid grid-cols-3 items-center select-none shrink-0 transition-colors ${
                activeWindow === "master" ? "bg-[#cfe4f7]" : "bg-[#e7f1fa]"
              }`}
            >
              <span className="text-left text-xs opacity-50">[C:\]</span>
              <span className="text-center tracking-wide text-sm">
                MY_PORTFOLIO.EXE
              </span>
              <div className="text-right flex justify-end">
                <button
                  onClick={() => {
                    kbSound.play();
                    setIsPortfolioOpen(false);
                  }}
                  className="window-btn w-5 h-5 border border-black inline-flex items-center justify-center bg-white text-xs hover:bg-black hover:text-white transition-colors"
                >
                  X
                </button>
              </div>
            </div>

            {/* Inner Desktop Area */}
            <div
              style={deskBgStyle}
              className="flex-1 relative p-6 pattern-dots overflow-hidden bg-cover bg-center"
            >
              <div className="pointer-events-none absolute inset-0 bg-white/20" />

              <Widget />

              {/* Desktop Executable Icons */}
              <div className="flex flex-col gap-8 absolute z-10">
                <button
                  onMouseEnter={() => setHoveredIcon("info")}
                  onMouseLeave={() => setHoveredIcon(null)}
                  onClick={() => toggleWindow("info")}
                  className="flex flex-col items-center w-20 group"
                >
                  <img
                    src="/capture.png"
                    alt="Info"
                    className="w-12 h-12 object-contain group-hover:scale-105 group-active:translate-y-1 transition-transform"
                  />
                  <span
                    style={getIconLabelStyle(hoveredIcon === "info")}
                    className="text-base mt-1.5 px-1.5 transition-colors"
                  >
                    INFO.EXE
                  </span>
                </button>

                <button
                  onMouseEnter={() => setHoveredIcon("projects")}
                  onMouseLeave={() => setHoveredIcon(null)}
                  onClick={() => toggleWindow("projects")}
                  className="flex flex-col items-center w-20 group"
                >
                  <img
                    src="/folder.png"
                    alt="Projects"
                    className="w-12 h-12 object-contain group-hover:scale-105 group-active:translate-y-1 transition-transform"
                  />
                  <span
                    style={getIconLabelStyle(hoveredIcon === "projects")}
                    className="text-base mt-1.5 uppercase text-center px-1.5 transition-colors"
                  >
                    PROJECTS.EXE
                  </span>
                </button>

                <button
                  onMouseEnter={() => setHoveredIcon("contact")}
                  onMouseLeave={() => setHoveredIcon(null)}
                  onClick={() => toggleWindow("contact")}
                  className="flex flex-col items-center w-20 group"
                >
                  <img
                    src="/chat.png"
                    alt="Contact"
                    className="w-12 h-12 object-contain group-hover:scale-105 group-active:translate-y-1 transition-transform"
                  />
                  <span
                    style={getIconLabelStyle(hoveredIcon === "contact")}
                    className="text-base mt-1.5 uppercase px-1.5 transition-colors"
                  >
                    CONTACT.EXE
                  </span>
                </button>
              </div>

              {/* STARTUP POP-UP MODAL */}
              {showWelcomePopup && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWindow("welcome");
                  }}
                  style={{
                    top: `${welcomeDrag.position.y}px`,
                    left: `${welcomeDrag.position.x}px`,
                  }}
                  className="w-80 max-w-[90vw] absolute bg-white border-2 border-black p-1 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col z-50"
                >
                  <div className="border border-black bg-white flex flex-col">
                    <div
                      onMouseDown={welcomeDrag.onMouseDown}
                      className={`cursor-move border-b border-black px-2 py-0.5 grid grid-cols-3 items-center transition-colors ${
                        activeWindow === "welcome"
                          ? "bg-[#cfe4f7]"
                          : "bg-[#e7f1fa]"
                      }`}
                    >
                      <span className="opacity-50 text-xs text-left">!</span>
                      <span className="text-sm text-center">BOOT_MSG.EXE</span>
                      <div className="text-right flex justify-end">
                        <button
                          onClick={() => {
                            kbSound.play();
                            setShowWelcomePopup(false);
                          }}
                          className="window-btn w-4 h-4 border border-black bg-white text-[10px] flex items-center justify-center hover:bg-black hover:text-white"
                        >
                          X
                        </button>
                      </div>
                    </div>
                    <div className="p-4 space-y-4 text-sm">
                      <p>WELCOME TO MY_PORTFOLIO.EXE</p>
                      <p className="opacity-75">
                        Drag windows around, resize from the bottom-right
                        corner, or open INFO.EXE, PROJECTS.EXE, and CONTACT.EXE.
                      </p>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            kbSound.play();
                            setShowWelcomePopup(false);
                            setOpenWindows((prev) => ({
                              ...prev,
                              info: true,
                            }));
                            setActiveWindow("info");
                          }}
                          className="px-3 py-1 border border-black bg-white hover:bg-black hover:text-white transition-colors"
                        >
                          OPEN INFO.EXE
                        </button>
                        <button
                          onClick={() => {
                            kbSound.play();
                            setShowWelcomePopup(false);
                          }}
                          className="px-3 py-1 border border-black bg-[#cfe4f7] text-black hover:bg-black hover:text-white transition-colors"
                        >
                          OK
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-WINDOW: INFO */}
              {openWindows.info && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWindow("info");
                  }}
                  style={{
                    top: `${infoDrag.position.y}px`,
                    left: `${infoDrag.position.x}px`,
                    width: `${infoResize.size.width}px`,
                    height: `${infoResize.size.height}px`,
                  }}
                  className={`absolute bg-[#faf9f6] border border-black flex flex-col ${
                    activeWindow === "info" ? "z-40" : "z-20"
                  }`}
                >
                  <div className="bg-[#faf9f6] flex flex-col h-full relative">
                    <div
                      onMouseDown={infoDrag.onMouseDown}
                      className={`cursor-move border-b border-black px-2 py-0.5 grid grid-cols-3 items-center transition-colors ${
                        activeWindow === "info"
                          ? "bg-[#cfe4f7]"
                          : "bg-[#e7f1fa]"
                      }`}
                    >
                      <span className="opacity-50 text-xs text-left">ℹ</span>
                      <span className="text-sm text-center">INFO.EXE</span>
                      <div className="text-right flex justify-end">
                        <button
                          onClick={() => closeWindow("info")}
                          className="window-btn w-4 h-4 border border-black bg-white text-[10px] flex items-center justify-center hover:bg-black hover:text-white"
                        >
                          X
                        </button>
                      </div>
                    </div>
                    <div className="p-4 flex-1 overflow-y-auto">
                      <Hero />
                    </div>
                    <div
                      onMouseDown={infoResize.onMouseDown}
                      className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end p-[2px] z-50"
                    >
                      <div className="w-2 h-2 border-r-2 border-b-2 border-black opacity-60" />
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-WINDOW: PROJECTS */}
              {openWindows.projects && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWindow("projects");
                  }}
                  style={{
                    top: `${projectsDrag.position.y}px`,
                    left: `${projectsDrag.position.x}px`,
                    width: `${projectsResize.size.width}px`,
                    height: `${projectsResize.size.height}px`,
                  }}
                  className={`absolute bg-[#faf9f6] border border-black flex flex-col ${
                    activeWindow === "projects" ? "z-40" : "z-20"
                  }`}
                >
                  <div className="bg-[#faf9f6] flex flex-col h-full relative">
                    <div
                      onMouseDown={projectsDrag.onMouseDown}
                      className={`cursor-move border-b border-black px-2 py-0.5 grid grid-cols-3 items-center transition-colors ${
                        activeWindow === "projects"
                          ? "bg-[#cfe4f7]"
                          : "bg-[#e7f1fa]"
                      }`}
                    >
                      <span className="opacity-50 text-xs text-left">P</span>
                      <span className="text-sm text-center uppercase">
                        PROJECTS.EXE
                      </span>
                      <div className="text-right flex justify-end">
                        <button
                          onClick={() => closeWindow("projects")}
                          className="window-btn w-4 h-4 border border-black bg-white text-[10px] flex items-center justify-center hover:bg-black hover:text-white"
                        >
                          X
                        </button>
                      </div>
                    </div>
                    <div className="p-4 flex-1 overflow-y-auto">
                      <Card />
                    </div>
                    <div
                      onMouseDown={projectsResize.onMouseDown}
                      className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end p-[2px] z-50"
                    >
                      <div className="w-2 h-2 border-r-2 border-b-2 border-black opacity-60" />
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-WINDOW: CONTACT */}
              {openWindows.contact && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWindow("contact");
                  }}
                  style={{
                    top: `${contactDrag.position.y}px`,
                    left: `${contactDrag.position.x}px`,
                    width: `${contactResize.size.width}px`,
                    height: `${contactResize.size.height}px`,
                  }}
                  className={`absolute bg-[#faf9f6] border border-black flex flex-col ${
                    activeWindow === "contact" ? "z-40" : "z-20"
                  }`}
                >
                  <div className="bg-[#faf9f6] flex flex-col h-full relative">
                    <div
                      onMouseDown={contactDrag.onMouseDown}
                      className={`cursor-move border-b border-black px-2 py-0.5 grid grid-cols-3 items-center transition-colors ${
                        activeWindow === "contact"
                          ? "bg-[#cfe4f7]"
                          : "bg-[#e7f1fa]"
                      }`}
                    >
                      <span className="opacity-50 text-xs text-left">C</span>
                      <span className="text-center text-sm">CONTACT.EXE</span>
                      <div className="text-right flex justify-end">
                        <button
                          onClick={() => closeWindow("contact")}
                          className="window-btn w-4 h-4 border border-black bg-white text-[10px] flex items-center justify-center hover:bg-black hover:text-white"
                        >
                          X
                        </button>
                      </div>
                    </div>
                    <div className="p-6 flex-1 overflow-y-auto space-y-4">
                      <Contact />
                    </div>
                    <div
                      onMouseDown={contactResize.onMouseDown}
                      className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end p-[2px] z-50"
                    >
                      <div className="w-2 h-2 border-r-2 border-b-2 border-black opacity-60" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Footer />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
          <button
            onClick={() => {
              kbSound.play();
              playRetroStartupSound();
              setShowWelcomePopup(true);
              setIsPortfolioOpen(true);
            }}
            className="pointer-events-auto px-6 py-3 border-4 border-black font-rainy text-4xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-[#cfe4f7] text-black hover:bg-[#b8d8f5] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all select-none"
          >
            [ START_PORTFOLIO.EXE ]
          </button>
        </div>
      )}
    </main>
  );
}
