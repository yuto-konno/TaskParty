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
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update members");
  }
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
  return await res.json();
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
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to archive party");
  }
  return await res.json();
};

const Member = () => {
  const navigate = useNavigate();
  const { partyId } = useParams();
  const [partyData, setPartyData, reloadData] = useOutletContext();
  const [memberData, setMemberData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  usePageTitle(partyData?.party?.name);

  useEffect(() => {
    fetchMemberData(partyId)
      .then(setMemberData)
      .catch((err) => setErrors({ member: err.message }))
      .finally(() => setLoading(false));
  }, [partyId]);

  const handleRemoveMember = async (memberId) => {
    setMemberData((prev) => {
      const updated = prev.member.filter((m) => m._id !== memberId);
      return {
        ...prev,
        party: { ...prev.party, memberCount: updated.length },
        member: updated,
      };
    });
    try {
      await saveMembers(partyId, [memberId]);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.removeMember;
        return next;
      });
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        removeMember: err.message || "Cannot remove this member",
      }));
    }
  };

  const handleLeaveParty = async () => {
    try {
      await leaveParty(partyId);
      navigate("/party");
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        leaveParty:
          err.message || "Leader can't leave the party. Archive party instead.",
      }));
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
      setErrors((prev) => ({
        ...prev,
        archive: err.message || "Failed to archive party.",
      }));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (errors?.member) return <p>{errors.member}</p>;
  const currentUser = memberData.member.find((e) => e.isCurrentUser);
  const isCurrentUserLeader = currentUser?.role === "leader";
  return (
    <div className="mbr_body">
      <MemberList
        isLeader={isCurrentUserLeader}
        party={memberData.party}
        members={memberData.member}
        onRemove={handleRemoveMember}
        errors={errors}
      />
      <ButtonContainer isLeader={isCurrentUserLeader} />
      <InviteMenu
        isLeader={isCurrentUserLeader}
        party={memberData.party}
        onLeave={handleLeaveParty}
        onArchive={handleArchive}
        errors={errors}
      />
    </div>
  );
};

export default Member;
