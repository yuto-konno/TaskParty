import dotenv from 'dotenv';
dotenv.config({ override: true });

import connectDB from '../config/db.js';
import User from '../models/User.js';
import Party from '../models/Party.js';
import Task from '../models/Task.js';
import { generateInviteCode } from '../lib/utils.js';

const LEVELS = [
  { level: 2, xpRequired: 20, reward: 'Matcha together' },
  { level: 3, xpRequired: 40, reward: 'Bubble tea run' },
  { level: 4, xpRequired: 60, reward: '' },
  { level: 5, xpRequired: 80, reward: 'Cinema night' },
  { level: 6, xpRequired: 100, reward: '' },
  { level: 7, xpRequired: 120, reward: 'Picnic at the garden' },
  { level: 8, xpRequired: 140, reward: 'Karaoke night' },
  { level: 9, xpRequired: 160, reward: '' },
  { level: 10, xpRequired: 180, reward: 'Brunch on the balcony' },
];

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Party.deleteMany();
  await Task.deleteMany();
  console.log('Cleared existing data.');

  const users = await User.create([
    { displayName: 'Tai', email: 'tai@test.com', password: 'pass1password1' },
    {
      displayName: 'Thach',
      email: 'thach@test.com',
      password: 'pass2password2',
    },
    {
      displayName: 'Malcolm',
      email: 'malcolm@test.com',
      password: 'pass3password3',
    },
    { displayName: 'Yuto', email: 'yuto@test.com', password: 'pass4password4' },
    { displayName: 'Quan', email: 'quan@test.com', password: 'pass5password5' },
  ]);

  const [tai, thach, malcolm] = users;

  const party1 = await Party.create({
    name: 'COMP8011 Group 08',
    partyType: 'study-group',
    levels: LEVELS,
    members: [
      { userId: tai._id, role: 'leader', xpContributed: 0 },
      { userId: thach._id, role: 'member', xpContributed: 0 },
      { userId: malcolm._id, role: 'member', xpContributed: 0 },
    ],
    inviteCode: generateInviteCode(),
  });

  await Task.create([
    {
      partyId: party1._id,
      title: 'Draft API contract',
      points: 25,
      status: 'open',
      createdBy: tai._id,
      dueDate: new Date('2026-08-22'),
    },
    {
      partyId: party1._id,
      title: 'Take the bins out',
      points: 10,
      status: 'in_progress',
      createdBy: tai._id,
      claimedBy: thach._id,
      claimedAt: new Date(),
      dueDate: new Date('2026-08-17'),
    },
    {
      partyId: party1._id,
      title: 'Book the room',
      points: 10,
      status: 'completed',
      createdBy: tai._id,
      claimedBy: malcolm._id,
      claimedAt: new Date(),
      completedAt: new Date(),
      dueDate: new Date('2026-08-15'),
    },
  ]);

  console.log('  tai / pass1password1  (leader)');
  console.log('  thach / pass2password2  (member)');
  console.log('  quan / pass5password5  (stranger - no party)');
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
