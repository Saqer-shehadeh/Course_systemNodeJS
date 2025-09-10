
import {Router} from "express"
import authenticateJWT from "../../middlewares/authMiddleware.js"
import ROLES from "../../../database/roles.js"
import asyncHandler from "../../utils/asyncHandler.js"
import * as controller from "./enrollment.controller.js"
const router=Router()

router.post("/courses/:id/enroll",authenticateJWT([ROLES.ADMIN,ROLES.STUDENT]),controller.enrollCourse)
router.get("/my-courses",authenticateJWT([ROLES.ADMIN,ROLES.STUDENT]),controller.myCourses)







export default router