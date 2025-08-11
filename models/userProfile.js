import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  link: String
});

const userProfileSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  projects: [projectSchema],
  github: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("UserProfile", userProfileSchema);
