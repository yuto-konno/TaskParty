import Party from '../models/Party.js';
import Task from '../models/Task.js';
import { isMember } from '../lib/utils.js';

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