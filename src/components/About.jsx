import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { style } from "../style";
import { services } from "../constants";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";

const About = () => {
  return (
    <motion.section
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`${style.padding} max-w-7xl mx-auto z-0 relative`}
    >
      <span className="hash-span" id="about">
        &nbsp;
      </span>

      <motion.div variants={textVariant()}>
        <p className={style.sectionSubText}>01 // Introduction</p>
        <h2 className={style.sectionHeadText}>
          About <span className="text-mint">Me</span>
        </h2>
      </motion.div>

      {/* Bento Grid: Code Editor Bio + Telemetry Stats */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* IDE Bio Window */}
        <motion.div
          variants={fadeIn("right", "tween", 0.1, 0.7)}
          className="lg:col-span-8 hud-panel rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-emerald-500/20 bg-black/45">
            <div className="flex items-center gap-2 font-mono text-xs text-mint">
              <span className="w-2 h-2 rounded-full bg-mint" />
              <span>about_surabhi.md</span>
            </div>
            <span className="font-mono text-[11px] text-secondary">
              UTF-8 // TypeScript &amp; Scala
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-4 text-secondary text-[16px] leading-[1.75]">
            <p className="font-mono text-xs text-mint/80">
              {"/** @summary ECE Undergrad @ NIT Trichy -> Software & Data Engineer */"}
            </p>
            <p className="text-white-100/90">
              I&apos;m an Electronics and Communication Engineering
              undergraduate at <span className="text-mint font-medium">NIT Trichy</span> with a strong focus on software development. I started coding in my first year and have been building full-stack web applications and exploring scalable systems ever since.
            </p>
            <p>
              My experience spans frontend and backend engineering with{" "}
              <span className="font-mono text-cyanHud text-[14px]">
                React, TypeScript, Node.js, Express, MongoDB
              </span>
              , alongside{" "}
              <span className="font-mono text-mint text-[14px]">
                Scala &amp; Apache Hive
              </span>{" "}
              data validation utilities developed during my internship at{" "}
              <span className="text-white-100 font-medium">Citi India</span>.
            </p>
            <p>
              I enjoy turning ideas into functional, reliable products with
              clean interfaces and thoughtful system architecture.
            </p>
          </div>
        </motion.div>

        {/* System Telemetry / Quick Specs */}
        <motion.div
          variants={fadeIn("left", "tween", 0.15, 0.7)}
          className="lg:col-span-4 hud-panel rounded-2xl p-6 flex flex-col justify-between gap-5"
        >
          <div>
            <p className="font-mono text-xs text-cyanHud uppercase tracking-widest mb-4">
              {"// system.specs"}
            </p>
            <div className="space-y-3 font-mono text-[13px]">
              <div className="flex justify-between items-center py-2 border-b border-emerald-500/15">
                <span className="text-secondary">institute</span>
                <span className="text-white-100 font-semibold">NIT Trichy</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-emerald-500/15">
                <span className="text-secondary">major</span>
                <span className="text-mint">ECE</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-emerald-500/15">
                <span className="text-secondary">internship</span>
                <span className="text-cyanHud">Citi India</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-emerald-500/15">
                <span className="text-secondary">primary_stack</span>
                <span className="text-white-100">MERN + Scala</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-secondary">status</span>
                <span className="text-mint flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
                  shipping
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-black/50 border border-emerald-500/20 p-3.5 font-mono text-[12px] text-secondary">
            <span className="text-mint">$</span> echo &quot;clean UI + solid backend&quot;
          </div>
        </motion.div>
      </div>

      {/* 3 Focus Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Tilt
            key={service.title}
            options={{ max: 18, speed: 400, scale: 1.02 }}
            className="w-full"
          >
            <motion.div
              variants={fadeIn("up", "spring", 0.15 * index, 0.65)}
              className="hud-panel hud-panel-hover rounded-2xl p-6 h-full flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-400/10 border border-emerald-400/25 text-mint">
                  {service.file}
                </span>
                <div className="w-12 h-12 rounded-xl bg-black/50 border border-emerald-500/20 flex items-center justify-center p-2.5">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-white-100 font-bold text-[20px]">
                  {service.title}
                </h3>
                <p className="mt-2 text-secondary text-[14px] leading-relaxed">
                  {service.summary}
                </p>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </motion.section>
  );
};

export default About;
