import express from "express";
import { DBConnection } from "./database/connection.js";
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logRouter from "./modules/logs/log.controller.js";

export const bootstrap = async () => {
  const app = express();
  const port = 3000;
  app.use(express.json());
  app.use("/books", bookRouter);
  app.use("/authors", authorRouter);
  app.use("/logs", logRouter);
  await DBConnection();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};
