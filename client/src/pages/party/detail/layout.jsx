import { useEffect, useState, useCallback, useRef } from "react";
import { Navigate, Outlet, useParams } from "react-router-dom";
import { Header } from "../../../components";
import "./styles.css";
import { API_BASE_URL } from "../../../utils/constants";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// GET /api/party/detail/:partyId
const fetchActivityData = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE_URL}/api/party/detail/${partyId}`, {
    headers: { Authorization: "Bearer " + token },
  });
  if (!res.ok) throw new Error("Failed to load party data");
  const data = await res.json();
  return {
    userData: {
      _id: data.userData?._id,
    },
    party: {
      ...data.party,
      levelInfo: data.party.levelInfo,
    },
    quests: data.quests,
    userContribution: data.userContribution,
    recentActivity: data.recentActivity,
  };
};

const announceActivity = (text) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.lang = "en-AU";
  window.speechSynthesis.speak(utterance);
};

const ActivityLayout = () => {
  const { partyId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const lastActivityIdRef = useRef(null);
  const isFirstLoadRef = useRef(true);

  const checkAndAnnounceActivity = useCallback((newActivityList) => {
    const srPrefs = JSON.parse(
      localStorage.getItem("screenReaderPrefs") || "{}",
    );
    if (!(srPrefs.announceOtherMembersActivity ?? false)) return;
    if (!newActivityList || newActivityList.length === 0) return;

    const latest = newActivityList[0];

    if (isFirstLoadRef.current) {
      lastActivityIdRef.current = latest._id?.toString();
      isFirstLoadRef.current = false;
      return;
    }

    if (latest._id?.toString() === lastActivityIdRef.current) return;

    if (latest.userName === "You") {
      lastActivityIdRef.current = latest._id?.toString();
      return;
    }

    const name = latest.userName || "Someone";
    const action = latest.action;
    let text;
    if (action === "completed") text = `${name} completed ${latest.target}`;
    else if (action === "created") text = `${name} created a task`;
    else if (action === "claimed") text = `${name} claimed a task`;
    else text = `${name} ${action} ${latest.target}`;

    lastActivityIdRef.current = latest._id?.toString();
    announceActivity(text);
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchActivityData(partyId)
      .then((fetchedData) => {
        setData(fetchedData);
        checkAndAnnounceActivity(fetchedData.recentActivity ?? []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [partyId]);
  const reloadData = useCallback(async () => {
    try {
      const freshData = await fetchActivityData(partyId);
      setData(freshData);
    } catch (err) {
      console.error("reload failed:", err);
    }
  }, [partyId]);

  useEffect(() => {
    const srPrefs = JSON.parse(
      localStorage.getItem("screenReaderPrefs") || "{}",
    );
    if (!(srPrefs.announceOtherMembersActivity ?? false)) return;
    if (!partyId) return;

    const poll = async () => {
      try {
        const fresh = await fetchActivityData(partyId);
        checkAndAnnounceActivity(fresh.recentActivity ?? []);
        setData((prev) =>
          prev
            ? {
                ...prev,
                recentActivity: fresh.recentActivity ?? prev.recentActivity,
              }
            : prev,
        );
      } catch {
        // ignore check poll errors
      }
    };

    const intervalId = setInterval(poll, 30000);
    return () => clearInterval(intervalId);
  }, [partyId, checkAndAnnounceActivity]);

  if (!loading && !error && data?.party?.isArchived) {
    return <Navigate to="/archive" replace />;
  }
  
  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={user.displayName} />
      {loading && <p>Loading…</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && data && (
        <Outlet context={[data, setData, reloadData]} />
      )}
    </>
  );
};

export default ActivityLayout;
