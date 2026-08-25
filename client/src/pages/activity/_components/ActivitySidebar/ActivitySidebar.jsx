import PropTypes from "prop-types";
import { Heading, Text, ProgressBar, PieChart } from "../../../../components";
import "./ActivitySidebar.css";

const ActivitySidebar = ({
  levelInfo,
  userContribution,
  recentActivity,
  memberCount,
}) => {
  const { currentLevel, currentXP, nextLevelXP, rewardAtNextLevel } =
    levelInfo;
  const xpToNext = nextLevelXP - currentXP;
  const { myXp, avgXp } = userContribution;

  return (
    <aside className='asb_root'>
      <section className='asb_card'>
        <div className='asb_level_row'>
          <Heading as='h2' size='md'>
            Level {currentLevel}
          </Heading>
          <Text size='sm' variant='muted'>
            {xpToNext} XP to level {currentLevel + 1}
          </Text>
        </div>

        <ProgressBar
          value={currentXP}
          max={nextLevelXP}
          variant='xp'
          showLabels
          minLabel={`${currentXP} XP`}
          maxLabel={`${nextLevelXP} XP`}
        />

        <div className='asb_reward'>
          <Text size='xs'  bold className='asb_reward_label'>
            Reward at level {currentLevel + 1}
          </Text>
          <Text size='sm' bold variant='muted'>
            {rewardAtNextLevel}
          </Text>
        </div>
      </section>

      <section className='asb_section'>
        <Text
          as='p'
          size='xs'
          variant='muted'
          bold
          className='asb_section_label'
        >
          Your contribution
        </Text>
        <div className='asb_card asb_contribution_card'>
          <PieChart percentage={myXp} avgPercentage={avgXp} />
          <Text size='sm' variant='muted' className='asb_contribution_text'>
            You&rsquo;ve added{" "}
            <Text as='span' size='sm' variant='accent' bold>
              {myXp}%
            </Text>{" "}
            of this party&rsquo;s XP. The average across {memberCount} members
            is{" "}
            {avgXp}%. Only you can see this.
          </Text>
        </div>
      </section>

      <section className='asb_section'>
        <Text
          as='p'
          size='xs'
          variant='muted'
          bold
          className='asb_section_label'
        >
          Recent activity
        </Text>
        <ul className='asb_activity_list'>
          {recentActivity.map((item) => (
            <li key={item._id} className='asb_activity_item'>
              <Text size='sm'>
                <Text as='span' size='sm' bold>
                  {item.userName}
                </Text>{" "}
                {item.action} {item.target}
              </Text>
              <Text size='xs' variant='muted'>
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
    nextLevelXP: PropTypes.number.isRequired,
    rewardAtNextLevel: PropTypes.string.isRequired,
  }).isRequired,
  userContribution: PropTypes.shape({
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
