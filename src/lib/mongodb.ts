import { MongoClient } from "mongodb"

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>
}

export async function getMongoClient(){
  const uri = process.env.MONGODB_URI
  if (!uri){
    throw new Error("MONGODB_URI is not configured.")
  }
  if (!globalForMongo.mongoClientPromise){
    const connection = new MongoClient(uri).connect()
    globalForMongo.mongoClientPromise = connection
    try {
      return await connection
    } catch (error){
      if (globalForMongo.mongoClientPromise === connection){
        globalForMongo.mongoClientPromise = undefined
      }
      throw error
    }
  }
  return globalForMongo.mongoClientPromise
}
