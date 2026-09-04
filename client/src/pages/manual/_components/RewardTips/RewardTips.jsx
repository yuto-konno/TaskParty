import { Text, Heading } from "../../../../components";
import "./styles.css";

const REWARD_TIPS = [
  {
    title: "Pick something you all actually want.",
    body: "A reward nobody cares about is worse than no reward.",
  },
  {
    title: "Keep the early ones small and soon.",
    body: "Level 2 costs 20 XP, which is a few quests. Coffee, not a holiday.",
  },
  {
    title: "Make them things you do together.",
    body: "The reward should be the group in a room, not a prize an individual takes home.",
  },
  {
    title: "Don't make them cost money someone can't spend.",
    body: "A reward that quietly excludes a member is a punishment for that member.",
  },
  {
    title: "Leave levels blank if you want.",
    body: "Not every step needs a prize. An unset level still passes.",
  },
];

const RewardTips = () => {
  return (
    <section id="mn-section-rewards" className="mn_block">
      <Heading as="h2" size="md" className="mn_blockTitle">
        How to choose good rewards
      </Heading>

      <ol className="mn_tips">
        {REWARD_TIPS.map((tip, i) => (
          <li key={tip.title} className="mn_tip">
            <span className="mn_tipNum" aria-hidden="true">{i + 1}</span>
            <span className="mn_tipText">
              <Text as="span" bold className="mn_tipTitle">{tip.title}</Text>{" "}
              <Text as="span" variant="muted" className="mn_tipBody">{tip.body}</Text>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default RewardTips;