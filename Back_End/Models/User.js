import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User",
  },

  groups: {
    type: [String],
    default: [""],
  },

  Projects: {
    type: [String],
    default: [""],
  },
});

const User = mongoose.model("Users", UserSchema);
export default User;
