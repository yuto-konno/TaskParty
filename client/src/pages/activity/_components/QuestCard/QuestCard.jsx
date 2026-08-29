import { useState } from "react";
import { Checkbox, Text } from "../../../../components";
import "./QuestCard.css";

const QuestCard = ({ quest, userData }) => {
  const [isChecked, setCheck] = useState(
    quest.status == "completed" ? true : false,
  );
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
    <li className="qc_list">
      <Checkbox
        label={quest.title}
        checked={isChecked}
        onChange={() => setCheck(!isChecked)}
        className={isChecked ? `qc_title qc_crossout` : `qc_title`}
      ></Checkbox>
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
