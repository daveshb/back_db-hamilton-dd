import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

export const dbConnection = async ()=>{

    try{

        const uri = process.env.MONGODB_URI || ""; 
        await mongoose.connect(uri);
        console.log("DB online")
    } 
    catch (err){
        console.log(err)
    }

}





