"use client";

import { useState } from "react";

type Category =
  | "ALL"
  | "WEB APP"
  | "DESKTOP APP"
  | "WEBSITE"
  | "WORDPRESS"
  | "SHOPIFY";

interface ProjectEntry {
  title: string;
  description: string;
  link: string;
  category: Exclude<Category, "ALL">;
  fileTag: string;
}

export default function Card() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("ALL");

  const categories: { id: Category; label: string; folderCode: string }[] = [
    { id: "ALL", label: "ALL_FILES", folderCode: "C:\\PROJECTS" },
    { id: "WEB APP", label: "WEB APP", folderCode: "DIR://WEB_APP" },
    {
      id: "DESKTOP APP",
      label: "DESKTOP APP",
      folderCode: "DIR://DESKTOP_APP",
    },
    { id: "WEBSITE", label: "WEBSITE", folderCode: "DIR://WEBSITE" },
    { id: "WORDPRESS", label: "WORDPRESS", folderCode: "DIR://WORDPRESS" },
    { id: "SHOPIFY", label: "SHOPIFY", folderCode: "DIR://SHOPIFY" },
  ];

  const projects: ProjectEntry[] = [
    {
      title: "Financial Tracker",
      description:
        "Personal finance tracker built with Next.js using browser local storage to log expenses and visualize spending habits.",
      link: "https://finance-tracker-henna-omega.vercel.app/",
      category: "WEB APP",
      fileTag: "FINANCE.WEB",
    },
    {
      title: "Clip Board",
      description:
        "Personal clipboard manager built with Next.js and local storage to save and organize copied items quickly.",
      link: "https://clip-board-ten.vercel.app/",
      category: "WEB APP",
      fileTag: "CLIPBOARD.WEB",
    },
    {
      title: "Tape Player",
      description:
        "Retro-inspired music player powered by YouTube links, built with Next.js and Tailwind with saved local playlists.",
      link: "https://tape01.vercel.app/",
      category: "WEB APP",
      fileTag: "CASSETTE.WEB",
    },
    {
      title: "To Do (Desktop App)",
      description:
        "Simple desktop task manager built with Flutter. Grab todo.exe from the release page to test it.",
      link: "https://github.com/ocampogio28/ToDo/releases/tag/DesktopApp",
      category: "DESKTOP APP",
      fileTag: "TODO.EXE",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal developer portfolio showcasing projects and skills, built with Next.js, Tailwind, Supabase, and Vercel.",
      link: "https://gio-portfolio-rho.vercel.app/",
      category: "WEBSITE",
      fileTag: "PORTFOLIO.HTM",
    },
    {
      title: "PS2 Showcase",
      description:
        "PlayStation 2-themed UI showcase built with Next.js and Tailwind.",
      link: "https://ps2-showcase.vercel.app/",
      category: "WEBSITE",
      fileTag: "PS2_UI.HTM",
    },
    {
      title: "WordPress Demo Pages",
      description: "Collection of custom and demo WordPress sites and layouts.",
      link: "https://mydemopages.wordpress.com/",
      category: "WORDPRESS",
      fileTag: "WP_DEMOS.PHP",
    },
    {
      title: "Utility Website",
      description:
        "Pdf editor, image editor, and other utility tools built with Next.js.",
      link: "https://my-utils-two.vercel.app/",
      category: "WEB APP",
      fileTag: "UTIL.PHP",
    },
  ];

  const sounds = ["/audio/kb1.wav", "/audio/kb2.wav", "/audio/kb3.wav"];

  const playSound = () => {
    const soundPath = sounds[Math.floor(Math.random() * sounds.length)];
    const audio = new Audio(soundPath);
    audio.volume = 0.35;
    audio.play().catch(() => {});
  };

  const folderSections: Exclude<Category, "ALL">[] = [
    "WEB APP",
    "DESKTOP APP",
    "WEBSITE",
    "WORDPRESS",
    "SHOPIFY",
  ];

  const visibleFolders =
    selectedCategory === "ALL"
      ? folderSections
      : folderSections.filter((cat) => cat === selectedCategory);

  return (
    <section
      id="projects"
      className="w-full bg-[#faf9f6] text-black select-none font-rainy p-2 sm:p-4"
    >
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Explorer Path & Silly Status Bar */}
        <div className="border border-black bg-[#efeee9] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wide uppercase">
              {categories.find((c) => c.id === selectedCategory)?.folderCode}
            </span>
          </div>
        </div>

        {/* Folder Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            const count =
              cat.id === "ALL"
                ? projects.length
                : projects.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  playSound();
                  setSelectedCategory(cat.id);
                }}
                className={`px-2.5 py-1 border border-black text-xs uppercase tracking-wider transition-all ${
                  active
                    ? "bg-[#cfe4f7] text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5"
                    : "bg-white text-black/80 hover:bg-[#efeee9]"
                }`}
              >
                {cat.label} [{count}]
              </button>
            );
          })}
        </div>

        {/* Categorized Folder Lists */}
        <div className="space-y-5">
          {visibleFolders.map((category) => {
            const items = projects.filter((p) => p.category === category);

            return (
              <div
                key={category}
                className="border border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
              >
                {/* Folder Header */}
                <div className="bg-[#cfe4f7] border-b border-black px-3 py-1.5 flex items-center justify-between text-xs uppercase">
                  <div className="flex items-center gap-2 font-bold">
                    <span>{category}</span>
                  </div>
                  <span className="opacity-70">{items.length} ITEM(S)</span>
                </div>

                {/* File List Rows */}
                {items.length > 0 ? (
                  <div className="divide-y divide-dashed divide-black/25">
                    {items.map((project) => (
                      <div
                        key={project.title}
                        onMouseEnter={playSound}
                        className="px-3 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#efeee9]/80 transition-colors"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs bg-[#efeee9] border border-black px-1.5 py-0.2 uppercase">
                              {project.fileTag}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold leading-snug">
                              {project.title}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm text-black/70 leading-snug">
                            {project.description}
                          </p>
                        </div>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playSound}
                          className="shrink-0 self-start sm:self-center px-3 py-1 border border-black bg-[#efeee9] hover:bg-black hover:text-white text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[1px] active:translate-y-[1px] transition-all"
                        >
                          OPEN &gt;
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-5 text-xs text-black/60 flex items-center justify-between bg-[#faf9f6]">
                    <span>FOLDER IS EMPTY // STOREFRONTS_IN_THE_OVEN.TXT</span>
                    <span className="border border-dashed border-black/40 px-2 py-0.5">
                      0 FILES
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
