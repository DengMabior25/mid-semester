
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
};

// Authentication middleware
const requireAuth = (req, res, next) => {
    const token = req.headers["x-auth-token"];

    if (token !== "coffee-secret-token") {
        return res.status(401).json({
            message: "Unauthorized. A valid authentication token is required."
        });
    }

    next();
};

// Handle unknown URLs
const notFound = (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.status = 404;
    next(error);
};

// General error handler (must have four parameters)
const errorHandler = (err, req, res, next) => {
    const statusCode = err.status || 500;

    res.status(statusCode).json({
        message: err.message || "Internal Server Error"
    });
};

module.exports = {
    logger,
    requireAuth,
    notFound,
    errorHandler
};
