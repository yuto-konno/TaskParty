import mongoose from 'mongoose';
import Party from '../models/Party.js';
import Task from '../models/Task.js';
import {
  generateInviteCode,
  getInitials,
  isLeader,
  isMember,
} from '../lib/utils.js';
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

// Parties start at level 1; each level entry's xpRequired is added on top of the previous
const computeLevel = (xpTotal, levels) => {
  let level = 1;
  let cumulative = 0;
  for (const l of [...levels].sort((a, b) => a.level - b.level)) {
    cumulative += l.xpRequired;
    if (xpTotal < cumulative) break;
    level = l.level;
  }
  return level;
};

// ─── getPartyTasks ────────────────────────────────────────────────────────────
// GET /api/party/:partyId/tasks  [protect]
// Backend calculates XP, level, contribution. Frontend only displays the result.
export const getPartyTasks = async (req, res) => {
  try {
    const { partyId } = req.params;
    const userData = req.user;
    const party = await Party.findById(partyId).populate(
      'members.userId',
      'displayName'
    );
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isMember(party, req.user._id))
      return res.status(403).json({ error: 'Access denied: not a member' });

    const tasks = await Task.find({ partyId })
      .populate('claimedBy', 'displayName')
      .populate('createdBy', 'displayName')
      .sort({ dueDate: 1 });

    // ── XP contribution (Backend calculates, Frontend only displays) ──────────
    const currentMember = party.members.find(
      (m) => m.userId._id.toString() === req.user._id.toString()
    );
    const myRawXP = currentMember ? currentMember.xpContributed : 0;
    const myXp =
      party.xpTotal > 0 ? Math.round((myRawXP / party.xpTotal) * 100) : 0;
    const avgXp =
      party.members.length > 0
        ? Math.round(party.xpTotal / party.members.length)
        : 0;

    // ── Level calculation ─────────────────────────────────────────────────────
    const currentLevel = computeLevel(party.xpTotal, party.levels);
    const nextLevelEntry = party.levels.find((l) => l.level > currentLevel);
    const cumulativeXpForCurrentLevel = party.levels
      .filter((l) => l.level <= currentLevel)
      .reduce((sum, l) => sum + l.xpRequired, 0);
    const currentXP =
      party.xpTotal -
      (cumulativeXpForCurrentLevel -
        (party.levels.find((l) => l.level === currentLevel)?.xpRequired || 0));

    // ── Format quests ─────────────────────────────────────────────────────────
    const quests = tasks.map((t) => ({
      _id: t._id,
      title: t.title,
      status: t.status === 'completed' ? 'completed' : 'uncompleted',
      assignedTo: t.claimedBy ? t.claimedBy._id : null,
      assignedToName: t.claimedBy
        ? t.claimedBy._id.toString() === req.user._id.toString()
          ? 'You'
          : t.claimedBy.displayName
        : null,
      dueDate: t.dueDate,
      xp: t.points,
    }));

    // ── Recent activity (top 10, sorted by updatedAt DESC) ───────────────────
    const recentTasks = await Task.find({ partyId })
      .populate('claimedBy', 'displayName')
      .populate('createdBy', 'displayName')
      .sort({ updatedAt: -1 })
      .limit(10);

    const recentActivity = recentTasks.map((t) => {
      let action;
      let actor;
      if (t.status === 'completed' && t.claimedBy) {
        action = 'completed';
        actor = t.claimedBy;
      } else if (t.status === 'in_progress' && t.claimedBy) {
        action = 'claimed';
        actor = t.claimedBy;
      } else {
        action = 'created';
        actor = t.createdBy;
      }
      const userName = actor
        ? actor._id.toString() === req.user._id.toString()
          ? 'You'
          : actor.displayName
        : 'Unknown';
      return {
        _id: t._id,
        userName,
        action,
        target: t.title,
        timeLabel: timeAgo(t.updatedAt),
      };
    });

    return res.status(200).json({
      userData: userData,
      party: {
        _id: party._id,
        name: party.name,
        memberCount: party.members.length,
        totalXP: party.xpTotal,
        createdAt: party.createdAt,
        levelInfo: {
          currentLevel,
          currentXP: Math.max(0, currentXP),
          nextLevelXP: nextLevelEntry ? nextLevelEntry.xpRequired : 0,
          rewardAtNextLevel: nextLevelEntry ? nextLevelEntry.reward : '',
          isMaxLevel: currentLevel >= 10,
        },
      },
      quests,
      userContribution: { myRawXP, myXp, avgXp },
      recentActivity,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── updatePartyTask ──────────────────────────────────────────────────────────
// PUT /api/party/:partyId/task  [protect]
// Body: { taskId, status: 'open' | 'in_progress' | 'completed' }
export const updatePartyTask = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { taskId, status } = req.body;

    if (!taskId) return res.status(400).json({ error: 'taskId required' });
    if (!['open', 'in_progress', 'completed'].includes(status))
      return res
        .status(400)
        .json({ error: 'status must be open, in_progress, or completed' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isMember(party, req.user._id))
      return res.status(403).json({ error: 'Access denied: not a member' });

    // Only leader can uncheck (set back to open or in_progress)
    if (
      (status === 'open' || status === 'in_progress') &&
      !isLeader(party, req.user._id)
    )
      return res
        .status(403)
        .json({ error: 'Only the party leader can uncheck tasks' });

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.partyId.toString() !== partyId)
      return res
        .status(400)
        .json({ error: 'Task does not belong to this party' });

    const wasCompleted = task.status === 'completed';
    const willComplete = status === 'completed';

    task.status = status;

    if (willComplete && !wasCompleted) {
      task.completedAt = new Date();
      if (!task.claimedBy) {
        task.claimedBy = req.user._id;
        task.claimedAt = new Date();
      }
      party.xpTotal += task.points;
      const memberEntry = party.members.find(
        (m) =>
          m.userId.toString() ===
          (task.claimedBy?.toString() || req.user._id.toString())
      );
      if (memberEntry) memberEntry.xpContributed += task.points;
    } else if (!willComplete && wasCompleted) {
      // Capture the claimant before clearing it so XP is deducted from the right member
      const memberId = task.claimedBy?.toString() || req.user._id.toString();
      task.completedAt = null;
      if (status === 'open') {
        task.claimedBy = null;
        task.claimedAt = null;
      }
      party.xpTotal = Math.max(0, party.xpTotal - task.points);
      const memberEntry = party.members.find(
        (m) => m.userId.toString() === memberId
      );
      if (memberEntry)
        memberEntry.xpContributed = Math.max(
          0,
          memberEntry.xpContributed - task.points
        );
    } else if (status === 'open') {
      task.claimedBy = null;
      task.claimedAt = null;
    } else if (status === 'in_progress' && !task.claimedBy) {
      task.claimedBy = req.user._id;
      task.claimedAt = new Date();
    }

    await task.save();
    await party.save();

    return res.status(200).json({ task, party });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// ─── deletePartyTask ──────────────────────────────────────────────────────────
// DELETE /api/party/:partyId/task  [protect]
// Body: { taskId }
export const deletePartyTask = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { taskId } = req.body;

    if (!taskId) return res.status(400).json({ error: 'taskId required' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can delete tasks' });

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.partyId.toString() !== partyId)
      return res
        .status(400)
        .json({ error: 'Task does not belong to this party' });

    // Subtract XP if the task was already completed
    if (task.status === 'completed') {
      party.xpTotal = Math.max(0, party.xpTotal - task.points);
      const memberId = task.claimedBy?.toString();
      if (memberId) {
        const memberEntry = party.members.find(
          (m) => m.userId.toString() === memberId
        );
        if (memberEntry)
          memberEntry.xpContributed = Math.max(
            0,
            memberEntry.xpContributed - task.points
          );
      }
      await party.save();
    }

    await Task.findByIdAndDelete(taskId);

    return res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── createPartyTask ──────────────────────────────────────────────────────────
// POST /api/party/:partyId/task/create  [protect]
// Body: { title, description?, points, dueDate?, assignTo? }
export const createPartyTask = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { title, description, points, dueDate, assignTo } = req.body;

    if (!title) return res.status(400).json({ error: 'title is required' });
    if (![10, 25, 50, 100].includes(Number(points)))
      return res
        .status(400)
        .json({ error: 'points must be 10, 25, 50, or 100' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can create tasks' });

    const taskData = {
      partyId,
      title,
      description: description || '',
      points: Number(points),
      createdBy: req.user._id,
      status: 'open',
      dueDate: dueDate ? new Date(dueDate) : null,
    };

    if (assignTo) {
      const assignedMember = party.members.find(
        (m) => m.userId.toString() === assignTo.toString()
      );
      if (!assignedMember)
        return res
          .status(400)
          .json({ error: 'assignTo user is not a member of this party' });
      taskData.status = 'in_progress';
      taskData.claimedBy = assignTo;
      taskData.claimedAt = new Date();
    }

    const task = await Task.create(taskData);
    await task.populate('claimedBy', 'displayName');
    await task.populate('createdBy', 'displayName');

    return res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── getTaskMembers ───────────────────────────────────────────────────────────
// GET /api/party/detail/:partyId/task/members  [protect]
export const getTaskMembers = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId).populate(
      'members.userId',
      'displayName'
    );
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isMember(party, req.user._id))
      return res.status(403).json({ error: 'Access denied: not a member' });

    const members = [
      { value: '', label: 'Anyone in the party' },
      ...party.members.map((m) => ({
        value: m.userId._id.toString(),
        label:
          m.userId._id.toString() === req.user._id.toString()
            ? `${m.userId.displayName} (you)`
            : m.userId.displayName,
      })),
    ];

    return res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/party/create
export const createParty = async (req, res) => {
  try {
    const { name, partyType, levels } = req.body;

    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const trimmedPartyType =
      typeof partyType === 'string' ? partyType.trim() : '';

    if (!trimmedName) {
      return res.status(400).json({ error: 'Party name is required' });
    }

    if (!trimmedPartyType) {
      return res.status(400).json({ error: 'Party type is required' });
    }

    if (!Array.isArray(levels) || levels.length !== 9) {
      return res.status(400).json({
        error: 'levels must contain exactly 9 entries (level 2-10)',
      });
    }

    for (let i = 0; i < levels.length; i++) {
      const expectedLevel = i + 2;
      const xpRequired = Number(levels[i].xpRequired);

      if (levels[i].level !== expectedLevel) {
        return res.status(400).json({
          error: `levels[${i}].level must be ${expectedLevel}`,
        });
      }

      if (!Number.isFinite(xpRequired) || xpRequired < 1) {
        return res.status(400).json({
          error: `levels[${i}].xpRequired must be a positive number`,
        });
      }

      if (
        i > 0 &&
        xpRequired <= Number(levels[i - 1].xpRequired)
      ) {
        return res.status(400).json({
          error: 'xpRequired must be strictly increasing',
        });
      }
    }

    const party = await Party.create({
      name: trimmedName,
      partyType: trimmedPartyType,
      levels,
      inviteCode: generateInviteCode(),
      members: [
        {
          userId: req.user._id,
          role: 'leader',
          xpContributed: 0,
        },
      ],
    });

    return res.status(201).json(party);
  } catch (error) {
    if (error?.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }

    return res.status(500).json({ error: error.message });
  }
};

// GET /api/party/archive
export const getArchivedParties = async (req, res) => {
  try {
    const parties = await Party.find({
      'members.userId': req.user._id,
      isArchived: true,
    })
      .populate('members.userId', 'displayName')
      .sort({ archivedAt: -1 });

    const partiesData = await Promise.all(
      parties.map(async (party) => {
        const totalQuest = await Task.countDocuments({
          partyId: party._id,
        });

        const level = computeLevel(party.xpTotal, party.levels);

        return {
          _id: party._id,
          name: party.name,
          level,
          achivedDate: party.archivedAt,
          totalQuest,
          members: party.members.map((member) => ({
            _id: member.userId._id,
            initials: getInitials(member.userId.displayName || ''),
          })),
        };
      })
    );

    return res.status(200).json({
      data: {
        summary: {
          totalParties: partiesData.length,
        },
        parties: partiesData,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
