const express = require("express");
const { Log } = require("./logger");
require("dotenv").config();

const app = express();
app.use(express.json());

const testRoutes = require("./routes/testRoutes");
app.use("/test", testRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await Log("backend", "info", "config", "Logging middleware server started");
  console.log(`Server running on port ${PORT}`);
});