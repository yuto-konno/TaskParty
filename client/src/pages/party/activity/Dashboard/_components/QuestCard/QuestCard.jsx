import { useState } from "react";
import { Checkbox, Text, Button } from "../../../../../../components";
import "./QuestCard.css";

const QuestCard = ({ quest, userData, onEdit, onDelete }) => {
  const [isChecked, setCheck] = useState(
    quest.status == "completed" ? true : false,
  );
  function handleCheck() {
    if (isChecked) {
      //call PUT api/parties/task/{taskId}
      setCheck(false);
    } else if (!isChecked) {
      setCheck(true);
    }
  }
  let assingedStatusMessage;
  switch (quest.assignedTo) {
    case userData.id:
      assingedStatusMessage = "Claimed by you";
      break;
    case null:
      assingedStatusMessage = "Unclaimed";
      break;
    default:
      assingedStatusMessage = "Claimed by " + quest.assignedToName;
  }
  const date = new Date(quest.dueDate);
  const formattedDate = date.toLocaleDateString("en-GB", {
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
          className={isChecked ? `qc_title qc_crossout` : `qc_title`}
        ></Checkbox>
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
          {assingedStatusMessage}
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
