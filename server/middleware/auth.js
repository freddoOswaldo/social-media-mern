import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const header = req.header("Authorization");
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Access denied" });
  }

  const token = header.slice(7).trim();
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (_error) {
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};
