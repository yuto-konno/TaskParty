export const DEFAULT_PARTY_TYPE = "study-group";

export const PARTY_TYPE_OPTIONS = [
  { value: "study-group", label: "Study Group" },
  { value: "household", label: "Household" },
  { value: "friends", label: "Friends" },
  { value: "volunteer-group", label: "Volunteer Group" },
];

const REWARD_LEVELS = [
  { level: 2, xpRequired: 20 },
  { level: 3, xpRequired: 40 },
  { level: 4, xpRequired: 60 },
  { level: 5, xpRequired: 80 },
  { level: 6, xpRequired: 100 },
  { level: 7, xpRequired: 120 },
  { level: 8, xpRequired: 140 },
  { level: 9, xpRequired: 160 },
  { level: 10, xpRequired: 180 },
];

export const createEmptyRewardRows = () =>
  REWARD_LEVELS.map((rewardLevel) => ({
    ...rewardLevel,
    reward: "",
  }));

export const TOTAL_REWARD_XP = REWARD_LEVELS.reduce(
  (total, rewardLevel) => total + rewardLevel.xpRequired,
  0,
);
