import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MemberList from "./_components/MemberList/MemberList";
import ButtonContainer from "./_components/ButtonContainer/ButtonContainer";
import InviteMenu from "./_components/InviteMenu/InviteMenu";
import mockData from "./mockData.json";
import "./styles.css";

// TODO: replace with real endpoint when backend is ready
const fetchMemberData = async (partyId) => {
  return mockData;
};

// TODO: DELETE api
const deleteMember = async (partyId, memberId) => {
  return { success: true };
};

// TODO: leave party
const leaveParty = async (partyId) => {
  return { success: true };
};

// TODO: PUT archive
const archiveParty = async (partyId) => {
  return { success: true };
};

const Member = () => {
  const { partyId } = useParams();
  const [memberData, setMemberData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMemberData(partyId)
      .then(setMemberData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [partyId]);

  const handleRemoveMember = async (memberId) => {
    await deleteMember(partyId, memberId);
    setMemberData((prev) => {
      const updated = prev.member.filter((m) => m._id !== memberId);
      return {
        ...prev,
        party: { ...prev.party, memberCount: updated.length },
        member: updated,
      };
    });
  };

  const handleLeaveParty = async () => {
    await leaveParty(partyId);
  };

  const handleArchive = async () => {
    await archiveParty(partyId);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="mbr_body">
      <MemberList
        party={memberData.party}
        members={memberData.member}
        onRemove={handleRemoveMember}
      />
      <ButtonContainer />
      <InviteMenu
        party={memberData.party}
        onLeave={handleLeaveParty}
        onArchive={handleArchive}
      />
    </div>
  );
};

export default Member;
