"use client";
import { useEffect, useState } from "react";

function ThemeSwitcher() {
  const [theme, setTheme] = useState("corporate");

  const toggleTheme = () => {
    setTheme(theme === "business" ? "corporate" : "business");
  };

  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <input
      type="checkbox"
      onClick={toggleTheme}
      className="toggle"
      defaultChecked={false}
    />
  );
}

export default ThemeSwitcher;
