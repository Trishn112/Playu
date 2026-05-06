import mongoose from "mongoose";
import { db_name } from "../constants.js";

const connectiondb = async()=>{
    try {
        const db_connection = await mongoose.connect(
            `${process.env.MONGODB_URI}/${db_name}`
        )
        console.log(`Database connected sucessfully !! ${
            db_connection.connection.host
        }`);
        
        
    } catch (error) {
        console.error(`Error ${error}`);
        process.exit(1)
        
        
    }
}
export default connectiondb