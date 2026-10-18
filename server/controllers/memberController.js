import Party from '../models/Party.js';
import {
  formatDateLabel,
  generateInviteCode,
  getInitials,
  isLeader,
} from '../lib/utils.js';

// GET /api/party/detail/:partyId/member  [protect]
const getMembers = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId).populate(
      'members.userId',
      'displayName'
    );
    if (!party) return res.status(404).json({ error: 'Party not found' });

    const member = party.members.map((m) => ({
      _id: m.userId._id,
      name: m.userId.displayName,
      initials: getInitials(m.userId.displayName || ''),
      role: m.role,
      status: 'joined',
      joinedLabel: 'Joined ' + formatDateLabel(m.joinedAt),
      xpContributed: m.xpContributed,
      isCurrentUser: m.userId._id.toString() === req.user._id.toString(),
    }));

    return res.status(200).json({
      party: {
        _id: party._id,
        name: party.name,
        memberCount: party.members.length,
        inviteCode: party.inviteCode,
        inviteCodeExpiresLabel: 'Contact leader to regenerate',
        archiveAtLevel: 10,
        archiveDateLabel: party.archivedAt
          ? formatDateLabel(party.archivedAt)
          : 'Not archived',
      },
      member,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/party/detail/:partyId/member  [protect]
// Body: { removeIds: [] }
const updateMembers = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { removeIds } = req.body;

    if (!Array.isArray(removeIds))
      return res.status(400).json({ error: 'removeIds must be an array' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (party.isArchived)
      return res.status(410).json({ error: 'Party is archived' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can remove members' });

    if (removeIds.map(String).includes(req.user._id.toString()))
      return res.status(400).json({
        error: 'You cannot remove yourself this way. Use Leave Party instead.',
      });

    party.members = party.members.filter(
      (m) => !removeIds.map(String).includes(m.userId.toString())
    );

    await party.save();
    return res
      .status(200)
      .json({ message: 'Members updated', memberCount: party.members.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/party/detail/:partyId/member/leaveParty  [protect]
const leaveParty = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    const userIsLeader = isLeader(party, req.user._id);
    const otherMembers = party.members.filter(
      (m) => m.userId.toString() !== req.user._id.toString()
    );

    if (userIsLeader && otherMembers.length > 0)
      return res.status(400).json({
        error: `Leader can't leave the party. Archive party instead`,
      });

    party.members = otherMembers;
    await party.save();

    return res.status(200).json({ message: 'You have left the party' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/party/detail/:partyId/member/archive  [protect]
const archiveParty = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can archive the party' });

    party.isArchived = true;
    party.archivedAt = new Date();
    await party.save();

    return res.status(200).json({ message: 'Party archived successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getMembers, updateMembers, leaveParty, archiveParty };
