import PropTypes from "prop-types";

import { Badge, Checkbox, Heading, Text } from "../../../../components";

import "./DueTaskCard.css";

const DueTaskCard = ({
  title,
  description,
  partyName,
  points,
  isCompleted,
  onComplete,
  error,
}) => {
  return (
    <article
      className={`yp_due_task ${isCompleted ? "yp_due_task_completed" : ""}`}
    >
      <Checkbox
        checked={isCompleted}
        disabled={isCompleted}
        variant={isCompleted ? "completed" : "default"}
        label={`Complete ${title} quest`}
        className="yp_due_checkbox"
        onChange={onComplete}
      />

      <div className="yp_due_task_content">
        <Text as="span" size="sm" variant="muted">
          {partyName}
        </Text>
        <Heading as="h3" size="md" className="yp_due_task_title">
          {title}
        </Heading>

        <div className="yp_due_task_meta">
          {description && (
            <Text as="span" size="sm" variant="accent">
              {description}
            </Text>
          )}

          <Text as="span" size="sm" variant={isCompleted ? "success" : "muted"}>
            {isCompleted ? "Claimed by you" : "Assigned to you"}
          </Text>

          <Badge variant="xp" size="sm">
            {points} XP
          </Badge>
        </div>

        {error && (
          <Text
            as="p"
            variant="error"
            size="sm"
            className="yp_due_error"
            role="alert"
          >
            {error}
          </Text>
        )}
      </div>
    </article>
  );
};

DueTaskCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  partyName: PropTypes.string.isRequired,
  points: PropTypes.number.isRequired,
  isCompleted: PropTypes.bool.isRequired,
  onComplete: PropTypes.func.isRequired,
  error: PropTypes.string,
};

export default DueTaskCard;
