import * as courseService from "./course.service.js"

export const createCourse=async(req,res,next)=>{
    const course=await courseService.createCourse(req.body)
    res.status(201).json({
        msg:"course added succesfuly",
        course
    })
}
export const getAllCourses= async(req,res,next)=>{
    const course=await courseService.getAllCourses(req.body)
    res.status(200).json({
        msg:"courses returned succesfuly",
        course
    
    })
}
export const getCourse=async(req,res,next)=>{
    const {id}=req.params;

    const course=await courseService.getCourse(id)
    res.status(200).json(course)
}
export const editCourse=async(req,res,next)=>{
    const {id}=req.params;
    const course=req.body
    const ubdatedCourse=await courseService.editCourse(id,course);
    res.status(200).json(ubdatedCourse)
}
export const deleteCourse=async(req,res,next)=>{
    // const {id}=req.params
    const deletedCourse=await courseService.deleteCourse(req.params.id)
    res.status(200).json("deleted ")


}
export const softDelete=async(req,res,next)=>{
    // const {id}=req.params
    const deletedCourse=await courseService.softDelete(req.params.id)
    res.status(200).json("soft deleted ")


}

