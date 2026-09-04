import { useState, useEffect } from "react";
import { Header, Heading, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import mockData from "./mockData.json";
import "./styles.css";
import ScreenReader from "./_components/ScreenReader/ScreenReader";
import Display from "./_components/Display/Display";
import Sound from "./_components/Sound/Sound";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const Accessibility = () => {
  usePageTitle("Accessibility");

  // empty data default status
  const [loaded, setLoaded] = useState(false);
  const [sound, setSound] = useState(null);
  const [contrast, setContrast] = useState(null);
  const [largerText, setLargerText] = useState(null);
  const [screenReader, setScreenReader] = useState(null);
  const [initials, setInitials] = useState("");

  // Simulate GET /api/settings
  useEffect(() => {
    const prefs = mockData.user.accessibilityPreferences;
    setSound(prefs.sound);
    setContrast(prefs.display.contrast);
    setLargerText(prefs.display.largerText);
    setScreenReader(prefs.screenReader);
    setInitials(mockData.user.initials);
    setLoaded(true);
  }, []);

  const playCue = (file) => {
    const audio = new Audio(`/music/${file}`);
    audio.volume = sound.volume / 100;
    audio.play();
  };

  if (!loaded) return null;

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={mockData.user.initials} />

      <main className="ac_container">
        <Heading as="h1" size="xl" className="ac_pageTitle">
          Accessibility
        </Heading>
        <Text variant="muted" className="ac_pageIntro">
          Changes apply straight away and are saved to your account.
        </Text>

        <div className="ac_columns">
          <Sound
            sound={sound}
            setSound={setSound}
            playCue={playCue}
          />

          <Display
            contrast={contrast}
            setContrast={setContrast}
            largerText={largerText}
            setLargerText={setLargerText}
          />

          <ScreenReader
            screenReader={screenReader}
            setScreenReader={setScreenReader}
          />
        </div>
      </main>
    </>
  );
};

export default Accessibility;