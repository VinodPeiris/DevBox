import express from "express";
import { create_user, login } from "../Controllers/User.js";

const uu = express.Router();
uu.post("/register", create_user);
uu.get("/login", login);

export default uu;
