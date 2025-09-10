import sequelize from "./config.js";
import "./associations.js"
const connectionToDB=async()=>{
    try{
        await sequelize.sync({alter:true})
    }catch(error){
        console.log("failed")

    }
}
export default connectionToDB