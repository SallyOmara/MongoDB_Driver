import { db } from "./../../database/connection.js";
import { logModel } from "../../database/models/log.model.js";

export const logsCollection = async () => {
  const logsCollectionCreated = await db.createCollection("logs", {
    capped: true,
    size: 1048576,
  });
  return logsCollectionCreated;
};

export const insertLog = async (data) => {
  const logInserted = await logModel.insertOne(data);
  return logInserted;
};
