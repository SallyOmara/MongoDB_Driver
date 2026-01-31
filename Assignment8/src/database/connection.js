import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
export const db = client.db("librarySysExp");

export const DBConnection = async () => {
  await client
    .connect()
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.error("Unable to connect to MongoDB", err);
    });
};
