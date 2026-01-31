import { Router } from "express";
import {
  aggregate1,
  aggregate2,
  aggregate3,
  aggregate4,
  booksCollection,
  booksIndex,
  booksWithIntegerYear,
  deleteOldBooks,
  excludeGenres,
  findBookByTitle,
  findBooksByGenre,
  findBooksByYearRange,
  insertBook,
  insertBooks,
  skipLimitBooks,
  updateFutureBook,
} from "./book.service.js";

export const router = Router();

router.post("/create-collection", async (req, res) => {
  const collectionCreated = await booksCollection();
  res.json({ ok: 1 });
});

router.post("/create-index", async (req, res) => {
  const indexCreated = await booksIndex();
  res.json({ ok: 1 });
});

router.post("/insert-book", async (req, res) => {
  const bookInserted = await insertBook(req.body);
  res.json(bookInserted);
});

router.post("/insert-books", async (req, res) => {
  const booksInserted = await insertBooks(req.body);
  res.json(booksInserted);
});

router.put("/update-future-book", async (req, res) => {
  const futureBookUpdated = await updateFutureBook();
  res.json(futureBookUpdated);
});

router.get("/find-book-by-title", async (req, res) => {
  const bookFound = await findBookByTitle(req.query.title);
  res.json(bookFound);
});

router.get("/find-books-by-year-range", async (req, res) => {
  const booksFound = await findBooksByYearRange();
  res.json(booksFound);
});

router.get("/find-books-by-genre", async (req, res) => {
  const booksFound = await findBooksByGenre(req.query.genre);
  res.json(booksFound);
});

router.get("/skip-limit-books", async (req, res) => {
  const books = await skipLimitBooks();
  res.json(books);
});

router.get("/books-with-integer-year", async (req, res) => {
  const booksWithIntegerYear = await booksWithIntegerYear();
  res.json(booksWithIntegerYear);
});

router.get("/exclude-genres", async (req, res) => {
  const excludeGenres = await excludeGenres();
  res.json(excludeGenres);
});

router.delete("/delete-old-books", async (req, res) => {
  const booksDeleted = await deleteOldBooks(req.query.year);
  res.json(booksDeleted);
});

router.get("/aggregate1", async (req, res) => {
  const aggregate1Result = await aggregate1();
  res.json(aggregate1Result);
});

router.get("/aggregate2", async (req, res) => {
  const aggregate2Result = await aggregate2();
  res.json(aggregate2Result);
});

router.get("/aggregate3", async (req, res) => {
  const aggregate3Result = await aggregate3();
  res.json(aggregate3Result);
});

router.get("/aggregate4", async (req, res) => {
  const aggregate4Result = await aggregate4();
  res.json(aggregate4Result);
});

export default router;
