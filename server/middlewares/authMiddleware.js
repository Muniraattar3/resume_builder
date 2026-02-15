import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  let token = req.headers.authorization;

  // Check token exists
  if (!token || !token.startsWith("Bearer")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Remove "Bearer "
    token = token.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user object
    req.user = decoded;

    next();
  } catch (error) {
    console.error("JWT Error:", error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

export default protect;
