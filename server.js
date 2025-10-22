import express from "express";
import cors from "cors";

import { dbConnection } from "./database/dbConfig.js";

import userRoutes from './source/routes/user.routes.js';

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT;

    this.connectionDB();

    this.middlewares();

    this.routes();
  }

  async connectionDB() {
    await dbConnection();
  }

  middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static("public"));
  }

  routes() {
    this.app.use("/api/user", userRoutes);
  }
  listen() {
    this.app.listen(this.port, () => {
      console.log("Escuchando Servidor en el Puerto:", this.port);
    });
  }
}

export default Server;
