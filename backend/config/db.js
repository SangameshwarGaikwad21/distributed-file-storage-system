import mongoose from "mongoose";

const ConnectTODB =async ()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGOODB_URI)
        console.log(`DB is connected:-${connect.connection.host}`)
    } 
    catch (error) {
        console.log(`DB is not connected`,error?.message)   
    }
}

export default ConnectTODB;