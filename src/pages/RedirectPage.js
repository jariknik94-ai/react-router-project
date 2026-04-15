import React from "react";
import { useNavigate } from "react-router-dom";

const RedirectPage = () => {
  const navigate = useNavigate();

  return (
    <div>

      <h1>🔁 Redirect</h1>

      <button className="btn" onClick={() => navigate("/")}>
        Вернуться на главную
      </button>

    </div>
  );
};

export default RedirectPage;