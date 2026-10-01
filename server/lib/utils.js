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

const isLeader = (party, userId) =>
  party.members.some(
    (m) => m.userId.toString() === userId.toString() && m.role === 'leader'
  );

const isMember = (party, userId) =>
  party.members.some((m) => m.userId.toString() === userId.toString());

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

export {
  getInitials,
  generateInviteCode,
  generateToken,
  isLeader,
  isMember,
  computeLevel,
};
