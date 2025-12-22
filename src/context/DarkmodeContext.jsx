import { createContext, useContext, useEffect, useState } from "react";

const DarkmodeContext = createContext();

function DarkmodeProvider({ children }) {
  const [isDarkmode, setIsDarkmode] = useState(() => {
    const theme =
      window.matchMedia("(prefers-color-scheme : dark)").matches ||
      JSON.parse(localStorage.getItem("theme"));
    return theme;
  });

  useEffect(
    function () {
      if (isDarkmode) {
        document.documentElement.classList.add("dark-mode");
        document.documentElement.classList.remove("light-mode");
      } else {
        document.documentElement.classList.add("light-mode");
        document.documentElement.classList.remove("dark-mode");
      }
    },
    [isDarkmode]
  );

  function handleDarkmode() {
    setIsDarkmode((isDark) => !isDark);
    localStorage.setItem("theme", !isDarkmode);
  }

  return (
    <DarkmodeContext.Provider value={{ isDarkmode, handleDarkmode }}>
      {children}
    </DarkmodeContext.Provider>
  );
}

function useDarkmode() {
  const value = useContext(DarkmodeContext);

  if (value === undefined)
    throw new Error(
      "Darkmode context was used to access out of Dark mode context provider"
    );

  return value;
}

export { DarkmodeProvider, useDarkmode };
