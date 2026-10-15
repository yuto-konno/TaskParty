import { useState } from "react";
import PropTypes from "prop-types";
import { Checkbox, Text, Button } from "../../../../../components";
import "./QuestCard.css";

const QuestCard = ({ quest, userData, onComplete, onDelete, partyData }) => {
  const [isChecked, setCheck] = useState(quest.status === "completed");
  const handleCheck = () => {
    const nextStatus = isChecked ? "open" : "completed";
    setCheck(!isChecked); // optimistic toggle
    onComplete?.(quest, nextStatus);
  };
  let assignedStatusMessage;
  switch (quest.assignedTo) {
    case userData._id:
      assignedStatusMessage = "Claimed by you";
      break;
    case null:
      assignedStatusMessage = "Unclaimed";
      break;
    default:
      assignedStatusMessage = "Claimed by " + quest.assignedToName;
  }

  const formattedDate = new Date(quest.dueDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

  const isCompleted = quest.status === "completed";

  return (
    <li className="qc_list qc_list_menu_open">
      <div className="qc_top">
        {partyData.isLeader ? (
          <Checkbox
            label={quest.title}
            checked={isChecked}
            disabled={false}
            onChange={handleCheck}
            className={isChecked ? "qc_title qc_crossout" : "qc_title"}
          />
        ) : (
          <Checkbox
            label={quest.title}
            checked={isChecked}
            disabled={isChecked && true}
            onChange={handleCheck}
            className={isChecked ? "qc_title qc_crossout" : "qc_title"}
          ></Checkbox>
        )}
        {!isCompleted && partyData.isLeader && (
          <Button
            variant="secondary"
            className="qc_delete_btn"
            aria-label={`Delete quest: ${quest.title}`} // TODO BUG only admin can see X icon
            onClick={() => onDelete(quest)}
          >
            X
          </Button>
        )}
      </div>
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
    </li>
  );
};

QuestCard.propTypes = {
  quest: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    assignedTo: PropTypes.string,
    assignedToName: PropTypes.string,
    dueDate: PropTypes.string.isRequired,
    xp: PropTypes.number.isRequired,
  }).isRequired,
  userData: PropTypes.shape({
    _id: PropTypes.string.isRequired,
  }).isRequired,
  onComplete: PropTypes.func,
  onDelete: PropTypes.func.isRequired,
};

export default QuestCard;
