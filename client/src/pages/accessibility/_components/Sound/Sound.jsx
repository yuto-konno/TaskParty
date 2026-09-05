import { Heading, Text, Toggle, Button, Slider } from "../../../../components";
import "./Sound.css";

const SoundPanel = ({ sound, setSound, playCue }) => {
  return (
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
  );
};

export default SoundPanel;