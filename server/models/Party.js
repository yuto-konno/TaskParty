import mongoose from 'mongoose';

// Party level schema

const partyLevelSchema = new mongoose.Schema(
  {
    level: {
      type: Number,
      required: true,
      min: 2,
      max: 10,
    },

    xpRequired: {
      type: Number,
      required: true,
      min: 1,
    },

    reward: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
  },
  {
    _id: false,
  }
);

// Party member schema

const partyMemberSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    role: {
      type: String,
      enum: ['leader', 'member'],
      default: 'member',
      required: true,
    },

    joinedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    xpContributed: {
      type: Number,
      default: 0,
      min: 0,
      required: true,
    },
  },
  {
    _id: false,
  }
);

// Party schema

const partySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    partyType: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },

    members: {
      type: [partyMemberSchema],
      required: true,

      validate: {
        validator: function (members) {
          if (!members || members.length === 0) {
            return false;
          }

          const userIds = members.map((member) => member.userId.toString());

          if (new Set(userIds).size !== userIds.length) {
            return false;
          }

          const leaderCount = members.filter(
            (member) => member.role === 'leader'
          ).length;

          return leaderCount === 1;
        },

        message: 'A Party must contain unique members and exactly one leader.',
      },
    },

    xpTotal: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    levels: {
      type: [partyLevelSchema],
      required: true,

      validate: {
        validator: function (levels) {
          if (!levels || levels.length === 0) {
            return false;
          }

          for (let i = 0; i < levels.length; i++) {
            if (levels[i].level !== i + 2) {
              return false;
            }

            if (i > 0 && levels[i].xpRequired <= levels[i - 1].xpRequired) {
              return false;
            }
          }

          return true;
        },

        message:
          'Party levels must start from Level 2, be sequential, and have increasing XP requirements.',
      },
    },

    showContributionToEveryone: {
      type: Boolean,
      default: false,
      required: true,
    },

    inviteCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      minlength: INVITE_CODE_LENGTH,
      maxlength: INVITE_CODE_LENGTH,
      match: /^[A-Z0-9]{9}$/,
    },

    isArchived: {
      type: Boolean,
      default: false,
      required: true,
    },

    archivedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Party = mongoose.model('Party', partySchema);
export default Party;
