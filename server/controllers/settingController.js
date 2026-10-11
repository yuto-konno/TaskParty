import Party from '../models/Party.js';
import Task from '../models/Task.js';
import { isLeader, isMember } from '../lib/utils.js';

// GET /api/party/detail/:partyId/setting
export const getPartySetting = async (req, res) => {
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
export const updatePartySetting = async (req, res) => {
  try {
    const { partyId } = req.params;
    const {
      name,
      partyType,
      levels,
      showContributionToEveryone,
    } = req.body;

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
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          error: 'Party name cannot be empty',
        });
      }

      updates.name = name.trim();
    }

    if (partyType !== undefined) {
      if (typeof partyType !== 'string' || !partyType.trim()) {
        return res.status(400).json({
          error: 'Party type cannot be empty',
        });
      }

      updates.partyType = partyType.trim();
    }

    if (showContributionToEveryone !== undefined) {
      if (typeof showContributionToEveryone !== 'boolean') {
        return res.status(400).json({
          error: 'showContributionToEveryone must be a boolean',
        });
      }

      updates.showContributionToEveryone =
        showContributionToEveryone;
    }

    if (levels !== undefined) {
      if (!Array.isArray(levels) || levels.length !== 9) {
        return res.status(400).json({
          error: 'levels must contain exactly 9 entries',
        });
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

        normalizedLevels.push({
          level: expectedLevel,
          xpRequired,
          reward:
            typeof levels[i].reward === 'string'
              ? levels[i].reward.trim()
              : '',
        });
      }

      updates.levels = normalizedLevels;
    }

    const updated = await Party.findByIdAndUpdate(
      partyId,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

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
      showContributionToEveryone:
        updated.showContributionToEveryone,
      leaderId: leaderEntry ? leaderEntry.userId : null,
    });
  } catch (error) {
    if (error?.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }

    return res.status(500).json({ error: error.message });
  }
};
