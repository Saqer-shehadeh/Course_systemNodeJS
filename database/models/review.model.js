import { DataTypes } from "sequelize";
import sequelize from "../config.js";


const Review=sequelize.define(
    "Review",{
        comment:{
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
        courseid:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        userid:{
            type:DataTypes.INTEGER,
            allowNull:false},

    },
    {
        timestamps:true,
    }
) 
export default Review