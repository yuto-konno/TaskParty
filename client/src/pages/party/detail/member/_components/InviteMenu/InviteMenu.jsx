import { useState } from "react";
import PropTypes from "prop-types";
import { Text, Button } from "../../../../../../components";
import PartyControl from "../PartyControl/PartyControl";
import "./InviteMenu.css";
import { API_BASE_URL } from "../../../../../../utils/constants";

const regenerateCode = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member/checkCode`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!res.ok) throw new Error("Failed to generate code");
  return await res.json();
};

const InviteMenu = ({ party, onLeave, onArchive, onCodeChange }) => {
  const [inviteCode, setInviteCode] = useState(party.inviteCode);
  const [isGenerating, setIsGenerating] = useState(false);

  const formattedCode = inviteCode.match(/.{1,3}/g) ?? [];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode);
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await regenerateCode(party._id);

      setInviteCode(result.newCode);
      onCodeChange?.(result.newCode);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="mbr_invite_wrapper">
      <Text as="div" bold variant="muted">
        INVITE CODE
      </Text>
      <div className="mbr_invite_code">
        {formattedCode.map((block, index) =>
          index === formattedCode.length - 1 ? block : block + "  • ",
        )}
      </div>
      <Text as="div" variant="muted">
        Anyone with this code can join and see every quest in the party. It
        expires on {party.inviteCodeExpiresLabel}, or when you regenerate it.
      </Text>
      <div className="mbr_btn_container">
        <Button type="button" variant="secondary" onClick={handleCopyCode}>
          Copy code
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={isGenerating}
          onClick={handleRegenerate}
        >
          {isGenerating ? "Generating…" : "Regenerate"}
        </Button>
      </div>
      <PartyControl
        theme="red"
        header="Leaving the party"
        subText="Your XP stays with the party. You'll lose access to every quest, including ones you wrote."
        btnText="Leave this party"
        onClick={onLeave}
      />
      <PartyControl
        header="Archiving"
        subText={`This party archives automatically at level ${party.archiveAtLevel} or on ${party.archiveDateLabel}. You can archive it early.`}
        btnText="Archive now"
        onClick={onArchive}
      />
    </div>
  );
};

InviteMenu.propTypes = {
  party: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    inviteCode: PropTypes.string.isRequired,
    inviteCodeExpiresLabel: PropTypes.string.isRequired,
    archiveAtLevel: PropTypes.number.isRequired,
    archiveDateLabel: PropTypes.string.isRequired,
  }).isRequired,
  onLeave: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
  /** Called with the newly generated code so the parent can save it on Submit */
  onCodeChange: PropTypes.func,
};

export default InviteMenu;
