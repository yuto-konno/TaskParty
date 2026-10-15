import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import MemberList from "./_components/MemberList/MemberList";
import ButtonContainer from "./_components/ButtonContainer/ButtonContainer";
import InviteMenu from "./_components/InviteMenu/InviteMenu";
import "./styles.css";
import { API_BASE_URL } from "../../../../utils/constants";
import { usePageTitle } from "../../../../hooks/usePageTitle";

const fetchMemberData = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member`,
    { headers: { Authorization: "Bearer " + token } },
  );
  if (!res.ok) throw new Error("Failed to load members");
  return await res.json();
};

const saveMembers = async (partyId, removeIds) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ removeIds }),
    },
  );
  if (!res.ok) throw new Error("Failed to update members");
  return res.json();
};

const saveInviteCode = async (partyId, code) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member/saveCode`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ code }),
    },
  );
  if (!res.ok) throw new Error("Failed to save invite code");
  return res.json();
};

const leaveParty = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member/leaveParty`,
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

const archiveParty = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    `${API_BASE_URL}/api/party/detail/${partyId}/member/archive`,
    {
      method: "PUT",
      headers: { Authorization: "Bearer " + token },
    },
  );
  if (!res.ok) throw new Error("Failed to archive party");
  return res.json();
};

const Member = () => {
  const navigate = useNavigate();
  const { partyId } = useParams();
  const [partyData, setPartyData, reloadData] = useOutletContext();
  const [memberData, setMemberData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [leaveError, setLeaveError] = useState(null);
  const [pendingRemoveIds, setPendingRemoveIds] = useState([]);

  const [pendingCode, setPendingCode] = useState(null);

  const methods = useForm();

  usePageTitle(partyData?.party?.name);

  useEffect(() => {
    fetchMemberData(partyId)
      .then(setMemberData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [partyId]);

  const handleRemoveMember = async (memberId) => {
    setPendingRemoveIds((prev) =>
      prev.includes(memberId) ? prev : [...prev, memberId],
    );
    setMemberData((prev) => {
      const updated = prev.member.filter((m) => m._id !== memberId);
      return {
        ...prev,
        party: { ...prev.party, memberCount: updated.length },
        member: updated,
      };
    });
    await saveMembers(partyId, [memberId]);
  };

  const handleCodeChange = (newCode) => {
    setPendingCode(newCode);
  };

  const handleSave = methods.handleSubmit(async () => {
    const tasks = [];

    if (pendingRemoveIds.length > 0) {
      tasks.push(saveMembers(partyId, pendingRemoveIds));
    }

    if (pendingCode !== null) {
      tasks.push(saveInviteCode(partyId, pendingCode));
    }

    await Promise.all(tasks);

    setPendingRemoveIds([]);
    setPendingCode(null);
  });

  const handleLeaveParty = async () => {
    setLeaveError(null);
    try {
      await leaveParty(partyId);
      navigate("/party");
    } catch (err) {
      setLeaveError("Leader can't leave the party. Archive party instead.");
    }
  };

  const handleArchive = async () => {
    try {
      await archiveParty(partyId);
      const archivedName = memberData?.party?.name || partyData?.party?.name;
      navigate("/archive", {
        replace: true,
        state: { archivedName },
      });
    } catch (err) {
      setError(err.message || "Failed to archive party.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  const currentUser = memberData.member.find((e) => e.isCurrentUser);
  const isCurrentUserLeader = currentUser.role == "leader";
  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSave} noValidate>
        <div className="mbr_body">
          <MemberList
            isLeader={isCurrentUserLeader}
            party={memberData.party}
            members={memberData.member}
            onRemove={handleRemoveMember}
            isLeader
          />
          <ButtonContainer isLeader={isCurrentUserLeader} />
          <InviteMenu
            isLeader={isCurrentUserLeader}
            party={memberData.party}
            onLeave={handleLeaveParty}
            onArchive={handleArchive}
            onCodeChange={handleCodeChange}
            leaveError={leaveError}
          />
        </div>
      </form>
    </FormProvider>
  );
};

export default Member;
