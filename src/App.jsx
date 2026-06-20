import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("#6c5ce7");
  const [saved, setSaved] = useState([]);
  const [msg, setMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // 🧠 Load saved colors from localStorage on first load
  useEffect(() => {
    const storedColors = JSON.parse(localStorage.getItem("palette"));
    if (storedColors) {
      setSaved(storedColors);
    }
  }, []);

  // 💾 Save to localStorage whenever palette changes
  useEffect(() => {
    localStorage.setItem("palette", JSON.stringify(saved));
  }, [saved]);

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const showMsg = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 1500);
  };

  const copyColor = () => {
    navigator.clipboard.writeText(color);
    showMsg("Copied!");
  };

  const randomColor = () => {
    const c =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    setColor(c);
  };

  // 💾 Save color (with localStorage sync via useEffect)
  const saveColor = () => {
    if (!saved.includes(color)) {
      setSaved([color, ...saved]);
      showMsg("Saved to palette");
    }
  };

  // 🗑️ Clear palette + storage
  const clearColors = () => {
    setSaved([]);
    localStorage.removeItem("palette");
    showMsg("Palette cleared");
  };

  return (
    <div className={darkMode ? "page dark" : "page"}>

      {msg && <div className="toast">{msg}</div>}

      <div className="card">

        <div className="topBar">
          <h2>🎨 Color Picker</h2>

          <button
            className="toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <div
          className="preview"
          style={{ backgroundColor: color }}
        />

        <div className="info">
          <p><b>HEX:</b> {color}</p>
          <p><b>RGB:</b> {hexToRgb(color)}</p>
        </div>

        <div className="buttons">
          <button onClick={copyColor}>Copy</button>
          <button onClick={randomColor}>Random</button>
          <button onClick={saveColor}>Save</button>
          <button onClick={clearColors}>Clear</button>
        </div>

        <h4>Saved Palette</h4>

        <div className="palette">
          {saved.map((c, i) => (
            <div
              key={i}
              className="swatch"
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;