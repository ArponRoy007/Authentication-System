import mongoose from "mongoose";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URI!);
        const connection=mongoose.connection;

        connection.on('connected', ()=>{
            console.log("MongoDb connected successfully");
        })
        connection.on('error', (err)=>{
            console.log("MongoDB connected error. Please make sure MongoDB is running. "+err);
        })
    } catch (error) {
        console.log("Somthig goes worng!");
        process.exit();
        console.log(error);
    }
}