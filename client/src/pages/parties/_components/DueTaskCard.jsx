import PropTypes from "prop-types";

import { Badge, Checkbox, Heading, Text } from "../../../components";

const DueTaskCard = ({ title, partyName, points }) => {
  return (
    <article className="yp_due_task">
      <Checkbox
        checked={false}
        readOnly
        label={`Complete ${title} quest`}
        className="yp_due_checkbox"
      />

      <div className="yp_due_task_content">
        <Heading as="h3" size="md" className="yp_due_task_title">
          {title}
        </Heading>

        <div className="yp_due_task_meta">
          <Text as="span" size="sm" variant="muted">
            {partyName}
          </Text>

          <Text as="span" size="sm" variant="muted">
            Claimed by you
          </Text>

          <Badge variant="xp" size="sm">
            {points} XP
          </Badge>
        </div>
      </div>
    </article>
  );
};

DueTaskCard.propTypes = {
  title: PropTypes.string.isRequired,
  partyName: PropTypes.string.isRequired,
  points: PropTypes.number.isRequired,
};

export default DueTaskCard;
