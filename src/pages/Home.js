import React, { useState, useEffect } from "react";

const Home = () => {
  const [time, setTime] = useState(new Date());
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);

    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>

      <h1>🏠 Главная страница</h1>

      <div className="info-box">
        <p>📅 Дата: {time.toLocaleDateString()}</p>
        <p>⏰ Время: {time.toLocaleTimeString()}</p>
        <p>🌍 UserAgent: {navigator.userAgent}</p>
        <p>
          📐 ViewPort: {window.innerWidth}x{window.innerHeight}
        </p>
        <p>🖱 Курсор: X={cursorPosition.x} Y={cursorPosition.y}</p>
      </div>

    </div>
  );
};

export default Home;