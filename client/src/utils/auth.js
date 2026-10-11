export const applyAccessibility = async (token) => {
  if (!token) return null;

  let timeout;
  try {
    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(
      `${import.meta.env.VITE_API_URL || ""}/api/accessibility`,
      {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
      },
    );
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
    document.documentElement.classList.toggle(
      "larger-text",
      display.largerText,
    );

    return display.contrast;
  } catch {
    // Accessibility is optional; authentication must still succeed.
    return null;
  } finally {
    clearTimeout(timeout);
  }
};

export const signOut = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  localStorage.removeItem("soundPrefs");
  localStorage.removeItem("screenReaderPrefs");
  localStorage.removeItem("tp-contrast");

  document.documentElement.classList.remove("larger-text");
};
