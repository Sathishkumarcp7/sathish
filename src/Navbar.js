import React from "react";

export default function Navbar() {
  return (
    <nav style={{ padding: 12, background: "#222", color: "#fff" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <span style={{ fontWeight: "bold" }}>MyApp</span>
        <span style={{ float: "right" }}>
          <a href="#home" style={{ color: "white", marginRight: 12 }}>Home</a>
          <a href="#contact" style={{ color: "white" }}>Contact</a>
        </span>
      </div>
    </nav>
  );
}
