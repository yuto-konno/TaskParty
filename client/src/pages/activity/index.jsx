import { Header } from "../../components";
import ActivitySidebar from "./_components/ActivitySidebar/ActivitySidebar.jsx";
import LeftNav from "./_components/LeftNav/LeftNav.jsx";
import Dashboard from "./_components/Dashboard/Dashboard.jsx";
import "./index.css";

const partyDummyData = {
  userData: {
    id: "userid_1",
  },
  party: {
    _id: "60d5f1111...",
    name: "COMP8011 Group 08",
    memberCount: 5,
    createdAt: "2026-08-16",
    currentUserId: "userid_1",
    levelInfo: {
      currentLevel: 7,
      currentXP: 95,
      nextLevelXP: 140,
      rewardAtNextLevel: "Karaoke night",
    },
  },
  questsSummary: {
    all: 5,
    mine: 2,
    unclaimed: 1,
    done: 1,
  },
  quests: [
    {
      _id: "task_01",
      title: "Create the UX/UI Wireframes",
      status: "uncompleted",
      assignedTo: "userid_1",
      assignedToName: "You",
      dueDate: "2026-08-16",
      xp: 50,
    },
    {
      _id: "task_02",
      title: "Draft the API contract for the quests endpoint",
      status: "uncompleted",
      assignedTo: "userid_1",
      assignedToName: "You",
      dueDate: "2026-08-20",
      xp: 40,
    },
    {
      _id: "task_03",
      title: "Book the room for Thursday",
      status: "uncompleted",
      assignedTo: null,
      assignedToName: null,
      dueDate: "2026-08-27",
      xp: 15,
    },
    {
      _id: "task_04",
      title: "Bring the food to group meeting",
      status: "completed",
      assignedTo: "userid_2",
      assignedToName: "Yuto",
      dueDate: "2026-08-18",
      xp: 20,
    },
    {
      _id: "task_05",
      title: "Summarise the SolarWinds case study",
      status: "uncompleted",
      assignedTo: "userid_3",
      assignedToName: "Tai",
      dueDate: "2026-08-22",
      xp: 35,
    },
  ],
  userContribution: {
    myXp: 28,
    avgXp: 20,
    totalXp: 100,
  },
  recentActivity: [
    {
      _id: "act_01",
      userName: "Tai",
      action: "completed",
      target: "Summarise the SolarWinds case study",
      timeLabel: "2 hours ago",
    },
    {
      _id: "act_02",
      userName: "Yuto",
      action: "claimed",
      target: "Bring the food to group meeting",
      timeLabel: "Yesterday",
    },
    {
      _id: "act_03",
      userName: "You",
      action: "created",
      target: "Book the room for Thursday",
      timeLabel: "Monday",
    },
  ],
};

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/activity" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const Activity = () => {
  const { party, userContribution, recentActivity } = partyDummyData;

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials="LT" />
      <div className="activity_body">
        <LeftNav />
        <Dashboard partyData={partyDummyData} />
        <ActivitySidebar
          levelInfo={party.levelInfo}
          userContribution={userContribution}
          recentActivity={recentActivity}
          memberCount={party.memberCount}
        />
      </div>
    </>
  );
};
export default Activity;
