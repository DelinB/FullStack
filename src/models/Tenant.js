import mongoose from "mongoose";

const tenantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    enabledFeatures: {
      type: [String], // ["HR", "INVENTORY"]
      default: []
    }
  },
  { timestamps: true }
);

const Tenant = mongoose.model("Tenant", tenantSchema);

export default Tenant;
