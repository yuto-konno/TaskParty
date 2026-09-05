import { Heading, Text, Toggle } from "../../../../components";
import "./ScreenReader.css";

const ScreenReaderPanel = ({ screenReader, setScreenReader }) => {
  return (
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
  );
};

export default ScreenReaderPanel;