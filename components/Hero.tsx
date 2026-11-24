"use client";

import Image from "next/image";

export default function Hero() {
  const skills = [
    "PHP",
    "Perl",
    "Java",
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "CSS/Tailwind",
    "C++",
    "C#",
    "SQL",
    "Flutter",
    "Laravel",
  ];

  const tools = [
    "VS Code",
    "Figma",
    "Git & GitHub",
    "Vercel",
    "Supabase",
    "Salesforce",
    "Canva",
    "Photoshop",
    "Blender",
    "VBA",
    "Shopify",
    "WordPress",
  ];

  const sounds = ["/audio/kb1.wav", "/audio/kb2.wav", "/audio/kb3.wav"];

  const playRandomSound = () => {
    const randomSoundPath = sounds[Math.floor(Math.random() * sounds.length)];
    const audio = new Audio(randomSoundPath);
    audio.volume = 0.4;
    audio.play().catch((err) => {
      console.log(
        "Audio playback blocked until user interacts with the page.",
        err,
      );
    });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-fit bg-[#faf9f6] text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 md:p-6 font-rainy"
    >
      {/* Top Resume / Character Sheet Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-black/30 pb-3 mb-6 text-xs uppercase tracking-wider">
        <span className="bg-[#cfe4f7] border border-black px-2 py-0.5">
          CURRICULUM_VITAE.EXE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Resume Column */}
        <div className="md:col-span-7 space-y-5 text-center md:text-left order-2 md:order-1">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-none">
              Hi, I&apos;m Gio
            </h1>
            <p className="text-xl md:text-2xl text-black/85">
              Software Developer &amp; Web Designer
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed border-l-2 border-black pl-3 text-left">
              Software Developer by trade, Creative by heart. I bridge the gap
              between robust engineering and visual storytelling, blending clean
              code with a passion for animation—and occasionally
              over-engineering tiny desktop toys.
            </p>
          </div>

          <div className="border-t-2 border-dashed border-black/25 pt-4 space-y-5 text-left">
            {/* Programming & Frameworks */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider bg-[#cfe4f7] border border-black px-2 py-0.5">
                  01 // PROGRAMMING &amp; FRAMEWORKS
                </h2>
                <span className="text-[11px] opacity-50 hidden sm:inline">
                  [HOVER FOR CLICKS]
                </span>
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {skills.map((skill, idx) => (
                  <span
                    key={skill}
                    onMouseEnter={playRandomSound}
                    className={`text-sm bg-white text-black px-3 py-1 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-default transition-all duration-150 hover:bg-[#cfe4f7] hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
                      idx % 3 === 0 ? "hover:-rotate-1" : "hover:rotate-1"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Software */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider bg-[#efeee9] border border-black px-2 py-0.5 inline-block mb-2.5">
                02 // TOOLS &amp; SOFTWARE
              </h2>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {tools.map((tool, idx) => (
                  <span
                    key={tool}
                    onMouseEnter={playRandomSound}
                    className={`text-sm bg-[#efeee9] text-black/85 px-3 py-1 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-default transition-all duration-150 hover:bg-black hover:text-white hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
                      idx % 2 === 0 ? "hover:rotate-1" : "hover:-rotate-1"
                    }`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Resume / Visual Specimen Column */}
        <div className="md:col-span-5 flex flex-col items-center order-1 md:order-2">
          <div className="w-full max-w-[340px] border-2 border-black bg-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-[#cfe4f7] border-b-2 border-black px-2.5 py-1 flex items-center justify-between text-xs">
              <span>ME.PNG</span>
              <span>100% ZOOM</span>
            </div>

            <div className="relative w-full aspect-square bg-[#efeee9] p-4">
              <div className="relative w-full h-full">
                <Image
                  src="/home.png"
                  alt="Gio's Visual Work"
                  fill
                  priority
                  sizes="(max-width: 768px) 300px, 340px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="border-t-2 border-black bg-white px-3 py-2 text-xs flex items-center justify-between">
              <span>ROLE: DEV + DESIGNER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
