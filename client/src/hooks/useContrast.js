import { useContext } from "react";
import { ContrastContext } from "../contexts/ContrastContext";

/**
 * useContrast — consume the ContrastContext.
 * Must be used inside <ContrastProvider>.
 *
 * @returns {{ isContrast: boolean, toggleContrast: function }}
 */
export function useContrast() {
  const ctx = useContext(ContrastContext);
  if (!ctx) throw new Error("useContrast must be used inside ContrastProvider");
  return ctx;
}
