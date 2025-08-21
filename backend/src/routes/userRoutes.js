/** @format */

import { Router } from "express";
import { createUser } from "../controller/userController.js";

const user_routes = Router();


user_routes.post("/",createUser);




// POST /api/users/login - Login a user



export default user_routes

