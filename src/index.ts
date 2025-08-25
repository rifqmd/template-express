import { app } from "./application/app";
import { logger } from "./application/logging";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 8090;
app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
});
