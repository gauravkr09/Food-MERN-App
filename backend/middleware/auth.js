const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization || "";
  const bearerToken = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";
  const token = bearerToken || req.headers.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Please log in to continue",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const id = decoded.id || decoded._id || (decoded.user && decoded.user._id);
    const role = decoded.role || (decoded.user && decoded.user.role) || "user";

    if (!id) {
      throw new Error("Token does not contain a user id");
    }

    req.user = { id, role };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Your session is invalid or has expired",
    });
  }
};

module.exports = authMiddleware;
