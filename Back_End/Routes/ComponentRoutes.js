import express from "express";
import {
  create_component,
  read_components,
} from "../Controllers/Components.js";

const cmp = express.Router();
cmp.post("/addComponent", create_component);
cmp.get("/readComponent", read_components);

export default cmp;
