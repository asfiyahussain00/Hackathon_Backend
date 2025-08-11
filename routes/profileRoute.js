import express from "express";
import UserProfile from "../models/userProfile.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Create or update profile — use '/' here, not '/profile'
router.post("/", auth, async (req, res) => {
  console.log("Body:", req.body);
  console.log("UserID:", req.user.id);
  try {
    let data = req.body;
    if (typeof data.skills === "string") {
      data.skills = data.skills.split(",").map(s => s.trim());
    }

    let profile = await UserProfile.findOne({ userId: req.user.id });
    if (profile) {
      profile = await UserProfile.findOneAndUpdate({ userId: req.user.id }, data, { new: true });
      console.log("Updated Profile:", profile);
      return res.json(profile);
    }

    const newProfile = await UserProfile.create({ ...data, userId: req.user.id });
    console.log("Created Profile:", newProfile);
    res.status(201).json(newProfile);
  } catch (err) {
    console.error("Error saving profile:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
