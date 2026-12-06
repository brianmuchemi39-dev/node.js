import express from "express"

import { getAllUsers, getUserProfile, getUsersByRole} from "../Controller/userController.js"
 const route = express.Router();

 // create the end points

 route.get("/all-users", getAllUsers)
 route.get("/:id", getUserProfile)
 route.get("/role/:role", getUsersByRole)

 export default route