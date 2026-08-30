import { Text } from "../../components";
import { useOutletContext } from "react-router-dom";
import MemberList from "./_components/MemberList/MemberList";
const Member = () => {
  const partyData = useOutletContext();
  const { party } = partyData;
  return (
    <div className="mbr_body">
      <div className="mbr_left">
        <Text as="div" bold={true} className="dsb_header">
          Member
        </Text>
        <Text className="dsb_secondary_text">
          {party.name} • {party.memberCount} members
        </Text>
        <MemberList></MemberList>
      </div>
      <div className="mbr_right">Hey</div>
    </div>
  );
};

export default Member;
