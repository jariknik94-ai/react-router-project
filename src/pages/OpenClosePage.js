import React, { useState } from "react";

const OpenClosePage = () => {
  const [url, setUrl] = useState("");

  const openPage = () => {
    if (url) window.open(url, "_blank");
    else alert("Введите URL");
  };

  const closePage = () => {
    window.close();
  };

  return (
    <div>

      <h1>🌐 Open / Close</h1>

      <input
        className="input"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <div style={{ marginTop: "15px" }}>
        <button className="btn" onClick={openPage}>
          Открыть
        </button>

        <button className="btn danger" onClick={closePage}>
          Закрыть
        </button>
      </div>

    </div>
  );
};

export default OpenClosePage;