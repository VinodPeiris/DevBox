import express from "express";
import mongoose from "mongoose";
import UserRoutes from "./Routes/UserRoutes.js";
import ComponentRoutes from "./Routes/ComponentRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const url =
  "mongodb+srv://tharindupeiris61_db_user:oSFsIYgnuP5OqKPJ@cluster0.jbns6qp.mongodb.net/";

let app = express();

app.use(express.json());

app.listen(5007, () => {
  console.log("Server is running");
});

app.use(express.json());

mongoose.connect(url).then(() => {
  console.log("Connected to mongo DB");
});

app.use("/user", UserRoutes);
app.use("/component", ComponentRoutes);
