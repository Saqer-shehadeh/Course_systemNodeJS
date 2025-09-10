import Course from "../../../database/models/course.model.js"
import { AppError } from "../../utils/AppError.js"

export const createCourse=async(course)=>{
    const newCourse=await Course.create(course)
    return newCourse
}
export const getAllCourses=async()=>{
   const courses = await Course.findAll({
    where:{isDeleted:false}
   })
   return courses 
}
export const getCourseById=async(id)=>{
    const course=await Course.findByPk(id)
    return course

}
export const editCourse=async(id,course)=>{
    const updatedCourse=await Course.update(
        course,{
        where:{
            id
        }
    })
    return updatedCourse
}
export const deleteCourse=async(id)=>{

    const deleted = await Course.destroy({where:{id}})
    if(deleted===0){
        throw new AppError("error during deletetion")

    }
    return deleted
}
export const softDelete=async(course)=>{
    course.isDeleted=true;
    await course.save();
    return course
}