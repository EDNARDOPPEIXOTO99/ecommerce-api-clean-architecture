import express from "express";
import dotenv from "dotenv";

import routes from "./routes";

import {
  loggerMiddleware
} from "./middlewares/loggerMiddleware";

import {
  errorMiddleware
} from "./middlewares/errorMiddleware";

dotenv.config();

const app = express();

app.use(express.json());

app.use(loggerMiddleware);

app.use(routes);

app.use(errorMiddleware);

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando");
});