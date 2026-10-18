import PropTypes from "prop-types";
import { Avatar, Text, Badge, Button } from "../../../../../../components";
import "./MemberList.css";

const MemberList = ({ isLeader, party, members, onRemove, errors }) => {
  const currentUser = members.find((e) => e.isCurrentUser);
  const isCurrentUserLeader = currentUser.role == "leader";
  return (
    <>
      <div className="mbr_header">
        <Text as="div" bold className="dsb_header">
          Member
        </Text>
        <Text className="dsb_secondary_text">
          {party.name} • {party.memberCount} members
        </Text>
      </div>
      {errors?.removeMember && (
        <Text as="div" variant="error" bold>
          {errors.removeMember}
        </Text>
      )}
      <ul className="mbr_ul">
        {members.map((person) => (
          <div className="mbr_card" key={person._id}>
            <div className="mbr_list_left">
              <Avatar initials={person.initials} />
              <div className="mbr_list_text">
                <Text as="div" bold size="lg">
                  {person.name} {person.isCurrentUser && "(you)"}
                </Text>
                <Text className="dsb_secondary_text">
                  {person.joinedLabel} • {person.xpContributed} XP contributed
                </Text>
              </div>
            </div>
            <div className="mbr_list_right">
              {person.role === "leader" ? (
                <Badge variant="leader">Party Leader</Badge>
              ) : (
                <Badge variant="member">Member</Badge>
              )}
              {isCurrentUserLeader && !person.isCurrentUser && (
                <Button
                  onClick={() => onRemove(person._id)}
                  variant="secondary"
                  className="mbr_delete_btn"
                >
                  X
                </Button>
              )}
            </div>
          </div>
        ))}
      </ul>
    </>
  );
};

MemberList.propTypes = {
  isLeader: PropTypes.bool,
  party: PropTypes.shape({
    name: PropTypes.string.isRequired,
    memberCount: PropTypes.number.isRequired,
  }).isRequired,
  members: PropTypes.array.isRequired,
  onRemove: PropTypes.func.isRequired,
  errors: PropTypes.object,
};

export default MemberList;
