import { computeLevel, isMember } from '../lib/utils.js';
import Party from '../models/Party.js';
import Task from '../models/Task.js';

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

export { checkJoinCode, joinParty };
