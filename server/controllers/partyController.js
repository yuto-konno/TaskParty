import mongoose from 'mongoose';
import Party from '../models/Party.js';
import Task from '../models/Task.js';

const partyDetailControler = {
  get: async (req, res, next) => {
    try {
      const { partyId } = req.params;
      const data = await Party.findById(partyId);
      if (!data) {
        return res.status(404).json({ error: 'Party not found' });
      }
      res.json(data);
    } catch (error) {
      next(error);
    }
  },
  post: (req, res) => {
    try {
      const { partyId } = req.params;
    } catch (error) {
      next(error);
    }
  },
};

export { partyDetailControler };
