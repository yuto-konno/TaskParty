import jwt from 'jsonwebtoken';

const INVITE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';

// 2 char initials
const getInitials = (name) => {
  const parts = (name || '').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

// Ex : 123456789
const generateInviteCode = () =>
  Array.from(
    { length: 9 },
    () => INVITE_CHARS[Math.floor(Math.random() * INVITE_CHARS.length)]
  ).join('');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

// members.userId may be populated (a User doc) or a raw ObjectId
const memberId = (m) => (m.userId._id ?? m.userId).toString();

const isLeader = (party, userId) =>
  party.members.some(
    (m) => memberId(m) === userId.toString() && m.role === 'leader'
  );

const isMember = (party, userId) =>
  party.members.some((m) => memberId(m) === userId.toString());

const computeLevel = (xpTotal, levels) => {
  let currentLevel = 1;
  let cumulative = 0;
  for (const item of levels) {
    cumulative += item.xpRequired;
    if (xpTotal < cumulative) break;
    currentLevel = item.level;
  }
  return currentLevel;
};

const getLevelProgress = (xpTotal, levels) => {
  const sorted = [...levels].sort((a, b) => a.level - b.level);
  let currentLevel = 1;
  let xpAtStartOfLevel = 0;
  for (const item of sorted) {
    if (xpTotal < xpAtStartOfLevel + item.xpRequired) break;
    xpAtStartOfLevel += item.xpRequired;
    currentLevel = item.level;
  }
  const nextLevelEntry = sorted.find((l) => l.level > currentLevel) || null;
  return {
    currentLevel,
    currentXP: Math.max(0, xpTotal - xpAtStartOfLevel),
    nextLevelXP: nextLevelEntry ? nextLevelEntry.xpRequired : 0,
    nextLevelEntry,
    isMaxLevel: !nextLevelEntry,
  };
};

// "4 March" style label for dates shown in the UI
const formatDateLabel = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

const timeAgo = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(date));
};

export {
  getInitials,
  generateInviteCode,
  generateToken,
  isLeader,
  isMember,
  computeLevel,
  getLevelProgress,
  formatDateLabel,
  timeAgo,
};
