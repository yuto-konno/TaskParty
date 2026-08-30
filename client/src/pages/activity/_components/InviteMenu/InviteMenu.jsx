import { Badge, Text } from "../../../../components";
import "./InviteMenu.css";
const InviteMenu = () => {
  const inviteCode = "HRJ • 4KM • 92T";
  return (
    <div className="mbr_invite_wrapper">
      <Text as="div" bold={true} className="d" variant="muted">
        INVITE CODE
      </Text>
      <div className="mbr_invite_code">{inviteCode}</div>
      <Text as="div" variant="muted">
        Anyone with this code can join and see every quest in the party. It
        expires on 12 August, or when you regerate it.
      </Text>
    </div>
  );
};
export default InviteMenu;
