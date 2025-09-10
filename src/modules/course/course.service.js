import Course from "../../../database/models/course.model.js";
import { AppError } from "../../utils/AppError.js";
import * as courseQuery from "./course.data.js"


export const createCourse =async(course)=>{

    const {title,description,price}=course;

    if(!title||!price){
        return new AppError('title and price are required',400)
    }

    const newCourse=await courseQuery.createCourse(course)
        return newCourse;
}

export const getAllCourses=async()=>{
    const courses=await courseQuery.getAllCourses()
    return courses


}
export const getCourse=async(id)=>{
    const course= await courseQuery.getCourseById(id,{
        where:{
            isDeleted:false
        }
    })
    if(!course){
        throw new AppError("course not found",400)
    }
    return course
}

export const editCourse=async(id,course)=>{
    const oldcourse=await courseQuery.getCourseById(id,{
        where:{
            isDeleted:false
        }
    })
    if (!oldcourse){
        throw new AppError(" course not found",400)
    }
    const ubdatedCourse=await courseQuery.editCourse(id,course)
    return ubdatedCourse
}
export const deleteCourse=async(id)=>{
    const oldcourse=await courseQuery.getCourseById(id)
    if (!oldcourse){
        throw new AppError("course not found",400)
    }
    await courseQuery.deleteCourse(id)
    return true

}

export const softDelete=async(id)=>{
    const oldcourse=await courseQuery.getCourseById(id)
    if (!oldcourse){
        throw new AppError("course not found",400)
    }
    await courseQuery.softDelete(oldcourse)
    return true
}
