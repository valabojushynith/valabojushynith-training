import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";

import Home from "./Home";
import What from "./What";
import How from "./How";
import Solutions from "./Solutions";
import Insights from "./Insights";
import Careers from "./Careers";

/* Scuderia Ferrari x software-tech theme
   Ferrari: Rosso Corsa red, Giallo Modena yellow, carbon black, racing italics,
   angled buttons, checkered-flag footer.
   Tech: blueprint grid, monospace UI labels, terminal prompt + cursor,
   code-block styling, live status dot (the green of the Italian tricolour). */
const s3Css = `
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Titillium+Web:wght@400;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

/* full-screen reset: overrides the default Vite template CSS */
html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    display: block;
    background: #050505;
}

#root {
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 0;
    text-align: left;
}

.s3-app {
    --bg-0: #050505;
    --bg-1: #140707;
    --ink: #f1f1f1;
    --title: #ffffff;
    --red: #dc0000;          /* Rosso Corsa */
    --red-hot: #ff2800;
    --red-soft: rgba(220, 0, 0, 0.22);
    --yellow: #fff200;       /* Giallo Modena */
    --glass: rgba(255, 255, 255, 0.05);
    --glass-line: rgba(255, 255, 255, 0.2);
    --header-h: 92px;
    --green: #00a651;        /* tricolour green, used for the live status dot */
    --mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    --cut: 12px;             /* corner cut for parallelogram shapes */

    position: relative;
    min-height: 100vh;
    overflow-x: hidden;
    overflow-x: clip; /* "clip" (unlike "hidden") keeps the sticky header working */
    color: var(--ink);
    font-family: 'Titillium Web', system-ui, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    background:
        radial-gradient(ellipse at 50% 0%, rgba(220, 0, 0, 0.22) 0%, rgba(220, 0, 0, 0) 60%),
        linear-gradient(to bottom, var(--bg-1), var(--bg-0));
}

.s3-app ::selection {
    background: var(--red);
    color: #fff;
}

@keyframes s3-pulse {
    from { opacity: 0.55; }
    to   { opacity: 1; }
}

/* ---------- tech: blueprint grid behind everything ---------- */
.s3-app::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image:
        linear-gradient(rgba(220, 0, 0, 0.09) 1px, transparent 1px),
        linear-gradient(90deg, rgba(220, 0, 0, 0.09) 1px, transparent 1px);
    background-size: 48px 48px;
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.25) 75%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.25) 75%, transparent 100%);
}

/* ---------- layout ---------- */
.s3-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
}

.s3-header {
    position: sticky;
    top: 0;
    z-index: 20;
    box-sizing: border-box;
    min-height: var(--header-h);
    display: flex;
    align-items: center;
    align-content: center;
    flex-wrap: wrap;
    gap: 16px 18px;
    padding: 16px clamp(16px, 5vw, 88px);
    background: transparent;
    border-bottom: 2px solid transparent;
    transition: background 0.3s, border-color 0.3s;
}

.s3-header.is-scrolled {
    background: rgba(8, 8, 8, 0.86);
    border-bottom-color: var(--red);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

/* ---------- brand: Ferrari-style shield ---------- */
.s3-brand {
    display: flex;
    align-items: center;
    gap: 14px;
}

.s3-logo {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 58px;
    height: 66px;
    padding-top: 10px;
    box-sizing: border-box;
    background: var(--yellow);
    clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%);
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px;
    font-weight: 800;
    font-style: italic;
    line-height: 1;
    color: #111;
}

/* tricolour band across the top of the shield */
.s3-logo::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 9px;
    background: linear-gradient(to right, #009246 0 33.33%, #fff 33.33% 66.66%, #ce2b37 66.66% 100%);
}

.s3-brand-name {
    margin: 0;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 19px;
    font-weight: 700;
    font-style: italic;
    letter-spacing: 0.06em;
    color: #fff;
    line-height: 1.1;
}

.s3-brand-tag {
    margin: 5px 0 0;
    font-family: var(--mono);
    font-size: 10px;
    font-weight: 500;
    line-height: 1;
    letter-spacing: 0.14em;
    color: var(--red-hot);
}

/* ---------- navigation ---------- */
.s3-nav {
    display: flex;
    align-items: center;
    margin-left: auto;
    gap: 4px;
    padding: 6px;
    border: 1px solid var(--glass-line);
    border-left: 3px solid var(--red);
    border-radius: 4px;
    background: rgba(10, 10, 10, 0.6);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow-x: auto;
    max-width: 100%;
    scrollbar-width: none;
}

.s3-nav::-webkit-scrollbar { display: none; }

.s3-nav a {
    flex: none;
    padding: 11px 22px;
    border: 0;
    clip-path: polygon(var(--cut) 0, 100% 0, calc(100% - var(--cut)) 100%, 0 100%);
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    font-family: var(--mono);
    font-weight: 500;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    white-space: nowrap;
    transition: background 0.2s, color 0.2s;
}

.s3-nav a:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
}

.s3-nav a.active {
    color: #fff;
    background: var(--red);
}

/* clip-path would hide the focus ring, so drop it while focused */
.s3-nav a:focus-visible,
.s3-btn:focus-visible,
.s3-main button:focus-visible {
    clip-path: none;
    outline: 2px solid var(--yellow);
    outline-offset: 2px;
}

/* ---------- "Talk to us" button ---------- */
.s3-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 13px 30px;
    background: var(--red);
    clip-path: polygon(var(--cut) 0, 100% 0, calc(100% - var(--cut)) 100%, 0 100%);
    color: #fff;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 18px;
    font-weight: 700;
    font-style: italic;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border: 0;
    cursor: pointer;
    transition: background 0.2s, color 0.2s, transform 0.2s;
}

.s3-btn:hover {
    background: var(--yellow);
    color: #111;
    transform: translateX(2px);
}

.s3-btn .arrow {
    font-size: 13px;
}

/* ---------- hero (used by Home) ---------- */
.s3-hero {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    margin-top: calc(-1 * var(--header-h)); /* slide up under the transparent header */
    padding: var(--header-h) clamp(16px, 3vw, 48px); /* equal top/bottom = exact vertical centre */
    min-height: 100vh;
    min-height: 100dvh;
    text-align: center;
}

.s3-hero .s3-hero-body {
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.s3-hero .s3-hero-title {
    margin: 0;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(36px, 6.4vw, 132px);
    font-weight: 800;
    font-style: italic;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    line-height: 1;
    background: linear-gradient(180deg, #ffffff 0%, #ff4a36 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
    filter: drop-shadow(0 0 26px rgba(220, 0, 0, 0.55));
}

.s3-hero .s3-hero-tagline {
    margin: 44px 0 40px;
    padding-left: 0.4em;
    font-family: var(--mono);
    font-size: clamp(12px, 1.15vw, 24px);
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--yellow);
}

.s3-hero .s3-hero-tagline::before {
    content: "> ";
    color: var(--red-hot);
}

.s3-hero .s3-hero-tagline::after {
    content: "";
    display: inline-block;
    width: 0.55em;
    height: 1.05em;
    margin-left: 0.5em;
    vertical-align: text-bottom;
    background: var(--yellow);
    animation: s3-blink 1.1s steps(1) infinite;
}

@keyframes s3-blink {
    50% { opacity: 0; }
}

.s3-hero .s3-hero-sub {
    max-width: 36em;
    margin: 0 0 44px;
    font-size: clamp(16px, 1.05vw, 22px);
    line-height: 1.8;
    color: rgba(240, 240, 240, 0.9);
}

.s3-hero .s3-scroll {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.35em;
    padding-left: 0.35em;
    color: rgba(255, 255, 255, 0.55);
}

.s3-hero .s3-scroll::after {
    content: "";
    width: 2px;
    height: 34px;
    background: linear-gradient(var(--red-hot), transparent);
    animation: s3-pulse 1.8s ease-in-out infinite alternate;
}

/* ---------- routed pages ---------- */
.s3-main {
    flex: 1;
    padding: 0 clamp(16px, 5vw, 88px);
}

.s3-main h1,
.s3-main h2,
.s3-main h3,
.s3-main h4 {
    font-family: 'Barlow Condensed', sans-serif;
    font-style: italic;
    letter-spacing: 0.02em;
    color: var(--title);
}

.s3-main p,
.s3-main li {
    max-width: 75ch;
    color: rgba(240, 240, 240, 0.88);
}

.s3-main a {
    color: #ff5a48;
}

.s3-main a:hover {
    color: var(--yellow);
}

.s3-main .s3-btn,
.s3-main .s3-btn:hover {
    color: #fff;
}

.s3-main .s3-btn:hover {
    color: #111;
}

.s3-main input,
.s3-main textarea,
.s3-main select {
    font-family: var(--mono);
    font-size: inherit;
    color: var(--ink);
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--glass-line);
    border-bottom: 2px solid var(--red);
    border-radius: 4px;
    padding: 10px 14px;
}

.s3-main input:focus,
.s3-main textarea:focus,
.s3-main select:focus {
    outline: 2px solid var(--yellow);
    outline-offset: 2px;
}

.s3-main button {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    color: #fff;
    background: var(--red);
    border: 0;
    clip-path: polygon(var(--cut) 0, 100% 0, calc(100% - var(--cut)) 100%, 0 100%);
    padding: 10px 28px;
    transition: background 0.2s, color 0.2s;
}

.s3-main button:hover {
    background: var(--yellow);
    color: #111;
}

/* tech: code styling */
.s3-main code,
.s3-main pre {
    font-family: var(--mono);
    font-size: 0.9em;
}

.s3-main code {
    padding: 2px 7px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.07);
    color: var(--yellow);
}

.s3-main pre {
    overflow-x: auto;
    padding: 18px 22px;
    border: 1px solid var(--glass-line);
    border-left: 3px solid var(--red);
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.55);
    color: #f1f1f1;
}

.s3-main pre code {
    padding: 0;
    background: none;
    color: inherit;
}

.s3-divider {
    border: 0;
    height: 2px;
    margin: 0;
    background: linear-gradient(to right, transparent, var(--red), transparent);
}

/* ---------- footer: checkered-flag edge ---------- */
.s3-footer {
    position: relative;
    padding: 76px clamp(16px, 5vw, 88px) 36px;
    background: rgba(5, 5, 5, 0.92);
    border-top: 0;
    color: rgba(235, 235, 235, 0.8);
}

.s3-footer::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 12px;
    background: conic-gradient(#f4f4f4 25%, #0a0a0a 0 50%, #f4f4f4 0 75%, #0a0a0a 0) 0 0 / 12px 12px;
    border-bottom: 3px solid var(--red);
}

.s3-footer-top {
    display: grid;
    grid-template-columns: minmax(260px, 1.7fr) repeat(4, minmax(120px, 1fr));
    gap: 40px 32px;
    padding-bottom: 44px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.s3-footer-about {
    margin: 22px 0 28px;
    max-width: 36ch;
    font-size: 14px;
    line-height: 1.7;
    color: rgba(220, 220, 220, 0.75);
}

.s3-btn.lg {
    padding: 18px 38px;
    font-size: 22px;
}

.s3-footer-col h4 {
    margin: 8px 0 22px;
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--yellow);
}

.s3-footer-col h4::before {
    content: "// ";
    color: var(--red-hot);
}

.s3-footer-col ul {
    display: grid;
    gap: 14px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.s3-footer-col a,
.s3-footer-col li > span {
    font-size: 16px;
    color: rgba(240, 240, 240, 0.85);
    text-decoration: none;
    transition: color 0.2s;
}

.s3-footer-col a:hover {
    color: var(--red-hot);
}

.s3-footer-bottom {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-top: 28px;
    font-size: 13px;
    color: rgba(215, 215, 215, 0.7);
}

.s3-footer-bottom p {
    margin: 0;
    font-family: var(--mono);
    font-size: 12px;
}

.s3-footer-bottom p::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 10px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 8px var(--green);
    animation: s3-pulse 1.6s ease-in-out infinite alternate;
}

.s3-legal {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 26px;
}

.s3-legal a {
    color: inherit;
    text-decoration: none;
}

.s3-legal a:hover {
    color: var(--yellow);
}

.s3-legal a.underline {
    text-decoration: underline;
    text-underline-offset: 3px;
}

@media (max-width: 1400px) {
    .s3-nav a { padding: 11px 16px; font-size: 12px; }
}

@media (max-width: 1240px) {
    .s3-app { --header-h: 170px; } /* header wraps onto two rows */
    .s3-hero { padding-bottom: 90px; }
}

@media (max-width: 720px) {
    .s3-app { --header-h: 230px; }
    .s3-hero .s3-hero-tagline { letter-spacing: 0.14em; padding-left: 0.2em; }
}

@media (max-width: 1000px) {
    .s3-footer-top   { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .s3-footer-brand { grid-column: 1 / -1; }
}

@media (prefers-reduced-motion: reduce) {
    .s3-hero .s3-scroll::after,
    .s3-hero .s3-hero-tagline::after,
    .s3-footer-bottom p::before { animation: none; }
    .s3-btn:hover { transform: none; }
}
`;

