import { Router } from "express";
import { insertAuthor } from "./author.service.js";

const router = Router();

router.post("/create-authors-collection", async (req, res) => {
  const authorInserted = await insertAuthor(req.body);
  res.json({
    message: "Authors collection created implicitly",
    authorInserted,
  });
});

export default router;
