const express = require("express");
const router = express.Router();

const routeController = require("../controllers/routecontroller");

router.get("/route/:start/:end", routeController.getRoute);

module.exports = router;