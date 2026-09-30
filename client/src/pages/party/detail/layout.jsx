import { useEffect, useState, useCallback } from "react";
import { Outlet, useParams } from "react-router-dom";
import { Header } from "../../../components";
import { getLevelInfo } from "./constants";
import "./styles.css";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// TODO: replace with real API when backend is ready
// GET /api/party/detail/:partyId
const fetchActivityData = async (partyId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(
    import.meta.env.VITE_API_URL + "/api/party/detail/" + partyId,
    { headers: { Authorization: "Bearer " + token } },
  );
  if (!res.ok) throw new Error("Failed to load party data");
  const data = await res.json();
  return {
    userData: {
      id: JSON.parse(localStorage.getItem("user") || "{}")._id ?? null,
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

const ActivityLayout = () => {
  const { partyId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchActivityData(partyId)
      .then(setData)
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

  return (
    <>
      <Header
        logoHref="/"
        navItems={NAV_ITEMS}
        userInitials={user.displayName}
      />
      {loading && <p>Loading…</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && data && (
        <Outlet context={[data, setData, reloadData]} />
      )}
    </>
  );
};

export default ActivityLayout;
