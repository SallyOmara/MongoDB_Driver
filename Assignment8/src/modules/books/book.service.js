import { db } from "../../database/connection.js";
import { bookModel } from "./../../database/models/book.model.js";

export const booksCollection = async () => {
  const collectionCreated = await db.createCollection("books");
  return collectionCreated;
};

export const booksIndex = async () => {
  const indexCreated = await bookModel.createIndex({ title: 1 });
  return indexCreated;
};

export const insertBook = async (data) => {
  const bookInserted = await bookModel.insertOne(data);
  return { message: "Book inserted", bookInserted };
};

export const insertBooks = async (data) => {
  const booksInserted = await bookModel.insertMany(data);
  return { message: "Books inserted", booksInserted };
};

export const updateFutureBook = async () => {
  const updatedBook = await bookModel.updateOne(
    { title: "Future" },
    { $set: { year: 2022 } },
  );
  return { message: "Update attempt completed", updatedBook };
};

export const findBookByTitle = async (title) => {
  const bookData = await bookModel.findOne({ title });
  if (bookData) {
    return { message: "Book data", bookData };
  }
  return { message: "No Book found" };
};

export const findBooksByYearRange = async () => {
  const bookData = await bookModel
    .find({
      year: { $gte: 1990, $lte: 2010 },
    })
    .toArray();
  return { message: "Book data", bookData };
};

export const findBooksByGenre = async (genre) => {
  const bookData = await bookModel.find({ genres: genre }).toArray();
  return { message: "Book data", bookData };
};

export const skipLimitBooks = async () => {
  const bookData = await bookModel
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
  return { message: "Book data", bookData };
};

export const booksWithIntegerYear = async () => {
  const bookData = await bookModel.find({ year: { $type: "int" } }).toArray();
  return { message: "Book data", bookData };
};

export const excludeGenres = async () => {
  const bookData = await bookModel
    .find({
      genres: { $nin: ["Horror", "Science Fiction"] },
    })
    .toArray();
  return { message: "Book data", bookData };
};

export const deleteOldBooks = async () => {
  const result = await bookModel.deleteMany({
    year: { $lt: 2000 },
  });
  return { message: "Books deleted", deletedCount: result.deletedCount };
};

export const aggregate1 = async () => {
  const bookData = await bookModel
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
  return { message: "Aggregate1", bookData };
};

export const aggregate2 = async () => {
  const bookData = await bookModel
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { title: 1, author: 1, year: 1, _id: 0 } },
    ])
    .toArray();
  return { message: "Aggregate2", bookData };
};

export const aggregate3 = async () => {
  const bookData = await bookModel
    .aggregate([{ $unwind: "$genres" }])
    .toArray();
  return { message: "Book data", bookData };
};

export const aggregate4 = async () => {
  const bookData = await bookModel
    .aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "book_id",
          as: "book_logs",
        },
      },
    ])
    .toArray();
  return { message: "Book and Logs", bookData };
};
