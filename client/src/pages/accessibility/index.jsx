import { useState } from "react";
import { Header, Heading, Text, Toggle, Button, Slider, BoxButton } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import mockData from "./mockData.json";
import "./styles.css";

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
          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Sound</Heading>

                <div className="ac_row">
                  <div className="ac_rowText">
                    <Text bold className="ac_rowLabel">Play sound cues</Text>
                    <Text variant="muted" size="sm" className="ac_rowDesc">
                      Turns every cue below on or off.
                    </Text>
                  </div>
                  <Toggle
                    label="Play sound cues"
                    checked={sound.enabled}
                    onChange={(e) => setSound({ ...sound, enabled: e.target.checked })}
                  />
                </div>

              <div className="ac_row">
                <div className="ac_rowText">
                   <Text bold className="ac_rowLabel">Quest completed</Text>
                   <Text variant="muted" size="sm" className="ac_rowDesc">Rising two-note chime</Text>
                </div>
                <div className="ac_rowControls">
                   <Button
                      variant="secondary"
                      size="sm"
                      className="ac_testBtn"
                      onClick={() => playCue("quest-completed.wav")}
                      disabled={!sound.enabled}
                    >
                     Test
                    </Button>
                    <Toggle
                      label="Quest completed"
                      checked={sound.questCompleted}
                      disabled={!sound.enabled}
                      onChange={(e) => setSound({ ...sound, questCompleted: e.target.checked })}
                    />
                  </div>
                </div>

                <div className="ac_row">
                  <div className="ac_rowText">
                    <Text bold className="ac_rowLabel">Quest deleted</Text>
                    <Text variant="muted" size="sm" className="ac_rowDesc">Falling two-note tone</Text>
                  </div>
                  <div className="ac_rowControls">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="ac_testBtn"
                      onClick={() => playCue("quest-deleted.wav")}
                      disabled={!sound.enabled}
                    >
                     Test
                    </Button>
                    <Toggle
                      label="Quest deleted"
                      checked={sound.questDeleted}
                      disabled={!sound.enabled}
                      onChange={(e) => setSound({ ...sound, questDeleted: e.target.checked })}
                    />
                  </div>
                </div>

                <div className="ac_row">
                  <div className="ac_rowText">
                    <Text bold className="ac_rowLabel">Party levelled up</Text>
                    <Text variant="muted" size="sm" className="ac_rowDesc">Four-note arpeggio</Text>
                </div>
                <div className="ac_rowControls">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="ac_testBtn"
                      onClick={() => playCue("party-level-up.wav")}
                      disabled={!sound.enabled}
                    >
                     Test
                    </Button>
                    <Toggle
                      label="Party levelled up"
                      checked={sound.partyLevelUp}
                      disabled={!sound.enabled}
                      onChange={(e) => setSound({ ...sound, partyLevelUp: e.target.checked })}
                    />
                  </div>
                </div>
                <div className="ac_row ac_row_column">
                  <div className="ac_rowText">
                    <Text bold className="ac_rowLabel">Cue volume</Text>
                    <Text variant="muted" size="sm" className="ac_rowDesc">
                      Set separately from your device volume, so cues stay audible when everything else is quiet.
                    </Text>
                </div>
                <Slider
                  label="Cue volume"
                  value={sound.volume}
                  unit="%"
                  disabled={!sound.enabled}
                  onChange={(e) => setSound({ ...sound, volume: Number(e.target.value) })}
                  className="ac_slider"
                />
                </div>
          </section>

          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Display</Heading>

            <div className="ac_row ac_row_column">
              <div className="ac_rowText">
                <Text bold className="ac_rowLabel">Contrast</Text>
                <Text variant="muted" size="sm" className="ac_rowDesc">
                  High contrast uses bright yellow on pure black with heavier borders.
                </Text>
              </div>
              <div className="ac_boxGroup" role="group" aria-label="Contrast mode">
                <Button
                  variant="secondary"
                  className={
                    contrast === "standard"
                      ? "ac_contrastBox ac_contrastBox_active"
                      : "ac_contrastBox"
                  }
                  onClick={() => setContrast("standard")}
                >
                  Standard
                </Button>
                <Button
                  variant="secondary"
                  className={
                    contrast === "high"
                      ? "ac_contrastBox ac_contrastBox_active"
                      : "ac_contrastBox"
                  }
                  onClick={() => setContrast("high")}
                >
                  High
                </Button>
              </div>
            </div>
            
            <div className="ac_row">
              <div className="ac_rowText">
                <Text bold className="ac_rowLabel">Larger text</Text>
                <Text variant="muted" size="sm" className="ac_rowDesc">
                  Scales the whole interface, not just body copy.
                </Text>
              </div>
              <Toggle
                label="Larger text"
                checked={largerText}
                onChange={(e) => setLargerText(e.target.checked)}
              />
            </div>
          </section>

          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Screen reader</Heading>

            <div className="ac_row">
              <div className="ac_rowText">
                <Text bold className="ac_rowLabel">Announcement detail</Text>
                <Text variant="muted" size="sm" className="ac_rowDesc">
                  On announces the XP earned and the party total after each completion. Off announces the action only.
                </Text>
              </div>
              <Toggle
                label="Announcement detail"
                checked={screenReader.announcementDetail}
                onChange={(e) => setScreenReader({ ...screenReader, announcementDetail: e.target.checked })}
              />
            </div>

            <div className="ac_row">
              <div className="ac_rowText">
                <Text bold className="ac_rowLabel">Announce other members&apos; activity</Text>
                <Text variant="muted" size="sm" className="ac_rowDesc">
                  Tells you when someone else completes a quest while you&apos;re on the board.
                </Text>
              </div>
              <Toggle
                label="Announce other members' activity"
                checked={screenReader.announceOtherMembersActivity}
                onChange={(e) => setScreenReader({ ...screenReader, announceOtherMembersActivity: e.target.checked })}
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Accessibility;