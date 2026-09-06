import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import { Header } from "../../../components";
import "./styles.css";
import mockData from "./mockData.json";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/activity" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// TODO: replace with real endpoint when backend is ready
const fetchActivityData = async (partyId) => {
  // await
  return mockData;
};

const ActivityLayout = () => {
  const { partyId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivityData(partyId)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [partyId]);

  return (
    <>
      <Header logoHref="/" navItems={NAV_ITEMS} userInitials="LT" />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && <Outlet context={[data, setData]} />}
    </>
  );
};

export default ActivityLayout;
