import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../../components";
import "./index.css";
import mockData from "./mockData.json";
const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/activity" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const ActivityLayout = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setData(mockData);
    setLoading(false);
  }, [data]);
  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials="LT" />
      {loading ? <p>Loading...</p> : <Outlet context={data} />}
    </>
  );
};

export default ActivityLayout;
