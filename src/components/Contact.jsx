import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { style } from "../style";
import { profileMeta } from "../constants";
import { EarthCanvas } from "./canvas";
import { slideIn, staggerContainer } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profileMeta.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        text: "400 Bad Request // Please fill in name, email, and message.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    emailjs
      .send(
        "service_qyol3p6",
        "template_pdiq6t5",
        {
          from_name: form.name,
          to_name: "Surabhi",
          from_email: form.email,
          form_email: form.email,
          reply_to: form.email,
          to_email: profileMeta.email,
          message: form.message,
        },
        {
          publicKey: "Ufs0XxIJwQ7wWKdCY",
        }
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: "success",
            text: "200 OK // Transmission received! I will get back to you soon.",
          });
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error("EmailJS send failed:", error);
          const detail = error?.text || error?.message || "Service rejected request";
          setStatus({
            type: "error",
            text: `Delivery failed (${detail}). Use Gmail or email directly below.`,
            showFallback: true,
          });
        }
      );
  };

  return (
    <motion.section
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`${style.padding} max-w-7xl mx-auto z-0 relative`}
    >
      <span className="hash-span" id="contact">
        &nbsp;
      </span>

      <div className="xl:mt-4 flex flex-col-reverse xl:flex-row gap-8 overflow-hidden">
        {/* Left: Terminal Contact Form */}
        <motion.div
          variants={slideIn("left", "tween", 0.15, 0.7)}
          className="flex-[1] hud-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-500/20">
            <div>
              <p className={style.sectionSubText}>05 // POST /api/contact</p>
              <h3 className={style.sectionHeadText}>
                Let&apos;s <span className="text-mint">Connect</span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profileMeta.email}`}
                className="font-mono text-xs px-3 py-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-mint hover:bg-emerald-400/20 transition-colors"
              >
                {profileMeta.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono text-xs px-2.5 py-1.5 rounded-lg border border-emerald-500/25 bg-black/50 text-secondary hover:text-white-100 transition-colors"
              >
                {copied ? "✓ copied" : "copy"}
              </button>
              <a
                href={profileMeta.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs px-2.5 py-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyanHud hover:bg-cyan-400/20 transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={profileMeta.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs px-2.5 py-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-mint hover:bg-emerald-400/20 transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href={profileMeta.leetcode}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs px-2.5 py-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 text-amberSyntax hover:bg-amber-400/20 transition-colors"
              >
                LeetCode ↗
              </a>
            </div>
          </div>

          <p className="mt-4 text-secondary text-[15px] leading-relaxed max-w-xl">
            Have an internship/software engineering opportunity, project idea,
            or collaboration in mind? Dispatch a message below.
          </p>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col gap-5"
          >
            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs text-mint">
                const senderName =
              </span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="bg-black/55 py-3.5 px-4 placeholder:text-secondary/70 text-white-100 font-mono text-sm rounded-xl outline-none border border-emerald-500/20 focus:border-mint transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs text-mint">
                const senderEmail =
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@domain.com"
                className="bg-black/55 py-3.5 px-4 placeholder:text-secondary/70 text-white-100 font-mono text-sm rounded-xl outline-none border border-emerald-500/20 focus:border-mint transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs text-mint">
                const payload =
              </span>
              <textarea
                rows="5"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="bg-black/55 py-3.5 px-4 placeholder:text-secondary/70 text-white-100 font-mono text-sm rounded-xl outline-none border border-emerald-500/20 focus:border-mint transition-colors resize-none"
              />
            </label>

            {status && (
              <div
                className={`font-mono text-xs px-4 py-3 rounded-xl border space-y-2 ${
                  status.type === "success"
                    ? "bg-emerald-400/10 border-mint/40 text-mint"
                    : "bg-rose-500/10 border-rose-400/40 text-rose-300"
                }`}
              >
                <p>{status.text}</p>
                {status.showFallback && (
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        profileMeta.email
                      )}&su=${encodeURIComponent(
                        `Portfolio Contact from ${form.name || "Visitor"}`
                      )}&body=${encodeURIComponent(
                        `${form.message}\n\nReply to: ${form.email}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-cyanHud hover:text-white-100"
                    >
                      Open in Gmail ↗
                    </a>
                    <a
                      href={`mailto:${profileMeta.email}?subject=${encodeURIComponent(
                        `Portfolio Contact from ${form.name || "Visitor"}`
                      )}&body=${encodeURIComponent(form.message)}`}
                      className="underline text-mint hover:text-white-100"
                    >
                      Open Mail App ↗
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-mint py-3 px-7 w-fit text-primary font-mono text-sm font-bold rounded-xl hover:bg-emerald-300 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-card"
            >
              {loading ? "transmitting..." : "send_message() →"}
            </button>
          </form>
        </motion.div>

        {/* Right: 3D Earth Telemetry Radar */}
        <motion.div
          variants={slideIn("right", "tween", 0.15, 0.7)}
          className="xl:flex-1 h-[360px] md:h-[460px] xl:h-auto min-h-[420px] hud-panel rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-md bg-black/60 border border-emerald-500/25 text-mint">
              SAT_UPLINK // EARTH_3D
            </span>
            <span className="px-2.5 py-1 rounded-md bg-black/60 border border-emerald-500/20 text-cyanHud">
              10.76° N, 78.81° E
            </span>
          </div>

          <EarthCanvas />

          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none font-mono text-[11px] text-secondary">
            <span>NIT TRICHY // IN</span>
            <span className="text-mint">drag to rotate ↻</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
