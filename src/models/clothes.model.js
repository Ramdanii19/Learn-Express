import mongoose from "mongoose";

const clothesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    size: {
      type: String,
      enum: ["S", "M", "L", "XL"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Clothes = mongoose.model("Clothes", clothesSchema);

export default Clothes;