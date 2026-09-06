import PropTypes from "prop-types";
import {
  Avatar,
  Badge,
  Heading,
  ProgressBar,
  Text,
} from "../../../../components";
import "./styles.css";

const MAX_VISIBLE_MEMBERS = 3;

const ArchivedPartyCard = ({ party }) => {
  const visibleMembers = party.members.slice(0, MAX_VISIBLE_MEMBERS);
  const overflowCount = party.members.length - visibleMembers.length;

  return (
    <article className="ar_card" aria-labelledby={`archive-party-${party.id}`}>
      <div className="ar_cardHeader">
        <Heading
          as="h2"
          size="md"
          id={`archive-party-${party.id}`}
          className="ar_cardTitle"
        >
          {party.name}
        </Heading>

        <Badge variant="level" size="sm" className="ar_cardLevel">
          LV {party.level}
        </Badge>
      </div>

      <Text className="ar_cardQuestCount">
        <span className="ar_cardQuestNumber">{party.questCount}</span>{" "}
        {party.questCount === 1 ? "quest" : "quests"}
      </Text>

      <div className="ar_cardArchiveStatus">
        <ProgressBar
          value={0}
          max={100}
          variant="archive"
          className="ar_cardArchiveBar"
          aria-hidden="true"
        />

        <Text as="span" size="sm" bold className="ar_cardArchiveText">
          Archived on{" "}
          <time dateTime={party.archivedAt}>{party.archivedLabel}</time>
        </Text>
      </div>

      <ul className="ar_cardMembers" aria-label={`Members of ${party.name}`}>
        {visibleMembers.map((member) => (
          <li key={member.id} className="ar_cardMemberItem">
            <Avatar
              initials={member.initials}
              size="sm"
              className="ar_cardMemberAvatar"
              aria-label={member.displayName}
            />
          </li>
        ))}

        {overflowCount > 0 && (
          <li className="ar_cardMemberItem">
            <Avatar
              overflow={overflowCount}
              size="sm"
              aria-label={`${overflowCount} more members`}
            />
          </li>
        )}
      </ul>
    </article>
  );
};

ArchivedPartyCard.propTypes = {
  party: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    level: PropTypes.number.isRequired,
    questCount: PropTypes.number.isRequired,
    archivedAt: PropTypes.string.isRequired,
    archivedLabel: PropTypes.string.isRequired,
    members: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        displayName: PropTypes.string.isRequired,
        initials: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};

export default ArchivedPartyCard;
