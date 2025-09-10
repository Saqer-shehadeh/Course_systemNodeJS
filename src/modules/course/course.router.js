import {Router} from "express"
import asyncHandler from "../../utils/asyncHandler.js";
import * as controller from './course.controller.js'
import authenticateJWT from "../../middlewares/authMiddleware.js";
import ROLES from "../../../database/roles.js";
const router=Router()


router.post("/",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.createCourse))
router.get("/",asyncHandler(controller.getAllCourses))
router.get("/:id",asyncHandler(controller.getCourse))
router.patch("/:id",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.editCourse))
router.delete("/:id",authenticateJWT([ROLES.ADMIN]),controller.deleteCourse)
router.patch("/soft/:id",authenticateJWT([ROLES.ADMIN]),controller.softDelete)

export default router;