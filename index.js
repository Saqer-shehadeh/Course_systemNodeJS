import express from "express"
import "dotenv/config.js"
import connectionToDB from "./database/connection.js"
import { init } from "./src/routes.js"
import { sendEmail } from "./src/utils/mail/nodemailer.js"
import { customAlphabet } from "nanoid"



const app =express()

init(express,app)

await connectionToDB().then(()=>{
    console.log("connected")

})

const nanoid=customAlphabet('123456789',4)();
console.log(nanoid)

const PORT=process.env.PORT||5000
app.listen(PORT,()=>{
    console.log("running on 3000")
})