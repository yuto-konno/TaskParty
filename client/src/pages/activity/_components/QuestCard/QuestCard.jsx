import { useState } from "react";
import { Checkbox } from "../../../../components";
const QuestCard = ({ quest, userData }) => {
  const [isChecked, setCheck] = useState(
    quest.status == "completed" ? true : false,
  );
  return (
    <li className="qc_list">
      <Checkbox
        label={quest.title}
        checked={isChecked}
        onChange={() => setCheck(!isChecked)}
      ></Checkbox>
      <div>{quest.status}</div>
    </li>
  );
};
export default QuestCard;
