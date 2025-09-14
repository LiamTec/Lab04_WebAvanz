const express = require("express");
const router = express.Router();
const transformersController = require("../controllers/transformersController");

router.get("/transformers", transformersController.transformersPage);
router.post("/transformers", transformersController.saveTransformer);

module.exports = router;