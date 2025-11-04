import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const { JWT_SECRET } = process.env;

  if (!JWT_SECRET) {
    console.error(
      "CRITICAL: JWT_SECRET is not configured in environment variables"
    );
    return res.status(500).json({ message: "Server configuration error" });
  }

  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const [scheme, token] = authorization.trim().split(/\s+/);

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default authMiddleware;
