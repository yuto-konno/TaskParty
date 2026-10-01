import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MemberList from "./_components/MemberList/MemberList";
import ButtonContainer from "./_components/ButtonContainer/ButtonContainer";
import InviteMenu from "./_components/InviteMenu/InviteMenu";
import "./styles.css";

// Thay fetchMemberData:
const fetchMemberData = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    import.meta.env.VITE_API_URL + "/api/party/detail/" + partyId + "/members",
    { headers: { Authorization: "Bearer " + token } },
  );
  if (!res.ok) throw new Error("Failed to load members");
  return res.json();
  // Returns: { party: { _id, name, memberCount, inviteCode, ... },
  //            member: [{ _id, name, initials, role, status, joinedLabel, xpContributed, isCurrentUser }] }
};

// Thay deleteMember:
const deleteMember = async (partyId, memberId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    import.meta.env.VITE_API_URL + "/api/party/" + partyId + "/members",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ removeIds: [memberId] }),
    },
  );
  if (!res.ok) throw new Error("Failed to remove member");
  return res.json();
};

// Thay leaveParty:
const leaveParty = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    import.meta.env.VITE_API_URL +
      "/api/party/" +
      partyId +
      "/members/leaveParty",
    {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
    },
  );
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to leave party");
  }
  return res.json();
};

// Thay archiveParty:
const archiveParty = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    import.meta.env.VITE_API_URL + "/api/party/" + partyId + "/members/archive",
    {
      method: "PUT",
      headers: { Authorization: "Bearer " + token },
    },
  );
  if (!res.ok) throw new Error("Failed to archive party");
  return res.json();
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
