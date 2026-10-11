import Party from '../models/Party.js';
import Task from '../models/Task.js';
import {
  isLeader,
  isMember,
  computeLevel,
  timeAgo,
  generateInviteCode,
  formatDateLabel,
  getInitials,
} from '../lib/utils.js';

// Body: { code }
const checkJoinCode = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: 'code is required' });

    const party = await Party.findOne({
      inviteCode: code,
    });
    if (!party) return res.status(404).json({ error: 'Invite code not found' });

    if (isMember(party, req.user._id)) {
      return res
        .status(409)
        .json({ error: 'You are already a member of this party' });
    }

    const level = computeLevel(party.xpTotal, party.levels);

    return res.status(200).json({
      _id: party._id,
      name: party.name,
      memberCount: party.members.length,
      level,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Body: { partyId }
const joinParty = async (req, res) => {
  try {
    const { partyId } = req.body;
    if (!partyId) return res.status(400).json({ error: 'partyId is required' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });
    if (party.isArchived)
      return res.status(410).json({ error: 'Party is archived' });

    if (isMember(party, req.user._id))
      return res
        .status(409)
        .json({ error: 'You are already a member of this party' });

    party.members.push({
      userId: req.user._id,
      role: 'member',
      joinedAt: new Date(),
      xpContributed: 0,
    });
    await party.save();

    return res
      .status(200)
      .json({ message: 'Joined party successfully', partyId: party._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Body: { name, partyType, levels[]}
const createParty = async (req, res) => {
  try {
    const { name, partyType, levels } = req.body;

    if (!name) return res.status(400).json({ error: 'Party name is required' });
    if (!partyType)
      return res.status(400).json({ error: 'Party type is required' });
    if (!Array.isArray(levels) || levels.length < 1 || levels.length > 9)
      return res
        .status(400)
        .json({ error: 'levels must contain more 1-9 levels (Level 2-10)' });

    for (let i = 0; i < levels.length; i++) {
      if (levels[i].level !== i + 2)
        return res
          .status(400)
          .json({ error: `levels[${i}].level must be ${i + 2}` });

      if (levels[i].xpRequired < 1)
        return res
          .status(400)
          .json({ error: `Level ${i + 2}'s xpRequired cannot lower than 0` });
    }

    const party = await Party.create({
      name,
      partyType,
      levels,
      inviteCode: generateInviteCode(),
      members: [{ userId: req.user._id, role: 'leader', xpContributed: 0 }],
    });

    return res.status(201).json(party);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/party [protect]
const getParties = async (req, res) => {
  try {
    const parties = await Party.find({
      'members.userId': req.user._id,
      isArchived: false,
    }).populate('members.userId', 'displayName');

    const partyIds = parties.map((party) => party._id);
    const tasks = await Task.find({ partyId: { $in: partyIds } }).sort({
      dueDate: 1,
    });
    const tasksByParty = new Map();

    for (const task of tasks) {
      const partyId = task.partyId.toString();
      const partyTasks = tasksByParty.get(partyId) || [];
      partyTasks.push(task);
      tasksByParty.set(partyId, partyTasks);
    }

    const formattedParties = parties.map((party) => {
      const partyTasks = tasksByParty.get(party._id.toString()) || [];
      const activeTasks = partyTasks.filter(
        (task) => task.status !== 'completed'
      );
      const myTasks = partyTasks.filter(
        (task) =>
          task.status === 'in_progress' &&
          task.claimedBy?.toString() === req.user._id.toString()
      );
      const nextDueTask = activeTasks.find((task) => task.dueDate);
      const level = computeLevel(party.xpTotal, party.levels);
      const nextLevel = [...party.levels]
        .sort((a, b) => a.level - b.level)
        .find((entry) => entry.level > level);

      return {
        _id: party._id,
        name: party.name,
        level,
        currentXp: party.xpTotal,
        quests: {
          totalOpenQuest: activeTasks.length,
          totalMyQuest: myTasks.length,
          nextDue: nextDueTask
            ? formatDateLabel(nextDueTask.dueDate)
            : 'No due date',
        },
        reward: nextLevel
          ? {
              nextLevel: nextLevel.level,
              description: nextLevel.reward,
            }
          : null,
        members: party.members
          .filter((member) => member.userId)
          .map((member) => ({
            _id: member.userId._id,
            initials: getInitials(member.userId.displayName),
          })),
      };
    });

    return res.status(200).json({
      data: {
        user: {
          _id: req.user._id,
          initials: getInitials(req.user.displayName),
        },
        summary: {
          totalParties: formattedParties.length,
          totalQuestsWaiting: formattedParties.reduce(
            (total, party) => total + party.quests.totalMyQuest,
            0
          ),
        },
        parties: formattedParties,
      },
    });
  } catch {
    return res.status(500).json({ error: 'Server error' });
  }
};

// GET /api/party/tasks [protect]
const getDueTodayTasks = async (req, res) => {
  try {
    const parties = await Party.find({
      'members.userId': req.user._id,
      isArchived: false,
    }).select('_id');
    const startOfDay = new Date();
    const endOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    endOfDay.setHours(23, 59, 59, 999);

    const tasks = await Task.find({
      partyId: { $in: parties.map((party) => party._id) },
      claimedBy: req.user._id,
      dueDate: { $gte: startOfDay, $lte: endOfDay },
    })
      .populate('partyId', 'name')
      .sort({ dueDate: 1 });

    return res.status(200).json({
      data: {
        tasksDueToday: tasks
          .filter((task) => task.partyId)
          .map((task) => ({
            _id: task._id,
            title: task.title,
            partyName: task.partyId.name,
            isAssigned: true,
            assignedTo: task.claimedBy,
            dueDate: task.dueDate,
            xp: task.points,
            isCompleted: task.status === 'completed',
          })),
      },
    });
  } catch {
    return res.status(500).json({ error: 'Server error' });
  }
};

// PUT /api/party/tasks [protect]
// Body: { taskId, isCompleted }
const updateTaskComplete = async (req, res) => {
  try {
    const { taskId, isCompleted } = req.body;

    if (!taskId) return res.status(400).json({ error: 'taskId is required' });
    if (typeof isCompleted !== 'boolean')
      return res.status(400).json({ error: 'isCompleted must be a boolean' });
    if (!mongoose.isValidObjectId(taskId))
      return res.status(404).json({ error: 'Task not found' });

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const party = await Party.findById(task.partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });
    if (!isMember(party, req.user._id))
      return res.status(403).json({ error: 'Access denied: not a member' });
    if (!task.claimedBy)
      return res.status(400).json({ error: 'Task has not been claimed' });
    if (task.claimedBy.toString() !== req.user._id.toString())
      return res
        .status(403)
        .json({ error: 'Only the claimant can update task' });

    const wasCompleted = task.status === 'completed';
    const member = party.members.find(
      (entry) => entry.userId.toString() === req.user._id.toString()
    );

    if (isCompleted && !wasCompleted) {
      task.status = 'completed';
      task.completedAt = new Date();
      party.xpTotal += task.points;
      member.xpContributed += task.points;
      await task.save();
      await party.save();
    } else if (!isCompleted && wasCompleted) {
      task.status = 'in_progress';
      task.completedAt = null;
      party.xpTotal = Math.max(0, party.xpTotal - task.points);
      member.xpContributed = Math.max(0, member.xpContributed - task.points);
      await task.save();
      await party.save();
    }

    return res
      .status(200)
      .json({ status: isCompleted ? 'completed' : 'uncompleted' });
  } catch {
    return res.status(500).json({ error: 'Server error' });
  }
};
// Backend calculates XP, level, contribution. Frontend only displays the result.
const getPartyTasks = async (req, res) => {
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

// Body: { taskId, status: 'open' | 'in_progress' | 'completed' }
const updatePartyTask = async (req, res) => {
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

// Body: { taskId }
const deletePartyTask = async (req, res) => {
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

// Body: { title, description?, points, dueDate?, assignTo? }
const createPartyTask = async (req, res) => {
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

const getTaskMembers = async (req, res) => {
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

// TODO update process create party
// // POST /api/party/create
// const createParty = async (req, res) => {
//   try {
//     const { name, partyType, levels } = req.body;

//     const trimmedName = typeof name === 'string' ? name.trim() : '';
//     const trimmedPartyType =
//       typeof partyType === 'string' ? partyType.trim() : '';

//     if (!trimmedName) {
//       return res.status(400).json({ error: 'Party name is required' });
//     }

//     if (!trimmedPartyType) {
//       return res.status(400).json({ error: 'Party type is required' });
//     }

//     if (!Array.isArray(levels) || levels.length !== 9) {
//       return res.status(400).json({
//         error: 'levels must contain exactly 9 entries (level 2-10)',
//       });
//     }

//     for (let i = 0; i < levels.length; i++) {
//       const expectedLevel = i + 2;
//       const xpRequired = Number(levels[i].xpRequired);

//       if (levels[i].level !== expectedLevel) {
//         return res.status(400).json({
//           error: `levels[${i}].level must be ${expectedLevel}`,
//         });
//       }

//       if (!Number.isFinite(xpRequired) || xpRequired < 1) {
//         return res.status(400).json({
//           error: `levels[${i}].xpRequired must be a positive number`,
//         });
//       }

//       if (i > 0 && xpRequired <= Number(levels[i - 1].xpRequired)) {
//         return res.status(400).json({
//           error: 'xpRequired must be strictly increasing',
//         });
//       }
//     }

//     const party = await Party.create({
//       name: trimmedName,
//       partyType: trimmedPartyType,
//       levels,
//       inviteCode: generateInviteCode(),
//       members: [
//         {
//           userId: req.user._id,
//           role: 'leader',
//           xpContributed: 0,
//         },
//       ],
//     });

//     return res.status(201).json(party);
//   } catch (error) {
//     if (error?.name === 'ValidationError') {
//       return res.status(400).json({ error: error.message });
//     }

//     return res.status(500).json({ error: error.message });
//   }
// };

// GET /api/party/archive
const getArchivedParties = async (req, res) => {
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

export {
  checkJoinCode,
  joinParty,
  createParty,
  getPartyTasks,
  updatePartyTask,
  deletePartyTask,
  createPartyTask,
  getTaskMembers,
  getArchivedParties,
  getParties,
  updateTaskComplete,
  getDueTodayTasks,
};
