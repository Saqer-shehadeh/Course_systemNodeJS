import Enrollment from "../../../database/models/enrollment.model.js"
import Course from "../../../database/models/course.model.js"
import User from "../../../database/models/user.model.js"
export const findEnrollment = async (userId, courseId) => {
    return await Enrollment.findOne({
        where: {
            userId,
            courseId


        }
    })
}
export const createEnrollment = async (UserId, CourseId) => {
    const enrollment = await Enrollment.create({ UserId, CourseId })
    return enrollment
}
export const findEnrollments = async (userId) => {
    const courses = await Enrollment.findAll({
        where: {
            userId
        },
        include: [{
            model: Course,
            attributes: ["title", "price"]
        },
            // {
            //     model:User,
            //     attributes:["name","id"]
            // }
        ],
        attributes: []
    })
    return courses
}