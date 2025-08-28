const jwt = require('jsonwebtoken');

const authMiddelware = async (req, res, next) => {
  try {
    const token = req.headers["authorization"] || req.headers["Authorization"];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Remove Bearer prefix if present
    const cleanedToken = token.replace("Bearer ", "");

    const decoded = jwt.verify(cleanedToken, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Unauthorized Person" });
  }
};

module.exports = authMiddelware;
