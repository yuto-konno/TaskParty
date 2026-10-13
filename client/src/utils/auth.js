import { API_BASE_URL } from "./constants";

export const fetchAccessibilityPrefs = async (token) => {
  if (!token) return null;

  let timeout;
  try {
    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${API_BASE_URL}/api/accessibility`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    });
    if (!response.ok) return null;

    const data = await response.json();
    const { sound, display, screenReader } =
      data?.user?.accessibilityPreferences ?? {};

    if (
      !sound ||
      !display ||
      !screenReader ||
      ![
        sound.enabled,
        sound.questCompleted,
        sound.questDeleted,
        sound.partyLevelUp,
        display.largerText,
        screenReader.announcementDetail,
        screenReader.announceOtherMembersActivity,
      ].every((value) => typeof value === "boolean") ||
      !Number.isFinite(sound.volume) ||
      sound.volume < 0 ||
      sound.volume > 100 ||
      !["standard", "high"].includes(display.contrast)
    ) {
      return null;
    }

    localStorage.setItem("soundPrefs", JSON.stringify(sound));
    localStorage.setItem("screenReaderPrefs", JSON.stringify(screenReader));
    return { contrast: display.contrast, largerText: display.largerText };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
};

export const applyAccessibility = async (
  token,
  { applyContrast, applyLargerText },
) => {
  const prefs = await fetchAccessibilityPrefs(token);
  if (!prefs) return;
  applyContrast(prefs.contrast === "high");
  applyLargerText(prefs.largerText === true);
};

export const signOut = ({ applyContrast, applyLargerText }) => {
  applyContrast(false);
  applyLargerText(false);

  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("soundPrefs");
  localStorage.removeItem("screenReaderPrefs");
  localStorage.removeItem("tp-contrast");
  localStorage.removeItem("tp-larger-text");
};
