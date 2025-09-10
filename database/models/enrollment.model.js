import { DataTypes } from "sequelize";
import sequelize from "../config.js";


const Enrollment=sequelize.define(
    "Enrollment",{
        
    },
    {
        timestamps:true,
    }
) 
export default Enrollment