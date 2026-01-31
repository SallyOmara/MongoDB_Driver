import { Router } from "express";

const router = Router();

import { logsCollection, insertLog } from "./log.service.js";

router.post("/create-capped-logs", async (req, res) => {
  const logsCollectionCreated = await logsCollection();
  res.status(201).json({
    message: "Capped logs collection created",
    logsCollectionCreated,
  });
});

router.post("/insert-log", async (req, res) => {
  const logInserted = await insertLog(req.body);
  res.status(201).json({
    message: "Log inserted",
    logInserted,
  });
});

export default router;
