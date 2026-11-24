"use client";

import { useState } from "react";

export default function Contact() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null,
  );

  const playClick = () => {
    const audio = new Audio("/audio/kb1.wav");
    audio.volume = 0.35;
    audio.play().catch(() => {});
  };

  const handleCopy = (text: string, field: "email" | "phone") => {
    playClick();
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1500);
  };

  return (
    <div className="w-full max-w-md select-none mx-auto font-rainy text-black">
      <div className="bg-[#faf9f6] p-2 sm:p-4 space-y-4">
        {/* Top Retro Strip */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-black/30 pb-2 text-xs uppercase">
          <span className="bg-[#cfe4f7] border border-black px-2 py-0.5 font-bold">
            COMMS_LINK.EXE
          </span>
          <span className="opacity-70">STATUS: READY_TO_PING</span>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h3 className="text-2xl font-bold tracking-wide uppercase">
            Let&apos;s Connect!
          </h3>
          <p className="text-xs text-black/70">
            Got a project, role, or random cool idea? Send a packet my way.
          </p>
        </div>

        {/* Contact Rows */}
        <div className="space-y-3 text-sm">
          {/* Email */}
          <div className="border border-black bg-white p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="uppercase text-[11px] text-black/55">
                01 // EMAIL_ADDR
              </p>
              <a
                href="mailto:ocampogio28@gmail.com"
                onClick={playClick}
                className="text-black font-bold hover:underline break-all block"
              >
                ocampogio28@gmail.com
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("ocampogio28@gmail.com", "email")}
              className="shrink-0 px-2.5 py-1 border border-black bg-[#efeee9] text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#cfe4f7] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
            >
              {copiedField === "email" ? "COPIED!" : "COPY"}
            </button>
          </div>

          {/* Phone */}
          <div className="border border-black bg-white p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="uppercase text-[11px] text-black/55">
                02 // HOTLINE
              </p>
              <a
                href="tel:+639953050519"
                onClick={playClick}
                className="text-black font-bold hover:underline block"
              >
                +63 995 305 0519
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("+639953050519", "phone")}
              className="shrink-0 px-2.5 py-1 border border-black bg-[#efeee9] text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#cfe4f7] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
            >
              {copiedField === "phone" ? "COPIED!" : "COPY"}
            </button>
          </div>

          {/* Base / Location */}
          <div className="border border-dashed border-black/40 bg-[#efeee9]/70 px-3 py-2 text-xs flex items-center justify-between">
            <span className="uppercase opacity-60">BASE_LOC</span>
            <span className="font-bold">VALENZUELA, PH // GMT+8</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="pt-1 flex items-center justify-between gap-3">
          <a
            href="https://github.com/ocampogio28"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="flex-1 text-center px-3 py-1.5 border border-black bg-[#cfe4f7] text-black font-bold tracking-wider text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-black hover:text-white active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/gio-ocampo-22b4691a2/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="flex-1 text-center px-3 py-1.5 border border-black bg-[#efeee9] text-black font-bold tracking-wider text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-black hover:text-white active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}
