import { useOutletContext } from "react-router-dom";
import { Avatar, Text } from "../../../../components";
import "./MemberList.css";
const MemberList = () => {
  const { member } = useOutletContext().party;
  return (
    <ul className="mbr_ul">
      {member.map((person) => {
        return (
          <div className="mbr_card" key={person._id}>
            <div className="mbr_list_left">
              <Avatar initials={person.initials}></Avatar>
              <div className="mbr_list_text">
                <Text as="div" bold={true} size="lg">
                  {person.name} {person.isCurrentUser && "(you)"}
                </Text>
                <Text className="dsb_secondary_text">
                  {person.joinedLabel} • {person.xpContributed} XP contributed
                </Text>
              </div>
            </div>
            <div className="mbr_list_right">
              {person.isCurrentUser ? "Party Leader" : "Just a member"}
            </div>
          </div>
        );
      })}
    </ul>
  );
};

export default MemberList;
