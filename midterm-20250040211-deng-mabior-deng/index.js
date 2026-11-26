
const express = require("express");

const menusRouter = require("./routes/menus");

const {
    logger,
    notFound,
    errorHandler
} = require("./middleware");

const app = express();

// 1. Logger middleware
app.use(logger);

// 2. Read JSON request bodies
app.use(express.json());

// 3. Welcome route
app.get("/", (req, res) => {
    res.status(200).send(
        "Welcome to Deng Mabior Deng's Coffee Shop Menu API!"
    );
});

// 4. Menu routes
app.use("/menus", menusRouter);

// 5. Named wildcard route (Express 5)
app.get("/files/*path", (req, res) => {
    res.status(200).json({
        message: "Wildcard path received",
        path: req.params.path
    });
});

// 6. Handle unknown URLs
app.use(notFound);

// 7. General error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Coffee Shop Menu API is running on port ${PORT}`);
});
