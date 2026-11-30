// The main setup of the entire project will lie here

import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: "http://localhost:3000" })); // This means, the client will not be able to access the system from anywhere else other than localhost:3000
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // working with image and other file types

app.get("/", (req, res) => {
	res.send({ message: "hello" });
});

export default app;
