import React, { useState, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&display=swap');

  * { box-sizing: border-box; }

  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: none;
    min-height: 100vh;
    display: block;
    text-align: left;
  }

  .thor-page {
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    font-family: "Cinzel", "Trajan Pro", Georgia, serif;
    color: #dbe9ff;
    background:
      radial-gradient(ellipse at 50% -10%, rgba(120, 170, 255, 0.35), transparent 55%),
      radial-gradient(ellipse at 20% 100%, rgba(60, 90, 160, 0.35), transparent 50%),
      linear-gradient(180deg, #05070f 0%, #0a1226 45%, #101b38 100%);
  }

  /* Drifting storm clouds */
  .thor-page::before {
    content: "";
    position: fixed;
    inset: -20% -20% 40% -20%;
    pointer-events: none;
    z-index: 0;
    background:
      radial-gradient(ellipse 30% 40% at 20% 40%, rgba(150,170,210,0.22), transparent 70%),
      radial-gradient(ellipse 35% 45% at 55% 30%, rgba(120,140,190,0.25), transparent 70%),
      radial-gradient(ellipse 30% 40% at 85% 45%, rgba(150,170,210,0.20), transparent 70%);
    filter: blur(18px);
    animation: drift 40s linear infinite alternate;
  }

  /* Full-sky thunder flash */
  .thor-page::after {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle at 50% 0%, rgba(200,225,255,0.85), rgba(120,170,255,0.25) 50%, transparent 75%);
    opacity: 0;
    animation: skyFlash 7s infinite;
  }

  /* Lightning bolts */
  .storm {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }
  .bolt-wrap {
    position: absolute;
    top: 0;
    height: 75vh;
    width: 130px;
    opacity: 0;
    filter: drop-shadow(0 0 8px #9cc8ff) drop-shadow(0 0 22px #4f9bff);
  }
  .bolt {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #ffffff, #bfe0ff 60%, #6aa8ff);
    clip-path: polygon(58% 0, 40% 34%, 54% 34%, 32% 68%, 46% 68%, 28% 100%, 66% 56%, 51% 56%, 68% 30%, 55% 30%, 72% 0);
  }
  .bolt-wrap.b1 { left: 8%;  animation: strike 7s infinite; }
  .bolt-wrap.b2 { right: 10%; height: 85vh; animation: strike 7s infinite 2.4s; transform: scaleX(-1); }
  .bolt-wrap.b3 { left: 48%; height: 55vh; width: 100px; animation: strike 7s infinite 4.6s; }

  /* Header */
  .thor-header {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 32px;
    background: linear-gradient(180deg, rgba(5,7,15,0.92), rgba(10,18,38,0.85));
    border-bottom: 2px solid #7fb4ff;
    box-shadow: 0 0 24px rgba(100,170,255,0.55);
    font-size: 26px;
    font-weight: 900;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #eaf3ff;
    text-shadow: 0 0 10px #4f9bff, 0 0 24px #4f9bff;
  }
  .thor-header .hammer {
    font-size: 30px;
    filter: drop-shadow(0 0 10px #7fb4ff);
    animation: hammerSwing 3s ease-in-out infinite;
    transform-origin: 70% 90%;
  }
  .thor-header small {
    margin-left: auto;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 2px;
    color: #9ab6e6;
    text-shadow: none;
  }

  /* Stacked boxes */
  .thor-container {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    width: 100%;
    padding: 36px 32px 60px;
  }

  .thor-card {
    width: 100%;
    max-width: 700px;
    padding: 28px;
    border-radius: 6px;
    background:
      linear-gradient(145deg, rgba(22,34,66,0.92), rgba(8,14,32,0.94));
    border: 2px solid #5f8fd6;
    outline: 1px solid rgba(180,215,255,0.35);
    outline-offset: -8px;
    box-shadow:
      0 0 22px rgba(79,155,255,0.45),
      inset 0 0 30px rgba(79,155,255,0.12),
      0 12px 40px rgba(0,0,0,0.6);
    animation: cardPulse 4s ease-in-out infinite;
  }

  .thor-card h2 {
    margin: 0 0 22px;
    padding-bottom: 12px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #cfe4ff;
    text-shadow: 0 0 10px rgba(79,155,255,0.9);
    border-bottom: 1px solid rgba(127,180,255,0.4);
  }

  .thor-form {
    display: grid;
    grid-template-columns: 160px 1fr;
    row-gap: 16px;
    column-gap: 12px;
    align-items: center;
  }
  .thor-form label {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1px;
    color: #a9c3ee;
    text-transform: uppercase;
  }
  .thor-form input {
    width: 100%;
    padding: 11px 12px;
    font-family: inherit;
    font-size: 14px;
    color: #f2f8ff;
    background: rgba(5,10,25,0.75);
    border: 1px solid rgba(127,180,255,0.45);
    border-radius: 3px;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  .thor-form input::placeholder { color: #6f86b3; }
  .thor-form input:focus {
    border-color: #bfe0ff;
    box-shadow: 0 0 0 2px rgba(127,180,255,0.35), 0 0 18px rgba(127,180,255,0.7);
  }

  /* Mjolnir-forged button */
  .thor-btn {
    grid-column: 2;
    padding: 13px 20px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 900;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #0a1226;
    background: linear-gradient(180deg, #f4f8ff 0%, #b8c6de 45%, #7d8fb0 55%, #d5e0f5 100%);
    border: 2px solid #eaf3ff;
    border-radius: 3px;
    cursor: pointer;
    box-shadow: 0 0 18px rgba(127,180,255,0.7), inset 0 -3px 6px rgba(0,0,0,0.3);
    transition: box-shadow .2s, transform .1s;
  }
  .thor-btn:hover {
    box-shadow: 0 0 34px rgba(160,205,255,1), 0 0 60px rgba(79,155,255,0.8);
    animation: thunderclap 0.45s linear;
  }
  .thor-btn:active { transform: scale(0.96); }

  /* Bill: forged-metal plate */
  .thor-bill {
    background: linear-gradient(145deg, #1b2a4d, #0b1330 60%, #16254a);
    border-top: 6px solid #bfe0ff;
  }
  .thor-row {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    font-size: 14px;
    border-bottom: 1px dashed rgba(127,180,255,0.3);
  }
  .thor-row span:first-child { color: #8ea9d8; letter-spacing: 1px; }
  .thor-row span:last-child  { font-weight: 700; color: #f2f8ff; }

  .thor-total {
    display: flex;
    justify-content: space-between;
    margin-top: 18px;
    padding: 15px 14px;
    font-size: 20px;
    font-weight: 900;
    letter-spacing: 2px;
    color: #06101f;
    background: linear-gradient(90deg, #8fc2ff, #eaf5ff, #8fc2ff);
    border-radius: 3px;
    box-shadow: 0 0 22px rgba(127,180,255,0.8);
    animation: totalGlow 2.5s ease-in-out infinite;
  }
  .thor-note {
    margin-top: 16px;
    font-size: 12px;
    text-align: center;
    letter-spacing: 1px;
    color: #7f98c6;
  }

  /* Animations */
  @keyframes drift {
    from { transform: translateX(-4%); }
    to   { transform: translateX(4%); }
  }
  @keyframes skyFlash {
    0%, 8%, 100% { opacity: 0; }
    9%   { opacity: 0.9; }
    10%  { opacity: 0.1; }
    11%  { opacity: 0.7; }
    14%  { opacity: 0; }
  }
  @keyframes strike {
    0%, 8%, 100% { opacity: 0; }
    9%   { opacity: 1; }
    10%  { opacity: 0.2; }
    11%  { opacity: 1; }
    15%  { opacity: 0; }
  }
  @keyframes hammerSwing {
    0%, 100% { transform: rotate(-12deg); }
    50%      { transform: rotate(14deg); }
  }
  @keyframes cardPulse {
    0%, 100% { box-shadow: 0 0 18px rgba(79,155,255,0.35), inset 0 0 30px rgba(79,155,255,0.10), 0 12px 40px rgba(0,0,0,0.6); }
    50%      { box-shadow: 0 0 34px rgba(127,180,255,0.7),  inset 0 0 40px rgba(79,155,255,0.20), 0 12px 40px rgba(0,0,0,0.6); }
  }
  @keyframes thunderclap {
    0%   { transform: translate(0,0) rotate(0); }
    20%  { transform: translate(-3px, 2px) rotate(-1deg); }
    40%  { transform: translate(3px, -2px) rotate(1deg); }
    60%  { transform: translate(-2px, -2px) rotate(-1deg); }
    80%  { transform: translate(2px, 2px) rotate(1deg); }
    100% { transform: translate(0,0) rotate(0); }
  }
  @keyframes totalGlow {
    0%, 100% { box-shadow: 0 0 14px rgba(127,180,255,0.6); }
    50%      { box-shadow: 0 0 32px rgba(190,225,255,1); }
  }

  @media (max-width: 520px) {
    .thor-container { padding: 18px 14px 40px; }
    .thor-form { grid-template-columns: 1fr; }
    .thor-btn { grid-column: 1; }
    .thor-header { font-size: 18px; padding: 14px 16px; }
    .thor-header small { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .thor-page::before, .thor-page::after, .bolt-wrap,
    .thor-card, .thor-total, .hammer, .thor-btn:hover { animation: none; }
  }
`;

const Electricity = () => {
  const id = useRef();
  const cname = useRef();
  const cread = useRef();
  const pread = useRef();

  const [cid, setCid] = useState(0);
  const [name, setName] = useState("");
  const [read, setRead] = useState("");
  const [readi, setReadi] = useState("");
  const [units, setUnits] = useState("");
  const [total, setTotal] = useState("");

  const print = () => {
    const i = id.current.value;
    const n = cname.current.value;
    const c = Number(cread.current.value);
    const p = Number(pread.current.value);

    setCid(i);
    setName(n);
    setRead(c);
    setReadi(p);

    const u = c - p;

    let t = 0;

    if (u < 300) {
      t = 1.75 * u;
    } else if (u >= 300 && u < 500) {
      t = 3.25 * u;
    } else if (u >= 500) {
      t = 7.25 * u;
    }

    setUnits(u);
    setTotal(t);
  };

  return (
    <>
      <style>{css}</style>

      <div className="thor-page">
        {/* Lightning layer */}
        <div className="storm">
          <div className="bolt-wrap b1"><div className="bolt" /></div>
          <div className="bolt-wrap b2"><div className="bolt" /></div>
          <div className="bolt-wrap b3"><div className="bolt" /></div>
        </div>

        <div className="thor-header">
          <span className="hammer">🔨</span>
          Mjölnir Power Board
          <small>Thunder Billing System</small>
        </div>

        <div className="thor-container">
          {/* Box 1: input form */}
          <div className="thor-card">
            <h2>⚡ Meter Details</h2>
            <div className="thor-form">
              <label>Consumer ID</label>
              <input type="number" ref={id} placeholder="Enter Your Consumer ID" />

              <label>Consumer Name</label>
              <input type="text" ref={cname} placeholder="Enter Your Name" />

              <label>Current Reading</label>
              <input type="number" ref={cread} placeholder="Enter Your Current Readings" />

              <label>Previous Reading</label>
              <input type="number" ref={pread} placeholder="Enter Your Previous Readings" />

              <button className="thor-btn" onClick={print}>
                ⚡ Strike Bill
              </button>
            </div>
          </div>

          {/* Box 2: bill, directly below */}
          <div className="thor-card thor-bill">
            <h2>🔨 Electricity Bill Payment</h2>

            <div className="thor-row"><span>Consumer ID</span><span>{cid || "-"}</span></div>
            <div className="thor-row"><span>Consumer Name</span><span>{name || "-"}</span></div>
            <div className="thor-row"><span>Current Reading</span><span>{read === "" ? "-" : read}</span></div>
            <div className="thor-row"><span>Previous Reading</span><span>{readi === "" ? "-" : readi}</span></div>
            <div className="thor-row"><span>Units Consumed</span><span>{units === "" ? "-" : `${units} kWh`}</span></div>

            <div className="thor-total">
              <span>Total Bill</span>
              <span>₹{total === "" ? "0.00" : Number(total).toFixed(2)}</span>
            </div>

            <div className="thor-note">Pay before the next storm, or face the wrath of the thunder.</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Electricity;