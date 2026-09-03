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

const REWARD_SUGGESTIONS = {
  "study-group": [
    "Matcha together after class",
    "Bubble tea run",
    "",
    "Cinema: the new Spider-Man!",
    "",
    "Picnic at the botanic garden",
    "Karaoke night",
    "",
    "Weekend trip to Kangaroo Island",
  ],
  household: [
    "Matcha together after class",
    "Bubble tea run",
    "Takeout night",
    "",
    "Movie night",
    "",
    "Dinner together",
    "",
    "Weekend getaway",
  ],
  friends: [
    "Movie night",
    "Picnic day",
    "Beach trip",
    "",
    "Dinner together",
    "",
    "Karaoke night",
    "",
    "Weekend trip",
  ],
  "volunteer-group": [
    "Coffee after volunteering",
    "Team lunch",
    "",
    "Movie night",
    "",
    "Picnic together",
    "Karaoke night",
    "",
    "Brunch on the balcony",
  ],
};

/*
 * Screen 3 specifies fixed Levels 2–10 and XP values. Existing mock parties
 * contain legacy or partial reward ladders, so these creation defaults remain
 * local until the Assessment 2.2 party API is implemented.
 */
export const createRewardRows = (partyType = DEFAULT_PARTY_TYPE) => {
  const suggestions =
    REWARD_SUGGESTIONS[partyType] ?? REWARD_SUGGESTIONS[DEFAULT_PARTY_TYPE];

  return REWARD_LEVELS.map((rewardLevel, index) => ({
    ...rewardLevel,
    reward: suggestions[index] ?? "",
  }));
};

export const TOTAL_REWARD_XP = REWARD_LEVELS.reduce(
  (total, rewardLevel) => total + rewardLevel.xpRequired,
  0,
);
