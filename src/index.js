const express = require("express");
const cors =require("cors");
const bodyParser = require("body-parser");
const v1WorkoutRouter = require("./v1/routes/workoutRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors())
app.use(bodyParser.json());
app.use("/api/v1/workouts", v1WorkoutRouter);
//Aqui render

app.listen(PORT, () => {
  console.log(`API is listening on port ${PORT}`);
});