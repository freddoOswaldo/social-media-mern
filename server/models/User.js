import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxLength: 50,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      // Never returned by queries unless explicitly requested with .select("+password")
      select: false,
    },
    picturePath: {
      type: String,
      default: "",
    },
    friends: {
      type: Array,
      default: [],
    },
    location: { type: String, trim: true, maxLength: 100 },
    occupation: { type: String, trim: true, maxLength: 100 },
    viewedProfile: Number,
    impressions: Number,
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const User = mongoose.model("User", UserSchema);

export default User;
