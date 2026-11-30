const express = require("express");
const apicache = require("apicache");
const workoutController = require("../../controllers/workoutController");

const router = express.Router();
const cache = apicache.middleware;

// router.get("/", workoutController.getAllWorkouts);
/**
 * Nos cachea la ultima petición durante 1 minuto => entiende que en 1 minuto no va a cambiar el registro
 * de la BD, es decir no habrá un nuevo workout y así tarda menos en cargar la petición si se repite.
 */
router.get("/", cache("1 minutes"), workoutController.getAllWorkouts);

router.get("/:workoutId", workoutController.getOneWorkout);
router.post("/", workoutController.createNewWorkout);
router.patch("/:workoutId", workoutController.updateOneWorkout);
router.delete("/:workoutId", workoutController.deleteOneWorkout);

module.exports = router;