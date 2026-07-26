const mongoose = require('mongoose')


let dbConnection=()=>{
    return mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.dptugcu.mongodb.net/${process.env.MONGODB_DBNAME}?appName=Cluster0`).then(
        ()=>{
            console.log("Database connected")
        }
    ).catch((err)=>{
        console.log("Database connection error:", err)
    
    }
)}

module.exports=dbConnection