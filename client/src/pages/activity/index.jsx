import { Outlet } from "react-router-dom";
import { Header } from "../../components";
import "./index.css";
import mockData from "./mockdata.json";
const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/activity" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const ActivityLayout = () => {
  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials="LT" />
      <Outlet context={mockData} />
    </>
  );
};

export default ActivityLayout;
