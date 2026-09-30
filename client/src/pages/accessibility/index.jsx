import { useState, useEffect } from "react";
import { Header, Heading, Text } from "../../components";
import { useContrast } from "../../hooks/useContrast";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./styles.css";
import ScreenReader from "./_components/ScreenReader/ScreenReader";
import Display from "./_components/Display/Display";
import Sound from "./_components/Sound/Sound";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// TODO: API
// GET /api/settings
const fetchPreferences = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(import.meta.env.VITE_API_URL + "/api/settings", {
    headers: { Authorization: "Bearer " + token },
  });
  if (!res.ok) throw new Error("Failed to load preferences");
  return res.json();
};

const Accessibility = () => {
  usePageTitle("Accessibility");

  const { isContrast, toggleContrast } = useContrast();

  const [loaded, setLoaded] = useState(false);
  const [sound, setSound] = useState(null);
  const [contrast, setContrast] = useState(null);
  const [largerText, setLargerText] = useState(null);
  const [screenReader, setScreenReader] = useState(null);
  const [initials, setInitials] = useState("");

  useEffect(() => {
    fetchPreferences()
      .then((data) => {
        const prefs = data.user.accessibilityPreferences;
        setSound(prefs.sound);
        setContrast(prefs.display.contrast);
        setLargerText(prefs.display.largerText);
        setScreenReader(prefs.screenReader);
        setInitials(data.user.initials);
        setLoaded(true);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (contrast === null) return;
    const shouldBeContrast = contrast === "high";
    if (shouldBeContrast !== isContrast) toggleContrast();
  }, [contrast]);

  // TODO create hook for larger text later
  useEffect(() => {
    if (largerText === null) return;
    const root = document.documentElement;
    if (largerText) {
      root.classList.add("larger-text");
    } else {
      root.classList.remove("larger-text");
    }
  }, [largerText]);

  const playCue = (file) => {
    const audio = new Audio(`/music/${file}`);
    audio.volume = (sound?.volume ?? 70) / 100;
    audio.play();
  };

  // PUT /api/settings — persist a change to the database.
  // Also mirrors sound/reader prefs into localStorage so party-detail screen can read.
  const savePreferences = async (partialUpdate) => {
    const token = localStorage.getItem("token");
    try {
      await fetch(import.meta.env.VITE_API_URL + "/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(partialUpdate),
      });

      // Bridge: other screens read these from localStorage
      if (partialUpdate.sound) {
        localStorage.setItem("soundPrefs", JSON.stringify(partialUpdate.sound));
      }
      if (partialUpdate.screenReader) {
        localStorage.setItem(
          "screenReaderPrefs",
          JSON.stringify(partialUpdate.screenReader),
        );
      }
    } catch (err) {
      console.error("Failed to save preferences:", err);
    }
  };

  const handleSetSound = (newSound) => {
    setSound(newSound);
    savePreferences({ sound: newSound });
  };

  const handleSetContrast = (newContrast) => {
    setContrast(newContrast);
    savePreferences({ display: { contrast: newContrast } });
  };

  const handleSetLargerText = (newLargerText) => {
    setLargerText(newLargerText);
    savePreferences({ display: { largerText: newLargerText } });
  };

  const handleSetScreenReader = (newScreenReader) => {
    setScreenReader(newScreenReader);
    savePreferences({ screenReader: newScreenReader });
  };

  if (!loaded) return null;

  return (
    <>
      <Header
        logoHref="/"
        navItems={NAV_ITEMS}
        userInitials={initials}
      />

      <main className="ac_container">
        <Heading as="h1" size="xl" className="ac_pageTitle">
          Accessibility
        </Heading>
        <Text variant="muted" className="ac_pageIntro">
          Changes apply straight away and are saved to your account.
        </Text>

        <div className="ac_columns">
          <Sound sound={sound} setSound={handleSetSound} playCue={playCue} />

          <Display
            contrast={contrast}
            setContrast={handleSetContrast}
            largerText={largerText}
            setLargerText={handleSetLargerText}
          />

          <ScreenReader
            screenReader={screenReader}
            setScreenReader={handleSetScreenReader}
          />
        </div>
      </main>
    </>
  );
};

export default Accessibility;
