import { useOutletContext } from "react-router-dom";
import { Avatar, Button, Text, Badge } from "../../../../components";
import KebabMenu from "../KebabMenu/KebabMenu";
import "./MemberList.css";
const MemberList = () => {
  const partyData = useOutletContext();
  const { party } = partyData;

  const { member } = useOutletContext().party;

  function handlePromote(person) {
    console.log("promote member", person._id);
  }
  function handleRemove(person) {
    console.log("remove member", person._id);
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
                {person.role == "leader" ? (
                  <Badge variant="leader">Party Leader</Badge>
                ) : (
                  <Badge variant="member">Member</Badge>
                )}
                {!person.isCurrentUser && (
                  <KebabMenu
                    ariaLabel={`Options for ${person.name}`}
                    items={[
                      {
                        label: "Promote to leader",
                        onClick: () => handlePromote(person),
                      },
                      {
                        label: "Remove from party",
                        onClick: () => handleRemove(person),
                      },
                    ]}
                  />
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
