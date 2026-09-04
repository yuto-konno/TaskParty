import { Text, Heading } from "../../../../components";
import "./styles.css";

const LEVELS = [
  { level: 2, step: 20, total: 20 },
  { level: 3, step: 40, total: 60 },
  { level: 4, step: 60, total: 120 },
  { level: 5, step: 80, total: 200 },
  { level: 6, step: 100, total: 300 },
  { level: 7, step: 120, total: 420 },
  { level: 8, step: 140, total: 560 },
  { level: 9, step: 160, total: 720 },
  { level: 10, step: 180, total: 900 },
];

const LevelsTable = () => {
  return (
    <section id="mn-section-levels" className="mn_block">
      <Heading as="h2" size="md" className="mn_blockTitle">
        Levels &amp; XP
      </Heading>
      <Text variant="muted" className="mn_blockIntro">
        Ten levels. Each step costs 20 XP more than the last.
      </Text>

      <table className="mn_table">
        <thead>
          <tr>
            <th scope="col">Level</th>
            <th scope="col">XP for this level</th>
            <th scope="col">Total XP</th>
          </tr>
        </thead>
        <tbody>
          {LEVELS.map((row) => (
            <tr key={row.level}>
              <td>Level {row.level}</td>
              <td className="mn_num">{row.step}</td>
              <td className="mn_num">{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Text variant="muted" size="sm" className="mn_note">
        Quests are worth 5, 10, 20 or 40 XP. Reaching level 10 takes
        roughly 60 quests, about a semester for a study group.
      </Text>

      <div id="mn-section-ending" className="mn_callout" role="note">
        <Heading as="h3" size="sm" className="mn_calloutTitle">
          When a party ends
        </Heading>
        <Text size="sm" className="mn_calloutBody">
          A party archives itself at level 10, or one year after it was
          created, whichever comes first, because no party lasts forever.
          Archived parties are read-only: the quests, the XP and the
          activity history stay, and no new quests can be added. Start a
          fresh party to keep going.
        </Text>
      </div>
    </section>
  );
};

export default LevelsTable;