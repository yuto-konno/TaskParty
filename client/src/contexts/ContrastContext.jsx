import { createContext, useState, useEffect } from "react";

export const ContrastContext = createContext(null);

/**
 * ContrastProvider — wraps the app and manages high-contrast mode.
 * Adds/removes the class "contrast" on <html> so all CSS variables switch.
 */
export function ContrastProvider({ children }) {
  const [isContrast, setIsContrast] = useState(() => {
    try {
      return localStorage.getItem("tp-contrast") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isContrast) {
      root.classList.add("contrast");
    } else {
      root.classList.remove("contrast");
    }
    try {
      localStorage.setItem("tp-contrast", String(isContrast));
    } catch {
      // ignore
    }
  }, [isContrast]);

  const toggleContrast = () => setIsContrast((prev) => !prev);

  return (
    <ContrastContext.Provider value={{ isContrast, toggleContrast }}>
      {children}
    </ContrastContext.Provider>
  );
}
