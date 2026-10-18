import { createContext, useState, useEffect } from "react";

export const LargerTextContext = createContext(null);

/**
 * LargerTextProvider
 * Adds/removes the class "larger-text"
 */
export function LargerTextProvider({ children }) {
  const [isLargerText, setIsLargerText] = useState(() => {
    try {
      return localStorage.getItem("tp-larger-text") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLargerText) {
      root.classList.add("larger-text");
      localStorage.setItem("tp-larger-text", "true");
    } else {
      root.classList.remove("larger-text");
      localStorage.removeItem("tp-larger-text");
    }
  }, [isLargerText]);

  const applyLargerText = (value) => setIsLargerText(Boolean(value));

  return (
    <LargerTextContext.Provider value={{ isLargerText, applyLargerText }}>
      {children}
    </LargerTextContext.Provider>
  );
}
