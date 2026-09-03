import { useState } from "react";
import { Checkbox, Text } from "../../../../components";
import KebabMenu from "../KebabMenu/KebabMenu";
import "./QuestCard.css";

const QuestCard = ({ quest, userData, onEdit, onDelete }) => {
  const [isChecked, setCheck] = useState(
    quest.status == "completed" ? true : false,
  );
  const [menuOpen, setMenuOpen] = useState(false);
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
    <li className={menuOpen ? "qc_list qc_list_menu_open" : "qc_list"}>
      <div className="qc_top">
        <Checkbox
          label={quest.title}
          checked={isChecked}
          onChange={handleCheck}
          className={isChecked ? `qc_title qc_crossout` : `qc_title`}
        ></Checkbox>
        <KebabMenu
          className="qc_menu"
          ariaLabel="Quest options"
          onOpenChange={setMenuOpen}
          items={[
            { label: "Edit", onClick: () => onEdit?.(quest) },
            { label: "Delete", onClick: () => onDelete?.(quest) },
          ]}
        />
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
