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
      localStorage.setItem("tp-contrast", "true");
    } else {
      root.classList.remove("contrast");
      localStorage.removeItem("tp-contrast");
    }
  }, [isContrast]);

  const applyContrast = (value) => setIsContrast(Boolean(value));

  return (
    <ContrastContext.Provider value={{ isContrast, applyContrast }}>
      {children}
    </ContrastContext.Provider>
  );
}
