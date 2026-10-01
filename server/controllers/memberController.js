import Party from '../models/Party.js';
import {
  formatDateLabel,
  generateInviteCode,
  getInitials,
  isLeader,
} from '../lib/utils.js';

// ─── getMembers ───────────────────────────────────────────────────────────────
// GET /api/party/detail/:partyId/members  [protect]
export const getMembers = async (req, res) => {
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

// ─── updateMembers ────────────────────────────────────────────────────────────
// PUT /api/party/detail/:partyId/member  [protect]
// Body: { removeIds: [] }
export const updateMembers = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { removeIds } = req.body;

    if (!Array.isArray(removeIds))
      return res.status(400).json({ error: 'removeIds must be an array' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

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

// ─── checkCode (generate + save in 1 request) ────────────────────────────────
// POST /api/party/detail/:partyId/member/checkCode  [protect]
// Requirement B2: generate AND save the new code in a single request
export const checkCode = async (req, res) => {
  try {
    const { partyId } = req.params;

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can regenerate invite code' });

    let newCode;
    let attempts = 0;
    do {
      newCode = generateInviteCode();
      attempts++;
      if (attempts > 10)
        return res
          .status(500)
          .json({ error: 'Could not generate unique code' });
    } while (
      await Party.findOne({ inviteCode: newCode, _id: { $ne: partyId } })
    );

    party.inviteCode = newCode;
    await party.save();

    return res.status(200).json({ newCode });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── saveCode (kept for backward compatibility) ───────────────────────────────
// POST /api/party/detail/:partyId/member/saveCode  [protect]
export const saveCode = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { code } = req.body;

    if (!code) return res.status(400).json({ error: 'code is required' });

    const party = await Party.findById(partyId);
    if (!party) return res.status(404).json({ error: 'Party not found' });

    if (!isLeader(party, req.user._id))
      return res
        .status(403)
        .json({ error: 'Only the party leader can save invite code' });

    const existing = await Party.findOne({
      inviteCode: code,
      _id: { $ne: partyId },
    });
    if (existing)
      return res
        .status(409)
        .json({ error: 'Invite code already in use by another party' });

    party.inviteCode = code;
    await party.save();

    return res.status(200).json({ inviteCode: party.inviteCode });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── leaveParty ───────────────────────────────────────────────────────────────
// POST /api/party/detail/:partyId/member/leaveParty  [protect]
export const leaveParty = async (req, res) => {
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
        error: 'Transfer leadership before leaving',
      });

    party.members = otherMembers;
    await party.save();

    return res.status(200).json({ message: 'You have left the party' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── archiveParty ─────────────────────────────────────────────────────────────
// PUT /api/party/detail/:partyId/member/archive  [protect]
export const archiveParty = async (req, res) => {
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
