import React from "react";

const whatCss = `
.what-page {
    padding: 44px 0 90px;
}

/* ---------- main content (left as plain text) ---------- */
.what-page .what-eyebrow {
    margin: 0 0 28px;
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #a9c8ff;
}

.what-page .what-intro h1 {
    margin: 0;
    max-width: 14em;
    font-family: 'Manrope', system-ui, sans-serif;
    font-size: clamp(38px, 5.2vw, 76px);
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.035em;
    color: #fff;
    text-shadow: 0 0 40px rgba(120, 180, 255, 0.22);
}

.what-page .what-intro p {
    margin: 28px 0 0;
    max-width: 62ch;
    font-size: clamp(17px, 1.5vw, 21px);
    line-height: 1.7;
    color: rgba(215, 229, 255, 0.82);
}

/* ---------- boxes: 3 columns x 2 rows ---------- */
.what-page .what-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 64px;
    counter-reset: card 0; /* first box shows as 01 / 06 */
}

.what-page .what-card {
    padding: 32px;
    border-radius: 24px;
    border: 1px solid rgba(130, 175, 255, 0.26);
    background: linear-gradient(150deg, rgba(22, 64, 120, 0.55) 0%, rgba(6, 24, 50, 0.7) 100%);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
    transition: border-color 0.25s, transform 0.25s;
}

.what-page .what-card:hover {
    border-color: rgba(150, 200, 255, 0.55);
    transform: translateY(-3px);
}

.what-page .what-card::before {
    counter-increment: card;
    content: "0" counter(card) " / 06";
    display: block;
    margin-bottom: 22px;
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    letter-spacing: 0.18em;
    color: #9fc4ff;
}

.what-page .what-card h4 {
    margin: 0 0 14px;
    font-family: 'Manrope', system-ui, sans-serif;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #fff;
}

.what-page .what-card p {
    margin: 0;
    max-width: none;
    font-size: 17px;
    line-height: 1.65;
    color: rgba(215, 229, 255, 0.78);
}

@media (max-width: 1000px) {
    .what-page .what-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 640px) {
    .what-page .what-grid { grid-template-columns: 1fr; }
    .what-page .what-card { padding: 24px; }
}

@media (prefers-reduced-motion: reduce) {
    .what-page .what-card { transition: none; }
    .what-page .what-card:hover { transform: none; }
}
`;

const What = () => {
    return (
        <>
            <style>{whatCss}</style>

            <section className="what-page">
                {/* main content */}
                <div className="what-intro">
                    <h4 className="what-eyebrow">WHAT WE BUILD . SIX COMMITMENTS</h4>
                    <h1>Technology that
                        brings people and
                        business closer</h1>
                    <p>S3 Datacom Solutions builds its own AI-driven applications that simplify
                        everyday life for citizens and give independent businesses the digital
                        strength once reserved for large enterprises. Each product narrows the
                        gap between communities, consumers and the establishments that serve them.</p>
                </div>

                {/* boxes: 3 columns x 2 rows */}
                <div className="what-grid">
                    <div className="what-card">
                        <h4>Everyday life, simplified</h4>
                        <p>AI-native applications that take the friction out of what
                            people do every day: finding, comparing, deciding and
                            getting things done in fewer steps.</p>
                    </div>

                    <div className="what-card">
                        <h4>Vendors, empowered</h4>
                        <p>A digital front door for independent businesses, with
                            intelligent tools that give a neighbourhood shop the
                            reach, insight and automation large enterprises take for
                            granted.</p>
                    </div>

                    <div className="what-card">
                        <h4>Communities, connected</h4>
                        <p>Platforms that close the gap between citizens, consumers
                            and the local businesses around them, built on verified
                            identities and earned trust.</p>
                    </div>

                    <div className="what-card">
                        <h4>Commerce, reimagined</h4>
                        <p>Marketplaces for high-trust sectors, where the right
                            match between a buyer and a seller, or a person and
                            an opportunity, changes everything.</p>
                    </div>

                    <div className="what-card">
                        <h4>AI in every layer</h4>
                        <p>Every product is designed AI-first: understanding what
                            people mean, recommending what fits, automating the
                            routine and flagging what looks wrong.</p>
                    </div>

                    <div className="what-card">
                        <h4>Built for India’s scale</h4>
                        <p>Engineered in Hyderabad for a country of many cities,
                            languages and devices, with security and scale designed
                            in from the first line of code.</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default What;