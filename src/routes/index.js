const express = require("express");

const router = express.Router();

function setRoutes(app) {
  app.use("/api", router);
}

module.exports = setRoutes;
