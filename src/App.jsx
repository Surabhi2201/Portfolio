import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { profileMeta } from "./constants";

function App() {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary hud-grid-bg min-h-screen">
        <div className="hud-radial-glow">
          <Navbar />
          <Hero />
        </div>

        <About />
        <Experience />
        <Tech />
        <Works />

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>

        <footer className="border-t border-emerald-500/15 bg-black/50 py-6 px-5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-secondary">
            <span>
              ~/surabhi.dev <span className="text-mint">{"//"}</span> Built with React,
              Three.js &amp; Tailwind
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={profileMeta.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-mint transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={profileMeta.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyanHud transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href={profileMeta.leetcode}
                target="_blank"
                rel="noreferrer"
                className="hover:text-amberSyntax transition-colors"
              >
                LeetCode ↗
              </a>
              <a
                href={`mailto:${profileMeta.email}`}
                className="hover:text-mint transition-colors"
              >
                {profileMeta.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