/* Footer content. Paths starting with "/" are router links; others are plain anchors (replace the # placeholders). */
const footerCols = [
    {
        title: "Company",
        links: [
            { label: "About us", to: "#about" },
            { label: "Solutions", to: "/solutions" },
            { label: "Insights", to: "/insights" },
            { label: "Contact", to: "#contact" },
        ],
    },
    {
        title: "Build",
        links: [
            { label: "What we build", to: "/what" },
            { label: "How we build", to: "/how" },
            { label: "Technologies", to: "#technologies" },
        ],
    },
    {
        title: "Careers",
        links: [
            { label: "Open positions", to: "/careers" },
            { label: "Training programme", to: "/careers" },
            { label: "Apply as trainee", to: "/careers" },
        ],
    },
];

const legalLinks = [
    { label: "Privacy Policy", to: "#privacy" },
    { label: "Terms of Use", to: "#terms" },
    { label: "Cookie Policy", to: "#cookies" },
    { label: "Disclaimer", to: "#disclaimer" },
];

const FooterLink = ({ to, children }) =>
    to.startsWith("/") ? <Link to={to}>{children}</Link> : <a href={to}>{children}</a>;

const App = () => {
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    // start every page at the top (important now that the footer has links)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <style>{s3Css}</style>

            <div className="s3-app">
                <div className="s3-content">
                    <header className={"s3-header" + (scrolled ? " is-scrolled" : "")}>
                        <div className="s3-brand">
                            <div className="s3-logo">S3</div>
                            <div>
                                <p className="s3-brand-name">S3 DATACOM SOLUTIONS</p>
                                <p className="s3-brand-tag">CONNECT · INTEGRATE · TRANSFORM</p>
                            </div>
                        </div>

                        <nav className="s3-nav">
                            <NavLink to="/" end>Home</NavLink>
                            <NavLink to="/what">What we build</NavLink>
                            <NavLink to="/how">How we build</NavLink>
                            <NavLink to="/solutions">Solutions</NavLink>
                            <NavLink to="/insights">Insights</NavLink>
                            <NavLink to="/careers">Careers</NavLink>
                        </nav>

                        <a className="s3-btn" href="#contact">
                            Talk to us <span className="arrow">↗</span>
                        </a>
                    </header>

                    <main className="s3-main">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/what" element={<What />} />
                            <Route path="/how/*" element={<How />} />
                            <Route path="/solutions" element={<Solutions />} />
                            <Route path="/insights" element={<Insights />} />
                            <Route path="/careers" element={<Careers />} />
                        </Routes>
                    </main>

                    <footer className="s3-footer">
                        <div className="s3-footer-top">
                            <div className="s3-footer-brand">
                                <div className="s3-brand">
                                    <div className="s3-logo">S3</div>
                                    <div>
                                        <p className="s3-brand-name">S3 DATACOM SOLUTIONS</p>
                                        <p className="s3-brand-tag">CONNECT · INTEGRATE · TRANSFORM</p>
                                    </div>
                                </div>

                                <p className="s3-footer-about">
                                    AI-driven applications that simplify everyday life and help local
                                    businesses thrive. Built in Hyderabad, India.
                                </p>

                                <a className="s3-btn lg" href="#contact">
                                    Talk to us <span className="arrow">↗</span>
                                </a>
                            </div>

                            {footerCols.map((col) => (
                                <nav className="s3-footer-col" key={col.title} aria-label={col.title}>
                                    <h4>{col.title}</h4>
                                    <ul>
                                        {col.links.map((l) => (
                                            <li key={l.label}>
                                                <FooterLink to={l.to}>{l.label}</FooterLink>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            ))}

                            <div className="s3-footer-col">
                                <h4>Reach us</h4>
                                <ul>
                                    <li><span>Hyderabad, India</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="s3-footer-bottom">
                            <p>© {new Date().getFullYear()} S3 Datacom Solutions. All rights reserved.</p>
                            <div className="s3-legal">
                                {legalLinks.map((l) => (
                                    <a key={l.label} href={l.to}>{l.label}</a>
                                ))}
                                <a className="underline" href="#cookie-settings">Cookie settings</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
};

export default App;