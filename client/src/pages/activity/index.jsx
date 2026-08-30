import { Outlet } from "react-router-dom";
import { Header } from "../../components";
import "./index.css";

const partyDummyData = {
  userData: {
    id: "userid_1",
  },
  party: {
    _id: "60d5f1111...",
    name: "COMP8011 Group 08",
    memberCount: 5,
    member: [
      {
        _id: "userid_1",
        name: "Lukas",
        initials: "LT",
        role: "leader",
        status: "joined",
        joinedLabel: "Joined 4 March",
        xpContributed: 620,
        isCurrentUser: true,
      },
      {
        _id: "userid_2",
        name: "Yuto",
        initials: "PR",
        role: "member",
        status: "joined",
        joinedLabel: "Joined 4 March",
        xpContributed: 510,
        isCurrentUser: false,
      },
      {
        _id: "userid_3",
        name: "Tai",
        initials: "JM",
        role: "member",
        status: "joined",
        joinedLabel: "Joined 11 March",
        xpContributed: 475,
        isCurrentUser: false,
      },
      {
        _id: "userid_4",
        name: "Cuong",
        initials: "AM",
        role: "member",
        status: "joined",
        joinedLabel: "Joined 19 March",
        xpContributed: 235,
        isCurrentUser: false,
      },
      {
        _id: "userid_5",
        name: "Joey",
        initials: "HN",
        role: "member",
        status: "invited",
        joinedLabel: "Invited 2 August · not joined yet",
        xpContributed: 0,
        isCurrentUser: false,
      },
    ],
    inviteCode: {
      value: "HRJ • 4KM • 92T",
      expiresLabel: "12 August",
    },
    archiving: {
      archiveAtLevel: 10,
      archiveOnLabel: "4 March next year",
    },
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

const ActivityLayout = () => {
  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials="LT" />
      <Outlet context={partyDummyData} />
    </>
  );
};

export default ActivityLayout;
