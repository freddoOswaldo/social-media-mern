import mongoose from "mongoose";
import Post from "../models/Post.js";
import User from "../models/User.js";

const isValidId = (id) => mongoose.isValidObjectId(id);

export const createPost = async (req, res) => {
  try {
    // The author is always the authenticated user, never a value from the body
    const userId = req.user.id;
    const description =
      typeof req.body.description === "string" ? req.body.description : "";

    if (!description.trim() && !req.file) {
      return res.status(400).json({ msg: "A post needs text or an image" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const { firstName, lastName, location, picturePath: userPicturePath } =
      user;
    const newPost = new Post({
      userId,
      firstName,
      lastName,
      location,
      userPicturePath,
      picturePath: req.file ? req.file.filename : "",
      description,
      likes: {},
      comments: [],
    });
    await newPost.save();
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(201).json({ posts });
  } catch (error) {
    console.error("createPost error:", error);
    res.status(500).json({ msg: "Could not create post" });
  }
};

export const getFeedPosts = async (_req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json({ posts });
  } catch (error) {
    console.error("getFeedPosts error:", error);
    res.status(500).json({ msg: "Could not load posts" });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const { userId } = req.params;
    const posts = await Post.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ posts });
  } catch (error) {
    console.error("getUserPosts error:", error);
    res.status(500).json({ msg: "Could not load posts" });
  }
};

export const likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    if (!isValidId(id)) return res.status(404).json({ msg: "Post not found" });

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.likes.get(userId)) {
      post.likes.delete(userId);
    } else {
      post.likes.set(userId, true);
    }
    const updatedPost = await post.save();

    res.status(200).json({ post: updatedPost });
  } catch (error) {
    console.error("likePost error:", error);
    res.status(500).json({ msg: "Could not update like" });
  }
};
