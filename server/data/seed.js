/*
 * Loads demo users and posts into the database: npm run seed
 * WARNING: it deletes every user and post first. It refuses to run against a
 * non-local database unless you pass --force.
 */
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";
import Post from "../models/Post.js";
import { users, posts } from "./index.js";

dotenv.config();

export const DEMO_EMAIL = "demo@socialmedia.dev";
export const DEMO_PASSWORD = "demo1234";

const { MONGO_URL } = process.env;
const isLocalDb = /\/\/(localhost|127\.0\.0\.1|mongo)(:|\/)/.test(MONGO_URL || "");

if (!MONGO_URL) {
  console.error("MONGO_URL is not defined");
  process.exit(1);
}
if (!isLocalDb && !process.argv.includes("--force")) {
  console.error(
    "Refusing to wipe a non-local database. Re-run with --force if you are sure."
  );
  process.exit(1);
}

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "");

const run = async () => {
  await mongoose.connect(MONGO_URL);
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const seedUsers = users.map((user, index) => {
    const base = {
      ...user,
      _id: user._id,
      password: passwordHash,
      createdAt: undefined,
      updatedAt: undefined,
      __v: undefined,
    };
    if (index === 0) {
      return { ...base, firstName: "Demo", lastName: "User", email: DEMO_EMAIL };
    }
    return {
      ...base,
      email: `${slug(user.firstName)}.${slug(user.lastName)}@demo.local`,
    };
  });

  // The demo user starts with a few friends (friendships are symmetric)
  const demoId = seedUsers[0]._id.toString();
  for (const friend of seedUsers.slice(1, 4)) {
    seedUsers[0].friends.push(friend._id.toString());
    friend.friends = [...friend.friends, demoId];
  }

  const seedPosts = posts.map((post) => ({
    ...post,
    userId: post.userId.toString(),
    firstName: post.userId.equals(seedUsers[0]._id) ? "Demo" : post.firstName,
    lastName: post.userId.equals(seedUsers[0]._id) ? "User" : post.lastName,
    likes: new Map([...post.likes].map(([id]) => [id.toString(), true])),
  }));

  await User.deleteMany({});
  await Post.deleteMany({});
  await User.insertMany(seedUsers);
  await Post.insertMany(seedPosts);

  console.log(
    `Seeded ${seedUsers.length} users and ${seedPosts.length} posts.\n` +
      `Log in with ${DEMO_EMAIL} / ${DEMO_PASSWORD}`
  );
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error("Seed failed:", error);
  await mongoose.disconnect();
  process.exit(1);
});
