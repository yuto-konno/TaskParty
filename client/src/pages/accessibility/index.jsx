import { useState } from "react";
import { Header, Heading, Text, Toggle, Button, Slider, BoxButton } from "../../components";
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
  const prefs = mockData.user.accessibilityPreferences;
  const [sound, setSound] = useState(prefs.sound); //1st panel
  const [contrast, setContrast] = useState(prefs.display.contrast); //2nd panel
  const [largerText, setLargerText] = useState(prefs.display.largerText); //2nd panel
  const [screenReader, setScreenReader] = useState(prefs.screenReader); //3rd panel
  const playCue = (file) => { //player for sound
    const audio = new Audio(`/music/${file}`);
    audio.volume = sound.volume / 100;
    audio.play();
  };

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