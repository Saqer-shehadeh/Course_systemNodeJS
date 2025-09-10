import * as enrollmentService from "./enrollment.service.js"


export const enrollCourse=async(req,res,next)=>{
const courseId=req.params.id
const userId=req.user.id

const enrollment =await enrollmentService.enroll(userId,courseId)
res.status(201).json({
    msg:"success"
})

}
export const myCourses=async(req,res,next)=>{
    const userId=req.user.id
    const courses=await enrollmentService.myCourses(userId)
    res.status(200).json(courses)
}