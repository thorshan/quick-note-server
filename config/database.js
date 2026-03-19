import mongoose from "mongoose";

export const connectToDb = async () => {
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log(`[DATABASE]: Connected on host:: ${mongoose.connection.host}`)
    } catch (error) {
        console.error(error.message)
        process.exit(0)
    }
}