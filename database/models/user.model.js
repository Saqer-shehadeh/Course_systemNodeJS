import { DataTypes } from "sequelize";
import sequelize from "../config.js";

const User=sequelize.define(
    "User",{
        id:{type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        name:{
            type:DataTypes.STRING,
            allowNull:false,

        },
        email:{
            allowNull:false,
            type:DataTypes.STRING,
            unique:true

        },
        password:{
            type:DataTypes.STRING,
            allowNull:false
        },
        status:{
            type:DataTypes.ENUM("active","inactive"),
            defaultValue:"active"
        },
        role:{
            type:DataTypes.ENUM("student","admin"),
            defaultValue:"student"
        },
        
        isConfirmed:{
            type:DataTypes.BOOLEAN,
            defaultValue:false
            },
                    code:{
            type:DataTypes.STRING,
            }


    },
    {
        timestamps:true,
        
    }


)
export default User;