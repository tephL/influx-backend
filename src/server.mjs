import app from "./app.mjs";
import { configDotenv } from "dotenv";
configDotenv();

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Listening to port: ${PORT}`);
});
