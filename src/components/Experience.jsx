import { useState } from "react";
import { motion } from "framer-motion";
import { experiences } from "../constants";
import { style } from "../style";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";

const Experience = () => {
  const [certPreviewUrl, setCertPreviewUrl] = useState(null);

  return (
    <>
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className={`${style.padding} max-w-7xl mx-auto z-0 relative`}
      >
        <span className="hash-span" id="experience">
          &nbsp;
        </span>

        <motion.div variants={textVariant()}>
          <p className={style.sectionSubText}>02 // git log --career</p>
          <h2 className={style.sectionHeadText}>
            Professional <span className="text-mint">Experience</span>
          </h2>
        </motion.div>

        <div className="mt-12 relative pl-6 sm:pl-10 border-l border-emerald-500/30 space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company_name}-${index}`}
              variants={fadeIn("up", "spring", 0.15 * index, 0.7)}
              className="relative hud-panel hud-panel-hover rounded-2xl overflow-hidden"
            >
              {/* Timeline Commit Node */}
              <div className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full bg-primary border-2 border-mint shadow-[0_0_12px_#34d399]" />

              {/* Terminal Commit Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-emerald-500/20 bg-black/50 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-mint">commit {experience.commitHash}</span>
                  <span className="text-secondary">
                    branch:{" "}
                    <span className="text-cyanHud">{experience.branch}</span>
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-400/10 border border-emerald-400/30 text-mint">
                  {experience.date}
                </span>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Role & Bullet Points */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center p-2 border border-emerald-400/30 shrink-0"
                        style={{ background: experience.iconBg }}
                      >
                        <img
                          src={experience.icon}
                          alt={experience.company_name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-white-100 text-[22px] sm:text-[26px] font-bold">
                          {experience.title}
                        </h3>
                        <p className="font-mono text-mint text-[14px]">
                          @ {experience.company_name}
                        </p>
                      </div>
                    </div>

                    {experience.certificateUrl && (
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setCertPreviewUrl(experience.certificateUrl)
                          }
                          className="px-3.5 py-2 rounded-lg bg-emerald-400/15 border border-emerald-400/40 text-mint hover:bg-emerald-400/25 transition-colors"
                        >
                          preview_certificate()
                        </button>
                        <a
                          href={experience.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyanHud hover:bg-cyan-400/20 transition-colors"
                        >
                          PDF ↗
                        </a>
                      </div>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {experience.points.map((point, pIndex) => (
                      <li
                        key={`exp-point-${pIndex}`}
                        className="flex items-start gap-3 text-secondary text-[15px] leading-relaxed"
                      >
                        <span className="font-mono text-mint mt-0.5">&gt;</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.stack.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-400/10 border border-emerald-400/25 text-cyanHud"
                      >
                        #{item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Syntax Code Snippet Panel */}
                <div className="lg:col-span-5 rounded-xl bg-black/65 border border-emerald-500/20 overflow-hidden">
                  <div className="px-4 py-2 border-b border-emerald-500/15 bg-black/40 font-mono text-[11px] text-secondary flex justify-between">
                    <span>validator.scala</span>
                    <span className="text-mint">AutoSys Ready</span>
                  </div>
                  <pre className="p-4 font-mono text-[12px] leading-6 text-white-100/90 overflow-x-auto">
                    {experience.codePreview.map((line, lIdx) => (
                      <div key={lIdx} className="flex gap-3">
                        <span className="text-emerald-500/35 select-none">
                          0{lIdx + 1}
                        </span>
                        <code className="text-cyanHud">{line}</code>
                      </div>
                    ))}
                  </pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* HUD Certificate Modal */}
      {certPreviewUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCertPreviewUrl(null)}
        >
          <div
            className="w-full max-w-4xl h-[82vh] hud-panel rounded-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-emerald-500/20 bg-black/60 font-mono text-xs">
              <span className="text-mint">
                citi-certificate.pdf // Verified Credential
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={certPreviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyanHud hover:underline"
                >
                  open full tab ↗
                </a>
                <button
                  type="button"
                  onClick={() => setCertPreviewUrl(null)}
                  className="px-2.5 py-1 rounded border border-emerald-500/30 text-secondary hover:text-white-100"
                >
                  ESC
                </button>
              </div>
            </div>
            <iframe
              src={certPreviewUrl}
              title="Citi India Internship Certificate"
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Experience;
