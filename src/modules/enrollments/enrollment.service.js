import { AppError } from "../../utils/AppError.js"
import * as enrollmentQuery from "./enrollment.data.js"

export const enroll=async(userId,courseId)=>{
    
    const existingEnrollment=await enrollmentQuery.findEnrollment(userId,courseId)
    if(existingEnrollment){
        throw new AppError("you already enrolled",400)
    }
     return await enrollmentQuery.createEnrollment(userId,courseId)


}
export const myCourses=async(userId)=>{
    const courses=await enrollmentQuery.findEnrollments(userId);
    return courses.map(en=>en.Course)    
}