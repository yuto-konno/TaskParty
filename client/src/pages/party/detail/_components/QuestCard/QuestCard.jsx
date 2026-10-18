import { useState } from "react";
import PropTypes from "prop-types";
import { Checkbox, Text, Button } from "../../../../../components";
import "./QuestCard.css";

const QuestCard = ({
  quest,
  userData,
  isLeader = false,
  onComplete,
  onDelete,
  error,
}) => {
  const isCompleted = quest.status === "completed";
  const isError = error ? true : false;

  // Tickable if: unassigned (Anyone), assigned to you and uncomplete, or you're the leader.
  const canToggle =
    isLeader ||
    ((quest.assignedTo === null ||
      quest.assignedTo === undefined ||
      String(quest.assignedTo) === String(userData._id)) &&
      !isCompleted);

  const [isChecked, setCheck] = useState(isCompleted);

  const handleCheck = () => {
    if (!canToggle) return;
    const nextStatus = isChecked ? "open" : "completed";
    setCheck(!isChecked);
    onComplete?.(quest, nextStatus);
  };

  const who =
    String(quest.assignedTo) === String(userData._id)
      ? "you"
      : quest.assignedToName;

  let assignedStatusMessage;
  if (quest.assignedTo === null || quest.assignedTo === undefined) {
    assignedStatusMessage = "Unassigned";
  } else if (quest.status === "completed") {
    assignedStatusMessage = `Claimed by ${who}`;
  } else {
    assignedStatusMessage = `Assigned to ${who}`;
  }

  const formattedDate = new Date(quest.dueDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

  return (
    <li className="qc_list qc_list_menu_open">
      <div className="qc_content">
        <Checkbox
          label={quest.title}
          checked={isChecked}
          disabled={!canToggle || isError}
          onChange={handleCheck}
          className={isChecked ? "qc_title qc_crossout" : "qc_title"}
        />
        {quest.description && (
          <Text as="p" className="qc_description" variant="accent">
            {quest.description}
          </Text>
        )}
        <div className="qc_details">
          <Text as="div" variant="muted">
            {assignedStatusMessage}
          </Text>
          <Text as="div" variant="muted">
            Due {formattedDate}
          </Text>
          <Text variant="accent" as="div">
            <div className="qc_exp">{quest.xp} XP</div>
          </Text>
        </div>
        {error && (
          <Text
            as="p"
            variant="error"
            size="sm"
            className="qc_error"
            role="alert"
          >
            {error}
          </Text>
        )}
      </div>
      {!isCompleted && isLeader && (
        <Button
          variant="secondary"
          className="qc_delete_btn"
          aria-label={`Delete quest: ${quest.title}`}
          onClick={() => onDelete(quest)}
        >
          X
        </Button>
      )}
    </li>
  );
};

QuestCard.propTypes = {
  quest: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.string.isRequired,
    assignedTo: PropTypes.string,
    assignedToName: PropTypes.string,
    dueDate: PropTypes.string.isRequired,
    xp: PropTypes.number.isRequired,
  }).isRequired,
  userData: PropTypes.shape({
    _id: PropTypes.string.isRequired,
  }).isRequired,
  isLeader: PropTypes.bool,
  onComplete: PropTypes.func,
  onDelete: PropTypes.func.isRequired,
  error: PropTypes.string,
};

export default QuestCard;
