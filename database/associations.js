import User from "./models/user.model.js";
import Course from "./models/course.model.js";
import Enrollment from "./models/enrollment.model.js";
import Review from "./models/review.model.js";

User.belongsToMany(Course,{through:Enrollment,onDelete:"CASCADE"})
Course.belongsToMany(User,{through:Enrollment,onDelete:"CASCADE"})
Enrollment.belongsTo(User,{
    foreignKey:"UserId",onDelete:"CASCADE"
})
Enrollment.belongsTo(Course,{
    foreignKey:"CourseId",onDelete:"CASCADE"
})
User.hasMany(Review,{foreignKey:"userid"})
Review.belongsTo(User,{foreignKey:"userid",onDelete:"CASCADE"})

Course.hasMany(Review,{foreignKey:"courseid"})
Review.belongsTo(Course,{foreignKey:"courseid",onDelete:"CASCADE"})

