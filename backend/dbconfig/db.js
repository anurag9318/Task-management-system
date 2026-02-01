import mongoose from "mongoose"


const dbconnect = async () => {
    try {
        const conn = await mongoose.connect("mongodb://localhost:27017/Machine-Test-Todo")
        if (conn) {
            console.log("db is connected successfully....");
        }
    } catch (error) {
        console.log("connection is failed...")
        process.exit(1)
    }
}
export default dbconnect