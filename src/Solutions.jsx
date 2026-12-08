import React from "react";

const infoCss = `
.info-page {
    padding: 44px 0 90px;
}

/* ---------- bold text stays outside the box ---------- */
.info-page .info-eyebrow {
    margin: 0 0 28px;
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #a9c8ff;
}

.info-page .info-intro h1 {
    margin: 0;
    font-family: 'Manrope', system-ui, sans-serif;
    font-size: clamp(38px, 5.2vw, 76px);
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.035em;
    color: #fff;
    text-shadow: 0 0 40px rgba(120, 180, 255, 0.22);
}

/* ---------- only the content goes inside the box ---------- */
.info-page .info-box {
    box-sizing: border-box;
    max-width: 820px;
    margin-top: 48px;
    padding: 32px;
    border-radius: 24px;
    border: 1px solid rgba(130, 175, 255, 0.26);
    background: linear-gradient(150deg, rgba(22, 64, 120, 0.55) 0%, rgba(6, 24, 50, 0.7) 100%);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
    transition: border-color 0.25s, transform 0.25s;
}

.info-page .info-box:hover {
    border-color: rgba(150, 200, 255, 0.55);
    transform: translateY(-3px);
}

.info-page .info-box p {
    margin: 0;
    max-width: none;
    font-size: clamp(17px, 1.5vw, 20px);
    line-height: 1.7;
    color: rgba(215, 229, 255, 0.82);
}

@media (max-width: 640px) {
    .info-page .info-box { padding: 24px; }
}

@media (prefers-reduced-motion: reduce) {
    .info-page .info-box { transition: none; }
    .info-page .info-box:hover { transform: none; }
}
`;

const Solutions = () => {
    return (
        <>
            <style>{infoCss}</style>

            <section className="info-page">
                {/* bold text */}
                <div className="info-intro">
                    <h4 className="info-eyebrow">SOLUTION - POWERED BY AI</h4>
                    <h1>
                        We don’t add AI<br />
                        to industries.<br />
                        We rebuild them<br />
                        around it.
                    </h1>
                </div>

                {/* content inside the box */}
                <div className="info-box">
                    <p>
                        From the farm to the front door, from a family’s savings to a city’s services - S3 Datacom
                        brings intelligence into the everyday systems people depend on, so they work faster,
                        fairer and smarter.
                    </p>
                </div>
            </section>
        </>
    );
};

export default Solutions;