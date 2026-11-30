import { createContext, useContext, useEffect, useState } from "react";

const ThemeProvider = createContext(null);

function ThemeContext({ children }) {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeProvider.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeProvider.Provider>
  );
}

export default ThemeContext;

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeProvider);
}


