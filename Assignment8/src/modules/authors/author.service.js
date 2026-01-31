import { authorModel } from "./../../database/models/author.model.js";

export const insertAuthor = async (data) => {
  const authorInserted = await authorModel.insertOne(data);
  return authorInserted;
};
