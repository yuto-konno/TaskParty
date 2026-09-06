export const LEVELS = [
  { level: 2, xpForLevel: 20, totalXP: 20 },
  { level: 3, xpForLevel: 40, totalXP: 60 },
  { level: 4, xpForLevel: 60, totalXP: 120 },
  { level: 5, xpForLevel: 80, totalXP: 200 },
  { level: 6, xpForLevel: 100, totalXP: 300 },
  { level: 7, xpForLevel: 120, totalXP: 420 },
  { level: 8, xpForLevel: 140, totalXP: 560 },
  { level: 9, xpForLevel: 160, totalXP: 720 },
  { level: 10, xpForLevel: 180, totalXP: 900 },
];

export function getLevelInfo(totalXP) {
  let currentLevelEntry = null;
  for (const entry of LEVELS) {
    if (totalXP >= entry.totalXP) {
      currentLevelEntry = entry;
    } else {
      break;
    }
  }

  if (!currentLevelEntry) {
    const nextEntry = LEVELS[0]; // level 2
    return {
      currentLevel: 1,
      currentXP: totalXP,
      nextLevelXP: nextEntry.xpForLevel,
      totalXP,
      isMaxLevel: false,
    };
  }

  const maxLevel = LEVELS[LEVELS.length - 1];
  if (currentLevelEntry.level === maxLevel.level) {
    return {
      currentLevel: maxLevel.level,
      currentXP: totalXP - maxLevel.totalXP,
      nextLevelXP: null,
      totalXP,
      isMaxLevel: true,
    };
  }

  const nextEntry = LEVELS.find((e) => e.level === currentLevelEntry.level + 1);
  const xpAtStartOfCurrentLevel = currentLevelEntry.totalXP;
  return {
    currentLevel: currentLevelEntry.level,
    currentXP: totalXP - xpAtStartOfCurrentLevel,
    nextLevelXP: nextEntry.xpForLevel,
    totalXP,
    isMaxLevel: false,
  };
}
