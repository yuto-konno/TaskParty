import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    displayName: {
      type: String,
      trim: true,
      maxlength: 10,
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Please provide a password'],
      unique: true,

      maxlength: 255,
    },

    password: {
      type: String,
      required: true,
      select: false,
      maxlength: 255,
    },

    accessibilityPreferences: {
      sound: {
        enabled: {
          type: Boolean,
          default: true,
        },

        questCompleted: {
          type: Boolean,
          default: true,
        },

        questDeleted: {
          type: Boolean,
          default: true,
        },

        partyLevelUp: {
          type: Boolean,
          default: true,
        },

        volume: {
          type: Number,
          min: 0,
          max: 100,
          default: 70,
        },
      },

      display: {
        contrast: {
          type: String,
          enum: ['standard', 'high'],
          default: 'standard',
        },

        largerText: {
          type: Boolean,
          default: false,
        },
      },

      screenReader: {
        announcementDetail: {
          type: Boolean,
          default: true,
        },

        announceOtherMembersActivity: {
          type: Boolean,
          default: false,
        },
      },
    },
  },
  {
    timestamps: true,
  }
);
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS));
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
export default User;
