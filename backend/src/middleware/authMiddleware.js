
const authMiddleware = (req, res, next) => {

    // Check whether a logged-in user's session exists
    if (!req.session || !req.session.userId) {

        return res.status(401).json({
            success: false,
            message: "Please login first"
        });

    }

    // Attach logged-in user's ID to the request
    req.userId = req.session.userId;

    // Allow the request to continue
    next();
};

export default authMiddleware;

