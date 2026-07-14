import express from "express";

const app = express();
const variable = "Hello, World!";

const data = {
	message: variable,
	status: "success",
	subjects: {
		math: "Mathematics",
		science: "Science",
		history: "History",
	},
};

export { app };
export { data };
