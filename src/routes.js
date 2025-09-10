import globalErrorHanlder from "./middlewares/glopalErrorHAndler.js"
import authrouter from "./modules/auth/auth.router.js"
import courseRouter from "./modules/course/course.router.js"
import enrollmentRouter from "./modules/enrollments/enrollment.router.js"
import reviewRouter from "./modules/review/review.router.js"



export function init(express,app){
    app.use(express.json())
    app.use("/auth",authrouter)
    app.use("/courses",courseRouter)
    app.use("/enrollment",enrollmentRouter)
    app.use("/review",reviewRouter)
app.use(globalErrorHanlder)
}