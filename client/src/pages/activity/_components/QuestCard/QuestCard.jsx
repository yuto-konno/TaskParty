import { useEffect, useRef, useState } from "react";
import { Checkbox, Text, IconButton, Icon } from "../../../../components";
import "./QuestCard.css";

const QuestCard = ({ quest, userData, onEdit, onDelete }) => {
  const [isChecked, setCheck] = useState(
    quest.status == "completed" ? true : false,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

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
          onChange={() => setCheck(!isChecked)}
          className={isChecked ? `qc_title qc_crossout` : `qc_title`}
        ></Checkbox>
        <div className="qc_menu" ref={menuRef}>
          <IconButton
            variant="outlined"
            shape="square"
            aria-label="Quest options"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="dots" />
          </IconButton>
          {menuOpen && (
            <ul className="qc_menu_list" role="menu">
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit?.(quest);
                  }}
                >
                  Edit
                </button>
              </li>
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete?.(quest);
                  }}
                >
                  Delete
                </button>
              </li>
            </ul>
          )}
        </div>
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
