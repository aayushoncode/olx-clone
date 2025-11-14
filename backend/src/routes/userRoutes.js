/** @format */

import { Router } from "express";
import { createUser } from "../controller/userController.js";

const user_routes = Router();

user_routes.post("/register", createUser);

export default user_routes;
