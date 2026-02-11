require("dotenv").config();
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");

// Routes
const adminRoutes = require("./routes/admin");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");

const app = express();

// USE THIS IF YOU WANT TO EXPLICTLY ALLOW ORIGINS
// app.use(
//   cors({
//     origin: ["http://localhost:5173"],
//   })
// );

app.use(cors());

app.use(express.json());

// Routes usage
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);



// Swagger route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Connect DB and start server
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, async () => {

    console.log(`Server running on port ${PORT}`);
  });
});
