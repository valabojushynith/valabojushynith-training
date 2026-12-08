import React from "react";
import { NavLink, Routes, Route } from "react-router-dom";

import Listen from "./Listen";
import Imagine from "./Imagine";
import Build from "./Build";
import Prove from "./Prove";
import Launch from "./Launch";
import Evolve from "./Evolve";

const howCss = `
.how-page {
    padding: 44px 0 90px;
}

/* ---------- heading + intro ---------- */
.how-page .how-intro h1 {
    margin: 0;
    max-width: 16em;
    font-family: 'Manrope', system-ui, sans-serif;
    font-size: clamp(34px, 4.6vw, 66px);
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.035em;
    color: #fff;
    text-shadow: 0 0 40px rgba(120, 180, 255, 0.22);
}

.how-page .how-intro p {
    margin: 24px 0 0;
    max-width: 56ch;
    font-size: clamp(17px, 1.5vw, 21px);
    line-height: 1.7;
    color: rgba(215, 229, 255, 0.82);
}

/* ---------- stage tabs (the active one is highlighted) ---------- */
.how-page .how-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 44px 0 18px;
}

.how-page .how-tabs a {
    padding: 10px 18px;
    border-radius: 999px;
    border: 1px solid rgba(130, 175, 255, 0.3);
    background: rgba(20, 50, 100, 0.35);
    font-family: 'Fira Code', monospace;
    font-size: 15px;
    letter-spacing: 0.06em;
    text-decoration: none;
    color: #9fc4ff;
    transition: background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.how-page .how-tabs a:hover {
    background: rgba(60, 110, 190, 0.45);
    color: #fff;
}

/* NavLink adds the "active" class to the stage you are on */
.how-page .how-tabs a.active,
.how-page .how-tabs a.active:hover {
    background: #bfe0ff;
    border-color: #bfe0ff;
    color: #06182e;
    font-weight: 500;
    box-shadow: 0 0 22px rgba(150, 200, 255, 0.45);
}

.how-page .how-tabs a:focus-visible {
    outline: 2px solid #7fc0ff;
    outline-offset: 2px;
}

/* ---------- stage content (Listen, Imagine, Build ... render in here) ---------- */
.how-page .how-stage {
    padding: 36px;
    border-radius: 24px;
    border: 1px solid rgba(130, 175, 255, 0.28);
    background: linear-gradient(150deg, rgba(22, 64, 120, 0.55) 0%, rgba(6, 24, 50, 0.7) 100%);
}

.how-page .how-stage h4 {
    margin: 0 0 18px;
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #a9c8ff;
}

.how-page .how-stage h1 {
    margin: 0 0 18px;
    font-family: 'Manrope', system-ui, sans-serif;
    font-size: 38px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #fff;
}

.how-page .how-stage p {
    margin: 0;
    max-width: 62ch;
    font-size: 19px;
    line-height: 1.7;
    color: rgba(215, 229, 255, 0.82);
}

@media (max-width: 520px) {
    .how-page .how-stage { padding: 24px; }
}

@media (prefers-reduced-motion: reduce) {
    .how-page .how-tabs a { transition: none; }
}
`;

const How = () => {
    return (
        <>
            <style>{howCss}</style>

            <section className="how-page">
                <div className="how-intro">
                    <h1>From a real problem to a product people use.</h1>

                    <p>
                        Every S3 product follows the same path.
                        The dial turns one notch at a time.
                    </p>
                </div>

                <nav className="how-tabs">
                    <NavLink to="/how" end>01 Listen</NavLink>
                    <NavLink to="/how/imagine" end>02 Imagine</NavLink>
                    <NavLink to="/how/build" end>03 Build</NavLink>
                    <NavLink to="/how/prove" end>04 Prove</NavLink>
                    <NavLink to="/how/launch" end>05 Launch</NavLink>
                    <NavLink to="/how/evolve" end>06 Evolve</NavLink>
                </nav>

                <div className="how-stage">
                    <Routes>
                        <Route index element={<Listen />} />
                        <Route path="imagine" element={<Imagine />} />
                        <Route path="build" element={<Build />} />
                        <Route path="prove" element={<Prove />} />
                        <Route path="launch" element={<Launch />} />
                        <Route path="evolve" element={<Evolve />} />
                    </Routes>
                </div>
            </section>
        </>
    );
};

export default How;