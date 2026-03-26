import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGO_URI
let cached = global.mongoose || { conn: null, promise: null }


export async function connectDB() {
    // ! if connection exists -> return it
    if (cached.conn) {
        return cached.conn
    }
    
    // ! if promise is in progress, wait for it
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI)
    }
    
    // ! wait for the promise to resolve
    cached.conn = await cached.promise 
    return cached.conn
}