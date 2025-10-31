import mongoose, { model, Schema } from "mongoose";

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  referralUsername: {
    type: String,
    default: null,
  },
});

const User = model("User", userSchema);

export default User;
