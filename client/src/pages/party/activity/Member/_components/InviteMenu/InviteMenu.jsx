import { Text, Button } from "../../../../../../components";
import "./InviteMenu.css";
import PartyControl from "../PartyControl/PartyControl.jsx";
import mockData from "./mockData.json"; // From api/parties/join/checkCode
const InviteMenu = () => {
  const formattedCode = mockData.inviteCode.match(/.{1,3}/g);
  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode);
  };
  return (
    <div className="mbr_invite_wrapper">
      <Text as="div" bold={true} className="d" variant="muted">
        INVITE CODE
      </Text>
      <div className="mbr_invite_code">
        {formattedCode.map((codeBlcok, index) => {
          if (index === formattedCode.length - 1) return codeBlcok;
          return codeBlcok + "  • ";
        })}
      </div>
      <Text as="div" variant="muted">
        Anyone with this code can join and see every quest in the party. It
        expires on 12 August, or when you regerate it.
      </Text>
      <div className="mbr_btn_container">
        <Button type="button" variant="secondary" onClick={handleCopyCode}>
          Copy code
        </Button>
        <Button type="button" variant="secondary">
          Regenerate
        </Button>
      </div>
      <PartyControl
        theme="red"
        header="Leaving the party"
        subText="Your 620 XP stays with the party. You'll lose access to every quest, including ones you wrote."
        btnText="Confirm"
      />
      <PartyControl
        header="Archiving"
        subText="This party archives automatically at level 10 or on 4 March next year. You can archive it early."
        btnText="Archive now"
      />
    </div>
  );
};
export default InviteMenu;
