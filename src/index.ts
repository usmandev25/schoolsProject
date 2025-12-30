import dotenv from "dotenv";
dotenv.config();
import { buildServer } from "./app";

const startServer = () => {
  try {
    const app = buildServer();
    const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

    app.listen(PORT, () => {
      console.log(`Server running in http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(`server creashed ${error}`);
    process.exit(1);
  }
};

startServer();
