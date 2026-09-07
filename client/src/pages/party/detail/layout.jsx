import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import { Header } from "../../../components";
import { getLevelInfo } from "./constants";
import "./styles.css";
import mockData from "../../../data/mockData.json";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// TODO: replace with real API when backend is ready
// GET /api/party/:partyId
const fetchActivityData = async (partyId) => {
  const party = mockData.parties[partyId];
  if (!party) throw new Error(`Party "${partyId}" not found`);

  const quests = mockData.quests[partyId] ?? [];
  const userContribution = mockData.userContribution[partyId] ?? {
    myRawXP: 0,
    myXp: 0,
    avgXp: 0,
  };
  const recentActivity = mockData.recentActivity[partyId] ?? [];

  // Compute live levelInfo from totalXP using shared constants
  const levelInfo = getLevelInfo(party.totalXP);

  return {
    userData: mockData.userData,
    party: {
      ...party,
      levelInfo: {
        currentLevel: levelInfo.currentLevel,
        currentXP: levelInfo.currentXP,
        nextLevelXP: levelInfo.nextLevelXP ?? 0,
        rewardAtNextLevel: party.rewardAtNextLevel,
        isMaxLevel: levelInfo.isMaxLevel,
      },
    },
    quests,
    userContribution,
    recentActivity,
  };
};

const ActivityLayout = () => {
  const { partyId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchActivityData(partyId)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [partyId]);

  return (
    <>
      <Header logoHref="/" navItems={NAV_ITEMS} userInitials="LT" />
      {loading && <p>Loading…</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && data && <Outlet context={[data, setData]} />}
    </>
  );
};

export default ActivityLayout;
