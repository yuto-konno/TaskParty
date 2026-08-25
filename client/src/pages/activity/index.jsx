import { Header } from "../../components";
import ActivitySidebar from "./_components/ActivitySidebar/ActivitySidebar.jsx";
import "./index.css";

const partyDummyData = {
    party: {
      _id: "60d5f1111...",
      name: "COMP8011 Group 08",
      memberCount: 5,
      createdAt: "2026-08-16",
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
        dueDate: "2026-08-16",
        xp: 50,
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
  }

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
      <Header navItems={NAV_ITEMS} userInitials='LT' />
      <div className='activity_body'>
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
