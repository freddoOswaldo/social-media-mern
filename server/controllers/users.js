import mongoose from "mongoose";
import User from "../models/User.js";

const isValidId = (id) => mongoose.isValidObjectId(id);

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(404).json({ msg: "User not found" });

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.status(200).json({ user });
  } catch (error) {
    console.error("getUser error:", error);
    res.status(500).json({ msg: "Could not load user" });
  }
};

export const getUserFriends = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(404).json({ msg: "User not found" });

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const friends = await User.find({ _id: { $in: user.friends } });
    res.status(200).json({ friends });
  } catch (error) {
    console.error("getUserFriends error:", error);
    res.status(500).json({ msg: "Could not load friends" });
  }
};

export const addRemoveFriend = async (req, res) => {
  try {
    const { id, friendId } = req.params;

    // Users can only change their own friend list
    if (id !== req.user.id) {
      return res.status(403).json({ msg: "Forbidden" });
    }
    if (id === friendId) {
      return res.status(400).json({ msg: "You cannot add yourself" });
    }
    if (!isValidId(friendId)) {
      return res.status(404).json({ msg: "User not found" });
    }

    const user = await User.findById(id);
    const friend = await User.findById(friendId);
    if (!user || !friend) return res.status(404).json({ msg: "User not found" });

    if (user.friends.includes(friendId)) {
      user.friends = user.friends.filter((userId) => userId !== friendId);
      friend.friends = friend.friends.filter((userId) => userId !== id);
    } else {
      user.friends.push(friendId);
      friend.friends.push(id);
    }

    await user.save();
    await friend.save();

    const friends = await User.find({ _id: { $in: user.friends } });
    res.status(200).json({ friends });
  } catch (error) {
    console.error("addRemoveFriend error:", error);
    res.status(500).json({ msg: "Could not update friends" });
  }
};
