import "./Background.css";

export default function Background({ condition, temp }) {

  // 🌦 Smart detection
  const isSnow = condition === "Snow" || temp <= 0;
  const isRain = condition === "Rain" || condition === "Drizzle";
  const isClear = condition === "Clear";

  return (
    <div className="background">

      {/* ☁️ Clouds */}
      <div className="cloud c1"></div>
      <div className="cloud c2"></div>
      <div className="cloud c3"></div>
      <div className="cloud c4"></div>
      <div className="cloud c5"></div>

      {/* ☀️ Sun */}
      {isClear && <div className="sun"></div>}

      {/* 🌧️ Rain */}
      {isRain && (
        <div className="rain">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="drop"
              style={{
                left: Math.random() * 100 + "%",
                animationDuration: 0.5 + Math.random() * 0.7 + "s",
                animationDelay: Math.random() * 2 + "s",
              }}
            ></div>
          ))}
        </div>
      )}

      {/* ❄️ Snow */}
      {isSnow && (
        <div className="snow">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="flake"
              style={{
                left: Math.random() * 100 + "%",
                animationDuration: 4 + Math.random() * 6 + "s",
                animationDelay: Math.random() * 5 + "s",
                width: 4 + Math.random() * 6 + "px",
                height: 4 + Math.random() * 6 + "px",
              }}
            ></div>
          ))}
        </div>
      )}

    </div>
  );
}