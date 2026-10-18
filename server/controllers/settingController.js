import Party from '../models/Party.js';
import Task from '../models/Task.js';
import { isLeader, isMember } from '../lib/utils.js';

// GET /api/party/detail/:partyId/setting
const getPartySetting = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId);

    if (!party) {
      return res.status(404).json({ error: 'Party not found' });
    }

    if (!isMember(party, req.user._id)) {
      return res.status(403).json({
        error: 'Access denied: not a member',
      });
    }

    const questCount = await Task.countDocuments({ partyId });

    const leaderEntry = party.members.find(
      (member) => member.role === 'leader'
    );

    return res.status(200).json({
      _id: party._id,
      name: party.name,
      partyType: party.partyType,
      xpTotal: party.xpTotal,
      questCount,
      levels: party.levels,
      showContributionToEveryone: party.showContributionToEveryone,
      leaderId: leaderEntry ? leaderEntry.userId : null,
      inviteCode: party.inviteCode,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// PUT /api/party/detail/:partyId/setting
const updatePartySetting = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { name, partyType, levels, showContributionToEveryone } = req.body;

    const party = await Party.findById(partyId);

    if (!party) {
      return res.status(404).json({ error: 'Party not found' });
    }

    if (!isLeader(party, req.user._id)) {
      return res.status(403).json({
        error: 'Only the party leader can update settings',
      });
    }

    const updates = {};

    if (name !== undefined) {
      if (!name) {
        return res.status(400).json({
          error: 'Party name cannot be empty',
        });
      }
      updates.name = name;
    }

    if (partyType !== undefined) {
      if (!partyType) {
        return res.status(400).json({
          error: 'Party type cannot be empty',
        });
      }
      updates.partyType = partyType;
    }

    if (showContributionToEveryone !== undefined) {
      updates.showContributionToEveryone = showContributionToEveryone;
    }

    if (levels !== undefined) {
      if (!Array.isArray(levels) || levels.length < 1 || levels.length > 9) {
        return res
          .status(400)
          .json({ error: 'levels must contain more 1-9 levels (Level 2-10)' });
      }

      const normalizedLevels = [];

      for (let i = 0; i < levels.length; i++) {
        const expectedLevel = i + 2;
        const xpRequired = Number(levels[i].xpRequired);

        if (levels[i].level !== expectedLevel) {
          return res.status(400).json({
            error: `levels[${i}].level must be ${expectedLevel}`,
          });
        }

        if (levels[i].xpRequired < 1)
          return res
            .status(400)
            .json({ error: `Level ${i + 2}'s xpRequired cannot lower than 0` });

        normalizedLevels.push({
          level: expectedLevel,
          xpRequired,
          reward: levels[i].reward,
        });
      }

      updates.levels = normalizedLevels;
    }

    const updated = await Party.findByIdAndUpdate(partyId, updates, {
      new: true,
      runValidators: true,
    });

    const questCount = await Task.countDocuments({ partyId });

    const leaderEntry = updated.members.find(
      (member) => member.role === 'leader'
    );

    return res.status(200).json({
      _id: updated._id,
      name: updated.name,
      partyType: updated.partyType,
      xpTotal: updated.xpTotal,
      questCount,
      levels: updated.levels,
      showContributionToEveryone: updated.showContributionToEveryone,
      leaderId: leaderEntry ? leaderEntry.userId : null,
    });
  } catch (error) {
    if (error?.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }

    return res.status(500).json({ error: error.message });
  }
};

export { getPartySetting, updatePartySetting };
