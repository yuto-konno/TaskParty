import PropTypes from "prop-types";

import {
  Avatar,
  Badge,
  Heading,
  ProgressBar,
  Text,
} from "../../../../components";

import "./PartyCard.css";

const PartyCard = ({
  name,
  currentLevel,
  xpTotal,
  openQuestCount,
  yourQuestCount,
  nextDueLabel,
  nextLevel,
  members,
  onClick,
}) => {
  const visibleMembers = members.slice(0, 3);
  const overflowCount = Math.max(0, members.length - visibleMembers.length);

  return (
    <article
      className="yp_party_card"
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      <div className="yp_party_card_header">
        <Heading as="h2" size="md" className="yp_party_name">
          {name}
        </Heading>

        <Badge variant="level" size="md">
          LV {currentLevel}
        </Badge>
      </div>

      <div className="yp_party_stats">
        <Text as="span" size="sm">
          <strong>{openQuestCount}</strong>{" "}
          {openQuestCount === 1 ? "open quest" : "open quests"}
        </Text>

        <Text as="span" size="sm">
          <strong>{yourQuestCount}</strong> yours
        </Text>

        <Text as="span" size="sm">
          Next due <strong>{nextDueLabel}</strong>
        </Text>
      </div>

      <div className="yp_party_progress">
        {nextLevel ? (
          <>
            <ProgressBar
              value={xpTotal}
              max={nextLevel.xpRequired}
              variant="xp"
              showLabels
              minLabel={`${xpTotal} XP`}
              maxLabel={`${nextLevel.xpRequired} XP`}
            />
          </>
        ) : (
          <Text size="xs" variant="muted">
            {xpTotal} total XP · maximum configured level reached
          </Text>
        )}
      </div>
      <div className="yp_party_reward">
        {nextLevel ? (
          <>
            <Text size="sm" bold className="yp_party_reward_heading">
              NEXT REWARD · LEVEL {nextLevel.level}
            </Text>

            <Text size="sm">{nextLevel.reward || "No reward set"}</Text>
          </>
        ) : (
          <>
            <Text size="sm" bold className="yp_party_reward_heading">
              MAX LEVEL
            </Text>

            <Text size="sm">No next reward configured</Text>
          </>
        )}
      </div>

      <div className="yp_party_members" aria-label="Party members">
        {visibleMembers.map((member) => (
          <Avatar
            key={member.id}
            initials={member.initials}
            size="sm"
            className="yp_member_avatar"
            aria-label={member.displayName}
          />
        ))}

        {overflowCount > 0 && (
          <Avatar
            overflow={overflowCount}
            size="sm"
            className="yp_member_avatar"
          />
        )}
      </div>
    </article>
  );
};

PartyCard.propTypes = {
  name: PropTypes.string.isRequired,
  currentLevel: PropTypes.number.isRequired,
  xpTotal: PropTypes.number.isRequired,
  openQuestCount: PropTypes.number.isRequired,
  yourQuestCount: PropTypes.number.isRequired,
  nextDueLabel: PropTypes.string.isRequired,
  nextLevel: PropTypes.shape({
    level: PropTypes.number.isRequired,
    xpRequired: PropTypes.number.isRequired,
    reward: PropTypes.string,
  }),
  members: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      displayName: PropTypes.string.isRequired,
      initials: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onClick: PropTypes.func,
};

export default PartyCard;
