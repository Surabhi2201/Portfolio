import { useState } from "react";
import { motion } from "framer-motion";
import { style } from "../style";
import { profileMeta } from "../constants";
import { ComputersCanvas } from "./canvas";

const CODE_TABS = {
  "profile.ts": [
    { num: "01", tokens: [{ t: "const ", c: "text-violetSyntax" }, { t: "engineer", c: "text-cyanHud" }, { t: " = {", c: "text-white-100" }] },
    { num: "02", tokens: [{ t: "  name: ", c: "text-secondary" }, { t: '"Surabhi"', c: "text-mint" }, { t: ",", c: "text-white-100" }] },
    { num: "03", tokens: [{ t: "  campus: ", c: "text-secondary" }, { t: '"ECE @ NIT Trichy"', c: "text-amberSyntax" }, { t: ",", c: "text-white-100" }] },
    { num: "04", tokens: [{ t: "  focus: [", c: "text-secondary" }, { t: '"Full Stack"', c: "text-mint" }, { t: ", ", c: "text-white-100" }, { t: '"Data Systems"', c: "text-mint" }, { t: "],", c: "text-white-100" }] },
    { num: "05", tokens: [{ t: "};", c: "text-white-100" }] },
  ],
  "hive.scala": [
    { num: "01", tokens: [{ t: "object ", c: "text-violetSyntax" }, { t: "PartitionGuard ", c: "text-cyanHud" }, { t: "{", c: "text-white-100" }] },
    { num: "02", tokens: [{ t: "  val ", c: "text-violetSyntax" }, { t: "issues", c: "text-white-100" }, { t: " = hive.scan(", c: "text-white-100" }, { t: '"prod_tables"', c: "text-mint" }, { t: ")", c: "text-white-100" }] },
    { num: "03", tokens: [{ t: "  // Citi India Summer Analyst", c: "text-secondary/70" }] },
    { num: "04", tokens: [{ t: "  AutoSys.schedule(", c: "text-cyanHud" }, { t: "issues.fix()", c: "text-amberSyntax" }, { t: ")", c: "text-white-100" }] },
    { num: "05", tokens: [{ t: "}", c: "text-white-100" }] },
  ],
  "run.sh": [
    { num: "01", tokens: [{ t: "$ ", c: "text-mint" }, { t: "git clone surabhi/3d-portfolio", c: "text-white-100" }] },
    { num: "02", tokens: [{ t: "$ ", c: "text-mint" }, { t: "npm run build", c: "text-white-100" }] },
    { num: "03", tokens: [{ t: "✓ ", c: "text-mint" }, { t: "React + Node.js + MongoDB + Scala", c: "text-cyanHud" }] },
    { num: "04", tokens: [{ t: "✓ ", c: "text-mint" }, { t: "3D Workstation mounted [60 FPS]", c: "text-secondary" }] },
    { num: "05", tokens: [{ t: "> ", c: "text-mint" }, { t: "Ready for new opportunities_", c: "text-amberSyntax" }] },
  ],
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState("profile.ts");

  return (
    <section className="relative w-full min-h-screen pt-24 pb-16 flex items-center overflow-hidden">
      {/* Subtle floating code syntax ambient watermark */}
      <div className="pointer-events-none select-none hidden lg:block absolute top-28 left-8 font-mono text-[11px] text-emerald-400/20 leading-relaxed">
        <div>{"// 0x001 :: init_workspace()"}</div>
        <div>{"import { Scene } from '@react-three/fiber';"}</div>
      </div>

      <div
        className={`${style.paddingX} max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center z-10`}
      >
        {/* LEFT COLUMN: CODER INTRO + INTERACTIVE SYNTAX TERMINAL */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Status Chip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 font-mono text-[12px] text-mint"
          >
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            <span>{profileMeta.campus}</span>
            <span className="text-emerald-400/40">|</span>
            <span className="text-cyanHud">Citi India Intern</span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="font-mono text-sm text-secondary mb-2">
              <span className="text-mint">const</span> developer ={" "}
              <span className="text-amberSyntax">&quot;Surabhi&quot;</span>;
            </p>
            <h1 className={style.heroHeadText}>
              Hi, I&apos;m <span className="hud-text-gradient">Surabhi</span>
              <span className="text-mint terminal-cursor">_</span>
            </h1>
            <h2 className="mt-3 font-mono text-[18px] sm:text-[22px] text-cyanHud font-semibold">
              &lt;FullStackDeveloper /&gt; &amp; Data Systems Builder
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className={`${style.heroSubText} max-w-xl`}
          >
            I engineer full-stack web applications, Scala &amp; Hive data
            pipelines, and interactive 3D interfaces—turning complex problems
            into clean, production-ready code.
          </motion.p>

          {/* Interactive Mini Code Editor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="hud-panel rounded-2xl overflow-hidden max-w-xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-emerald-500/20 bg-black/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1">
                {Object.keys(CODE_TABS).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                      activeTab === tab
                        ? "bg-emerald-400/15 text-mint border border-emerald-400/40"
                        : "text-secondary hover:text-white-100"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 font-mono text-[12px] sm:text-[13px] leading-6 overflow-x-auto">
              {CODE_TABS[activeTab].map((line) => (
                <div key={line.num} className="flex gap-4 whitespace-nowrap">
                  <span className="text-emerald-500/35 select-none">
                    {line.num}
                  </span>
                  <span>
                    {line.tokens.map((tok, i) => (
                      <span key={i} className={tok.c}>
                        {tok.t}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <a
              href="#work"
              className="px-6 py-3 rounded-xl bg-mint text-primary font-mono text-sm font-bold hover:bg-emerald-300 transition-all shadow-card"
            >
              ./view_projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-emerald-400/40 bg-emerald-400/5 text-white-100 font-mono text-sm font-semibold hover:border-mint hover:bg-emerald-400/15 transition-all"
            >
              contact()
            </a>
            <a
              href={profileMeta.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-secondary hover:text-mint underline underline-offset-4 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={profileMeta.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-secondary hover:text-cyanHud underline underline-offset-4 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={profileMeta.leetcode}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-secondary hover:text-amberSyntax underline underline-offset-4 transition-colors"
            >
              LeetCode ↗
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE 3D CODER LAPTOP */}
        <div className="lg:col-span-6 relative h-[390px] sm:h-[480px] lg:h-[560px] w-full">
          <div className="absolute inset-0 hud-panel rounded-3xl overflow-hidden">
            {/* HUD Viewport Corners & Top Bar */}
            <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[11px] text-mint/85 bg-black/55 px-2.5 py-1 rounded-md border border-emerald-500/25">
                3D_WORKSTATION.scene
              </span>
              <span className="font-mono text-[11px] text-secondary bg-black/55 px-2.5 py-1 rounded-md border border-emerald-500/20">
                drag to orbit ↻
              </span>
            </div>

            <ComputersCanvas />

            <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none font-mono text-[10px] text-secondary/80">
              <span>THREE.JS // PROCEDURAL_LAPTOP</span>
              <span className="text-cyanHud">FPS: LOCKED // LIVE_IDE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden sm:flex absolute bottom-5 w-full justify-center items-center z-10">
        <a
          href="#about"
          aria-label="Scroll to About"
          className="flex flex-col items-center gap-1.5 group"
        >
          <span className="font-mono text-[10px] tracking-widest text-secondary group-hover:text-mint uppercase">
            scroll
          </span>
          <div className="w-[28px] h-[48px] rounded-2xl border-2 border-emerald-400/40 flex justify-center items-start p-1.5 group-hover:border-mint transition-colors">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-2 h-2 rounded-full bg-mint"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
