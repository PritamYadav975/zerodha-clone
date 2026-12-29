
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // 1. Get token from cookie
        const token = req.cookies.token;

        // 2. Check whether token exists
        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // 3. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Store user information in request
        req.userId = decoded.userId;

        // 5. Allow the next function to execute
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;
