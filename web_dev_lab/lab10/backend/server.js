const app = require("./app");
const connectDatabase = require("./database_connection");

const PORT = process.env.PORT || 5000;

connectDatabase()
    .then(() => {
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Failed to start server:", error);
        process.exit(1);
    });
