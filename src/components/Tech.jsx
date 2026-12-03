import { useState } from "react";
import { motion } from "framer-motion";
import { technologies } from "../constants";
import { style } from "../style";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";
import { TechOrbitCanvas } from "./canvas";

const CATEGORIES = ["All", "Frontend", "Backend", "Data & Tools"];

const Tech = () => {
  const [category, setCategory] = useState("All");
  const [activeTech, setActiveTech] = useState(technologies[0]);

  const filteredTechs =
    category === "All"
      ? technologies
      : technologies.filter((t) => t.category === category);

  return (
    <motion.section
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`${style.padding} max-w-7xl mx-auto z-0 relative`}
    >
      <span className="hash-span" id="stack">
        &nbsp;
      </span>

      <motion.div variants={textVariant()}>
        <p className={style.sectionSubText}>03 // package.json</p>
        <h2 className={style.sectionHeadText}>
          Tech <span className="text-mint">Stack</span>
        </h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-relaxed">
          Click or orbit any node in the 3D constellation—or filter below to
          inspect the tools I use across full-stack apps and data pipelines.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Filter Tabs + Skill Grid + Syntax Preview */}
        <motion.div
          variants={fadeIn("right", "tween", 0.1, 0.7)}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs border transition-all ${
                  category === cat
                    ? "bg-mint text-primary border-mint font-bold"
                    : "bg-tertiary/80 text-secondary border-emerald-500/20 hover:text-white-100 hover:border-emerald-400/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skill Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredTechs.map((tech) => {
              const isSelected = activeTech?.name === tech.name;
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  onMouseEnter={() => setActiveTech(tech)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "bg-emerald-400/15 border-mint shadow-card"
                      : "hud-panel border-emerald-500/20 hover:border-emerald-400/50"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-black/50 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-white-100 truncate">
                      {tech.name}
                    </p>
                    <p className="font-mono text-[10px] text-secondary truncate">
                      {tech.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Syntax Inspector */}
          {activeTech && (
            <div className="hud-panel rounded-xl p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-secondary mb-2">
                <span className="text-mint">
                  {`// syntax_preview :: ${activeTech.name}`}
                </span>
                <span>{activeTech.category}</span>
              </div>
              <code className="block text-cyanHud bg-black/55 px-3 py-2.5 rounded-lg border border-emerald-500/20 overflow-x-auto">
                {activeTech.snippet}
              </code>
            </div>
          )}
        </motion.div>

        {/* Right: Single Unified 3D Tech Constellation */}
        <motion.div
          variants={fadeIn("left", "tween", 0.15, 0.7)}
          className="lg:col-span-6 h-[380px] sm:h-[430px] hud-panel rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-3 left-4 right-4 z-10 flex justify-between pointer-events-none font-mono text-[11px]">
            <span className="text-mint bg-black/60 px-2.5 py-1 rounded-md border border-emerald-500/25">
              3D_STACK_CORE
            </span>
            <span className="text-secondary bg-black/60 px-2.5 py-1 rounded-md border border-emerald-500/20">
              click node / drag ↻
            </span>
          </div>

          <TechOrbitCanvas
            technologies={technologies}
            activeTech={activeTech}
            onSelect={setActiveTech}
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Tech;
