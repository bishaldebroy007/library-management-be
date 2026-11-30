// In this server.ts file we will listen the server.
import app from "./app";

// Handeling the edge cases and errors (primary)
const PORT = process.env.PORT || 3000;
const startServer = () => {
	try {
		app.listen(PORT, () => {
			console.log(`Server listining at ${PORT}`);
		});
	} catch (error) {
		console.error("Failed to connect", error);
	}
};

// Callling the function

startServer()
