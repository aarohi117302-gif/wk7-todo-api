const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use((req, res) => res.status(404).json({ error: "Route not found" }));
app.use(errorMiddleware);

module.exports = app;