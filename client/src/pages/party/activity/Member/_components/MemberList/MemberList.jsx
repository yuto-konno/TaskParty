import { useOutletContext } from "react-router-dom";
import { Avatar, Text, Badge, Button } from "../../../../../../components";
import "./MemberList.css";
const MemberList = () => {
  const [data, setData] = useOutletContext();
  const { party } = data;
  const { member } = party;
  function handleRemove(person) {
    setData((prev) => {
      const newMember = prev.party.member.filter((m) => m._id !== person._id);
      return {
        ...prev,
        party: {
          ...prev.party,
          member: newMember,
          memberCount: newMember.length,
        },
      };
    });
  }

  return (
    <>
      <div className="mbr_header">
        <Text as="div" bold={true} className="dsb_header">
          Member
        </Text>
        <Text className="dsb_secondary_text">
          {party.name} • {party.memberCount} members
        </Text>
      </div>
      <ul className="mbr_ul">
        {member.map((person, index) => {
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
                {person.role == "leader" ? (
                  <Badge variant="leader">Party Leader</Badge>
                ) : (
                  <Badge variant="member">Member</Badge>
                )}
                {!person.isCurrentUser && (
                  <Button
                    onClick={() => handleRemove(person, index)}
                    variant="secondary"
                    className="mbr_delete_btn"
                  >
                    X
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </ul>
    </>
  );
};

export default MemberList;
