import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { style } from "../style";
import { github } from "../assets/assets";
import { projects } from "../constants";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";

const ProjectMockup = ({ previewType }) => {
  if (previewType === "clinic") {
    return (
      <div className="w-full h-full bg-[#07110d] p-4 flex flex-col justify-between font-mono text-[11px]">
        <div className="flex items-center justify-between text-secondary">
          <span className="text-mint">● MediSync // RBAC</span>
          <span className="px-2 py-0.5 rounded bg-emerald-400/10 text-mint border border-emerald-400/30">
            JWT Verified
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          {["Patient", "Doctor", "Admin"].map((role) => (
            <div
              key={role}
              className="rounded-lg bg-black/55 border border-emerald-500/20 p-2 text-center"
            >
              <div className="text-cyanHud font-semibold">{role}</div>
              <div className="text-[9px] text-secondary mt-0.5">Portal</div>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-black/60 border border-emerald-500/25 p-2.5 flex items-center justify-between">
          <div>
            <div className="text-white-100">Dr. A. Sharma · Cardiology</div>
            <div className="text-[10px] text-secondary">
              Slot: 10:30 AM · Confirmed
            </div>
          </div>
          <span className="px-2 py-1 rounded bg-mint text-primary font-bold text-[10px]">
            BOOKED
          </span>
        </div>
      </div>
    );
  }

  if (previewType === "jobs") {
    return (
      <div className="w-full h-full bg-[#07110d] p-4 flex flex-col justify-between font-mono text-[11px]">
        <div className="flex items-center gap-2 rounded-lg bg-black/60 border border-emerald-500/25 px-3 py-1.5">
          <span className="text-mint">$</span>
          <span className="text-secondary truncate">
            search --role=&quot;Full Stack&quot; --page=1
          </span>
        </div>
        <div className="space-y-2 my-2">
          {[
            { role: "Frontend Engineer", loc: "Remote · React" },
            { role: "Backend Developer", loc: "Hybrid · Node/Mongo" },
          ].map((job) => (
            <div
              key={job.role}
              className="rounded-lg bg-black/50 border border-emerald-500/20 px-3 py-2 flex items-center justify-between"
            >
              <div>
                <div className="text-white-100 font-semibold">{job.role}</div>
                <div className="text-[10px] text-secondary">{job.loc}</div>
              </div>
              <span className="text-cyanHud text-[10px]">Apply →</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-secondary">
          <span>Filters: Active</span>
          <span className="text-mint">Page 1 / 4</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#07110d] p-4 flex flex-col justify-between font-mono text-[11px]">
      <div className="flex items-center justify-between">
        <span className="text-cyanHud font-semibold">SOLOS // Market Intel</span>
        <span className="text-mint">+14.8% YoY</span>
      </div>
      <div className="flex items-end gap-2 h-20 pt-3 px-2 bg-black/50 rounded-lg border border-emerald-500/20">
        {[38, 56, 48, 72, 64, 88, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/30 to-cyanHud/85"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-secondary">
        <span>Competitor Feed: Live</span>
        <span className="text-amberSyntax">axios // REST</span>
      </div>
    </div>
  );
};

const Works = () => {
  return (
    <motion.section
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`${style.padding} max-w-7xl mx-auto z-0 relative`}
    >
      <span className="hash-span" id="work">
        &nbsp;
      </span>

      <motion.div variants={textVariant()}>
        <p className={style.sectionSubText}>04 // ./projects</p>
        <h2 className={style.sectionHeadText}>
          Selected <span className="text-mint">Work</span>
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 0.7)}
        className="mt-3 text-secondary text-[16px] max-w-3xl leading-relaxed"
      >
        Full-stack web applications and API-driven products—built with
        role-based authentication, clean UI architecture, and real backend data
        flows.
      </motion.p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((project, index) => {
          const primaryUrl = project.live_link || project.source_code_link;
          return (
            <motion.div
              key={project.slug}
              variants={fadeIn("up", "spring", index * 0.15, 0.65)}
            >
              <Tilt
                options={{ max: 14, speed: 350, scale: 1.01 }}
                className="hud-panel hud-panel-hover rounded-2xl overflow-hidden h-full flex flex-col justify-between group"
              >
                <div>
                  {/* Browser / IDE Window Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-emerald-500/20 bg-black/55">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
                    </div>
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[10px] text-secondary hover:text-mint truncate max-w-[175px] transition-colors"
                    >
                      {project.slug}.app
                    </a>
                    <button
                      type="button"
                      aria-label={`Open ${project.name} GitHub repository`}
                      onClick={() =>
                        window.open(
                          project.source_code_link,
                          "_blank",
                          "noopener,noreferrer"
                        )
                      }
                      className="w-7 h-7 rounded-full black-gradient border border-emerald-500/30 flex items-center justify-center hover:border-mint transition-colors"
                    >
                      <img
                        src={github}
                        alt="GitHub"
                        className="w-4 h-4 object-contain"
                      />
                    </button>
                  </div>

                  {/* Screenshot or Custom UI Preview */}
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-[200px] border-b border-emerald-500/15 overflow-hidden bg-black/60"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <ProjectMockup previewType={project.previewType} />
                    )}
                  </a>

                  {/* Details */}
                  <div className="p-5">
                    <div className="font-mono text-[11px] text-cyanHud bg-black/50 border border-emerald-500/20 rounded-md px-2.5 py-1 w-fit mb-3">
                      {project.endpoint}
                    </div>
                    <h3 className="text-[21px] font-bold text-white-100">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-[14px] text-secondary leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Highlights, Tags & Direct Links */}
                <div className="px-5 pb-5 pt-1 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.highlights.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/25 text-mint"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-emerald-500/15">
                    <div className="flex flex-wrap gap-2 font-mono text-[12px]">
                      {project.tags.map((tag) => (
                        <span key={tag.name} className={tag.color}>
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 shrink-0 font-mono text-xs">
                      {project.live_link && (
                        <a
                          href={project.live_link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyanHud hover:underline"
                        >
                          live ↗
                        </a>
                      )}
                      {project.secondary_link && (
                        <a
                          href={project.secondary_link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-amberSyntax hover:underline"
                        >
                          {project.secondary_link.label}
                        </a>
                      )}
                      <a
                        href={project.source_code_link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mint hover:underline"
                      >
                        github ↗
                      </a>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Works;
