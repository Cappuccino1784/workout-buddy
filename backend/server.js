require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const PORT = process.env.PORT;
const workoutsRoutes = require("./routes/workouts");

//express app
const app = express();

//middleware to get request
app.use(express.json());

app.use((res, req, next) => {
	console.log(res.path, req.method);
	next();
});

//routes
app.use("/api/workouts", workoutsRoutes);

//connect to db
mongoose
	.connect(process.env.MONGO_URI)
	.then(() => {
		//listen for requests
		app.listen(PORT, () => {
			console.log(`Server is running on port ${PORT}`);
		});
	})
	.catch((error) => {
		console.log(error);
	});
