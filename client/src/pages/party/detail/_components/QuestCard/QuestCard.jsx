import { useState } from "react";
import { Checkbox, Text, Button } from "../../../../../components";
import "./QuestCard.css";

const QuestCard = ({ quest, userData, onDelete }) => {
  const [isChecked, setCheck] = useState(quest.status === "completed");

  function handleCheck() {
    setCheck((prev) => !prev);
  }

  let assignedStatusMessage;
  switch (quest.assignedTo) {
    case userData.id:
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

  return (
    <li className="qc_list qc_list_menu_open">
      <div className="qc_top">
        <Checkbox
          label={quest.title}
          checked={isChecked}
          onChange={handleCheck}
          className={isChecked ? "qc_title qc_crossout" : "qc_title"}
        />
        <Button
          variant="secondary"
          className="qc_delete_btn"
          onClick={() => onDelete(quest)}
        >
          X
        </Button>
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

export default QuestCard;
