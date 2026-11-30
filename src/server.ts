// In this server.ts file we will listen the server.
import app from "./app";
import config from "./config/index";
import { pool } from "./config/db";
import { initDatabase } from "./config/initDb";

// Handeling the edge cases and errors (primary)

const startServer = async () => {
	try {
		// connection to db time, just for checking
		const time = await pool.query("SELECT NOW()");
		console.log("Database connected successfully on:", time.rows[0].now);

		initDatabase(); // calling the function to create the table if not exists

		app.listen(config.port, () => {
			console.log(`Server listining at ${config.port}`);
		});
	} catch (error) {
		console.error("Failed to connect", error);
	}
};

// Callling the function

startServer();
