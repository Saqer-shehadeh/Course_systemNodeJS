import { DataTypes } from "sequelize";
import sequelize from "../config.js";


const Course=sequelize.define(
    "Course",{
        title:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            allowNull:false,
            unique:true,
            primaryKey:true,
            
        },
        description:{
            type:DataTypes.TEXT,
        },
        price:{
            type:DataTypes.FLOAT,
            allowNull:false,
        },
        isDeleted:{
            type:DataTypes.BOOLEAN,
            defaultValue:false

        }

    },
    {
        timestamps:true,
    }
) 

export default Course