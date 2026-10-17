import PropTypes from "prop-types";
import {
  Heading,
  Text,
  ProgressBar,
  PieChart,
} from "../../../../../components";
import "./ActivitySidebar.css";

const ActivitySidebar = ({
  levelInfo,
  userContribution,
  recentActivity,
  memberCount,
}) => {
  const {
    currentLevel,
    currentXP,
    nextLevelXP,
    rewardAtNextLevel,
    isMaxLevel,
  } = levelInfo;
  const { myXp, avgXp } = userContribution;

  return (
    <aside className="asb_root">
      <section className="asb_card">
        <div className="asb_level_row">
          <Heading as="h2" size="md">
            Level {currentLevel}
          </Heading>
          {isMaxLevel ? (
            <Text size="sm" variant="muted">
              Max level reached
            </Text>
          ) : (
            <Text size="sm" variant="muted">
              {nextLevelXP - currentXP} XP to level {currentLevel + 1}
            </Text>
          )}
        </div>

        {isMaxLevel ? (
          <Text size="xs" variant="muted">
            {currentXP} XP earned beyond max level
          </Text>
        ) : (
          <ProgressBar
            value={currentXP}
            max={nextLevelXP}
            variant="xp"
            showLabels
            minLabel={`${currentXP} XP`}
            maxLabel={`${nextLevelXP} XP`}
          />
        )}

        <div className="asb_reward">
          {isMaxLevel ? (
            <>
              <Text size="xs" bold className="asb_reward_label">
                MAX LEVEL
              </Text>
              <Text size="sm" bold variant="muted">
                No next reward
              </Text>
            </>
          ) : (
            <>
              <Text size="xs" bold className="asb_reward_label">
                Reward at level {currentLevel + 1}
              </Text>
              <Text size="sm" bold variant="muted">
                {rewardAtNextLevel ? rewardAtNextLevel : "No reward set yet"}
              </Text>
            </>
          )}
        </div>
      </section>

      <section className="asb_section">
        <Text
          as="p"
          size="xs"
          variant="muted"
          bold
          className="asb_section_label"
        >
          Your contribution
        </Text>
        <div className="asb_card asb_contribution_card">
          <PieChart percentage={myXp} avgPercentage={avgXp} />
          <Text size="sm" variant="muted" className="asb_contribution_text">
            You&rsquo;ve added{" "}
            <Text as="span" size="sm" variant="accent" bold>
              {myXp}%
            </Text>{" "}
            of this party&rsquo;s XP. The average across {memberCount} members
            is {avgXp}%. Only you can see this.
          </Text>
        </div>
      </section>

      <section className="asb_section">
        <Text
          as="p"
          size="xs"
          variant="muted"
          bold
          className="asb_section_label"
        >
          Recent activity
        </Text>
        <ul className="asb_activity_list">
          {(!recentActivity || recentActivity.length == 0) && (
            <Text variant="muted" size="sm">
              No recent activities yet
            </Text>
          )}
          {recentActivity &&
            recentActivity.map((item) => (
              <li key={item._id} className="asb_activity_item">
                <Text size="sm">
                  <Text as="span" size="sm" bold>
                    {item.userName}
                  </Text>{" "}
                  {item.action} {item.target}
                </Text>
                <Text size="xs" variant="muted">
                  {item.timeLabel}
                </Text>
              </li>
            ))}
        </ul>
      </section>
    </aside>
  );
};

ActivitySidebar.propTypes = {
  levelInfo: PropTypes.shape({
    currentLevel: PropTypes.number.isRequired,
    currentXP: PropTypes.number.isRequired,
    nextLevelXP: PropTypes.number,
    rewardAtNextLevel: PropTypes.string.isRequired,
    isMaxLevel: PropTypes.bool.isRequired,
  }).isRequired,
  userContribution: PropTypes.shape({
    myRawXP: PropTypes.number,
    myXp: PropTypes.number.isRequired,
    avgXp: PropTypes.number.isRequired,
  }).isRequired,
  recentActivity: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      userName: PropTypes.string.isRequired,
      action: PropTypes.string.isRequired,
      target: PropTypes.string.isRequired,
      timeLabel: PropTypes.string.isRequired,
    }),
  ).isRequired,
  memberCount: PropTypes.number.isRequired,
};

export default ActivitySidebar;
