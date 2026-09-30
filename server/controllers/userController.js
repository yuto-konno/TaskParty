import User from "../models/User.js";

const getInitials = (name) => {
  const parts = (name || "").split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

// GET /api/settings  [protect]
export const getSettings = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });

    return res.status(200).json({
      user: {
        _id: user._id,
        initials: getInitials(user.displayName || user.email || ""),
        accessibilityPreferences: user.accessibilityPreferences,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/settings  [protect]
export const updateSettings = async (req, res) => {
  try {
    const { sound, display, screenReader } = req.body;

    if (display?.contrast && !["standard", "high"].includes(display.contrast))
      return res.status(400).json({ error: "contrast must be 'standard' or 'high'" });

    if (sound?.volume !== undefined) {
      const vol = Number(sound.volume);
      if (isNaN(vol) || vol < 0 || vol > 100)
        return res.status(400).json({ error: "volume must be a number between 0 and 100" });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const current = user.accessibilityPreferences;

    const merged = {
      sound: {
        ...current.sound.toObject(),
        ...(sound ?? {}),
        ...(sound?.volume !== undefined && { volume: Number(sound.volume) }),
      },
      display: {
        ...current.display.toObject(),
        ...(display ?? {}),
      },
      screenReader: {
        ...current.screenReader.toObject(),
        ...(screenReader ?? {}),
      },
    };

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { accessibilityPreferences: merged } },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      user: {
        _id: updated._id,
        initials: getInitials(updated.displayName || updated.email || ""),
        accessibilityPreferences: updated.accessibilityPreferences,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};