import { useContext } from "react";
import { LargerTextContext } from "../contexts/LargerTextContext";

/**
 *
 * @returns {{ isLargerText: boolean, applyLargerText: function }}
 */
export function useLargerText() {
  const ctx = useContext(LargerTextContext);
  if (!ctx)
    throw new Error("useLargerText must be used inside LargerTextProvider");
  return ctx;
}
