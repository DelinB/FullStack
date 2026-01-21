import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    route: { type: String },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Menu",
      default: null
    },
    requiredPermission: {
      type: String,
      required: true
    },
    featureKey: {
      type: String,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    sortOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;
