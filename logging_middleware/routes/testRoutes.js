const express = require("express");
const router = express.Router();
const { Log } = require("../logger");

router.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Test route accessed");
  res.json({ message: "Logging middleware is working!" });
});

module.exports = router;