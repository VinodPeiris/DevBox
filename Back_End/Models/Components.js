import mongoose from "mongoose";

const ComponentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: "",
  },

  code: {
    type: String,
    required: true,
  },

  images: {
    type: [String],
    default: [""],
  },

  userEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
});

const Component = mongoose.model("Components", ComponentSchema);
export default Component;
