import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  const [amount, setAmount] = useState("");
  const [receiver, setReceiver] = useState("");
  const [screen, setScreen] = useState("home");
  const [reasons, setReasons] = useState([]);
  const [voice, setVoice] = useState("");

  const trusted = ["mom", "dad", "friend"];

  const handlePayment = () => {
    setScreen("loading");

    setTimeout(() => {
      let r = [];
      let risk = "LOW";

      if (amount > 10000) {
        r.push("High transaction amount");
        risk = "HIGH";
      }

      if (!trusted.includes(receiver.toLowerCase())) {
        r.push("Unknown receiver");
        risk = "HIGH";
      }

      const hour = new Date().getHours();
      if (hour >= 0 && hour <= 5) {
        r.push("Unusual time");
        risk = "HIGH";
      }

      const voiceStress = Math.random() > 0.5 ? "HIGH" : "LOW";

      if (voiceStress === "HIGH") {
        r.push("Voice stress detected");
        risk = "HIGH";
      }

      setVoice(voiceStress);

      if (risk === "HIGH") {
        setReasons(r);
        setScreen("safe");
      } else {
        setScreen("success");
      }
    }, 2000); // 2 sec AI scan
  };

  return (
    <div className="app">

      {screen === "home" && (
        <>
          <h1 className="title">PayGuard X</h1>

          <div className="card">
            <input
              placeholder="Enter Amount ₹"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <input
              placeholder="Receiver Name"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
            />
            <button className="payBtn" onClick={handlePayment}>
              Pay Securely
            </button>
          </div>
        </>
      )}

      {/* 🔥 LOADING AI SCAN */}
      {screen === "loading" && (
        <motion.div
          className="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="scanner"></div>
          <h2>🤖 AI Scanning...</h2>
          <p>Analyzing behavior patterns...</p>
          <p>🎤 Checking voice stress...</p>
          <p>📊 Evaluating transaction risk...</p>
        </motion.div>
      )}

      {screen === "success" && (
        <div className="success">
          ✅ Payment Successful
        </div>
      )}

      {screen === "safe" && (
        <motion.div
          className="safeRoom"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h2>⚠️ Safe Room Activated</h2>

          <div className="voiceBox">
            <div className={`mic ${voice === "HIGH" ? "active" : ""}`} />
            <p>Voice Stress: {voice}</p>
          </div>

          <p className="sub">Suspicious behavior detected</p>

          <div className="reasons">
            {reasons.map((r, i) => (
              <div key={i} className="tag">{r}</div>
            ))}
          </div>

          <div className="insight">
            📊 You usually don’t send above ₹5000
          </div>

          <div className="buttons">
            <button className="cancel" onClick={() => setScreen("home")}>
              Cancel
            </button>
            <button className="proceed" onClick={() => setScreen("success")}>
              Proceed
            </button>
          </div>
        </motion.div>
      )}

    </div>
  );
}