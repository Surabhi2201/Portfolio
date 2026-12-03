import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { style } from "../style";
import { navLinks, profileMeta } from "../constants";
import { logo, menu, close } from "../assets/assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpTo = (id, title) => {
    setActive(title);
    setToggle(false);
    setCmdOpen(false);
    setQuery("");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(profileMeta.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const commands = [
    ...navLinks.map((l) => ({
      label: `cd ~/${l.id}`,
      hint: `Jump to ${l.title}`,
      action: () => jumpTo(l.id, l.title),
    })),
    {
      label: "open github.com/Surabhi2201",
      hint: "External link",
      action: () => {
        window.open(profileMeta.github, "_blank", "noopener,noreferrer");
        setCmdOpen(false);
      },
    },
    {
      label: "open linkedin/surabhi-waghmare",
      hint: "External link",
      action: () => {
        window.open(profileMeta.linkedin, "_blank", "noopener,noreferrer");
        setCmdOpen(false);
      },
    },
    {
      label: "open leetcode.com/u/Surabhi-2219",
      hint: "External link",
      action: () => {
        window.open(profileMeta.leetcode, "_blank", "noopener,noreferrer");
        setCmdOpen(false);
      },
    },
    {
      label: copied ? "copied email!" : `copy ${profileMeta.email}`,
      hint: "Clipboard",
      action: copyEmail,
    },
  ].filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <nav
        className={`${style.paddingX} w-full flex items-center py-3.5 fixed top-0 z-30 bg-[#060A08]/85 backdrop-blur-md border-b border-emerald-500/15`}
      >
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => {
              setActive("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
              <img src={logo} alt="Surabhi logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-mono text-[14px] font-bold text-white-100 tracking-tight">
                ~/surabhi<span className="text-mint">.dev</span>
              </span>
              <span className="font-mono text-[10px] text-secondary hidden xs:block">
                ECE @ NIT Trichy
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <ul className="list-none flex flex-row gap-6">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`font-mono text-[13px] transition-colors cursor-pointer ${
                    active === link.title
                      ? "text-mint"
                      : "text-secondary hover:text-white-100"
                  }`}
                  onClick={() => setActive(link.title)}
                >
                  <a href={`#${link.id}`} className="flex items-center gap-1.5">
                    <span className="text-mint/70 text-[11px]">{link.index}.</span>
                    <span>{link.title}</span>
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/5 hover:border-emerald-400/60 hover:bg-emerald-500/10 transition-all font-mono text-[12px] text-secondary hover:text-white-100"
              title="Open Command Palette (Ctrl+K)"
            >
              <span className="text-mint">&gt;_</span>
              <span>cmd</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-black/50 border border-emerald-500/20 text-mint">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="px-2.5 py-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 font-mono text-[11px] text-mint"
            >
              &gt;_
            </button>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setToggle(!toggle)}
              className="p-1.5 rounded-md border border-emerald-500/20 bg-tertiary"
            >
              <img
                src={toggle ? close : menu}
                alt="menu"
                className="h-5 w-5 object-contain"
              />
            </button>
          </div>
        </div>

        {toggle && (
          <div className="md:hidden absolute top-[66px] right-4 left-4 hud-panel rounded-xl p-5 z-30">
            <ul className="list-none flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => {
                      setActive(link.title);
                      setToggle(false);
                    }}
                    className={`flex items-center gap-2 font-mono text-[14px] py-1.5 ${
                      active === link.title ? "text-mint" : "text-secondary"
                    }`}
                  >
                    <span className="text-mint/70">{link.index}.</span>
                    <span>{link.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Command Palette Modal */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg hud-panel rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-emerald-500/20">
              <span className="font-mono text-mint text-sm">&gt;_</span>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or section (about, work, contact)..."
                className="w-full bg-transparent text-sm font-mono text-white-100 placeholder:text-secondary outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="font-mono text-[11px] px-2 py-0.5 rounded border border-emerald-500/25 text-secondary hover:text-white-100"
              >
                ESC
              </button>
            </div>
            <div className="p-2 max-h-72 overflow-y-auto flex flex-col gap-1">
              {commands.length === 0 ? (
                <p className="font-mono text-xs text-secondary p-3">
                  No matching command found.
                </p>
              ) : (
                commands.map((cmd) => (
                  <button
                    key={cmd.label}
                    type="button"
                    onClick={cmd.action}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-emerald-500/10 text-left transition-colors group"
                  >
                    <span className="font-mono text-xs text-white-100 group-hover:text-mint">
                      {cmd.label}
                    </span>
                    <span className="font-mono text-[11px] text-secondary">
                      {cmd.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
