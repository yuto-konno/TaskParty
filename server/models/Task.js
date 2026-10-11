import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    // Party that this quest belongs to
    partyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Party',
      required: true,
    },

    title: {
      type: String,
      required: true,
      maxlength: 200,
    },

    description: {
      type: String,
      maxlength: 1000,
      default: '',
    },

    points: {
      type: Number,
      required: true,
      enum: [10, 25, 50, 100],
    },

    status: {
      type: String,
      enum: ['open', 'completed'], // TODO xoa in_progress
      default: 'open',
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    claimedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    dueDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

taskSchema.pre('validate', function () {
  if (this.status === 'open') {
    if (this.claimedBy !== null || this.claimedAt !== null) {
      throw new Error('An open Task cannot have a claimant.');
    }

    if (this.completedAt !== null) {
      throw new Error('An open Task cannot have completion information.');
    }
  }

  // if (this.status === 'in_progress') { // TODO xoa in_progress
  //   if (!this.claimedBy || !this.claimedAt) {
  //     throw new Error(
  //       'An in-progress Task must have a claimant and claimedAt timestamp.'
  //     );
  //   }

  //   if (this.completedAt !== null) {
  //     throw new Error(
  //       'An in-progress Task cannot have a completedAt timestamp.'
  //     );
  //   }
  // }

  if (this.status === 'completed') {
    if (!this.claimedBy || !this.claimedAt) {
      throw new Error(
        'A completed Task must have a claimant and claimedAt timestamp.'
      );
    }

    if (!this.completedAt) {
      throw new Error('A completed Task must have a completedAt timestamp.');
    }
  }
});

const Task = mongoose.model('Task', taskSchema);
export default Task;
