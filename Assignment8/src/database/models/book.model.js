import { db } from "../connection.js";

export const bookModel = db.collection("books");

export const BookModelConfig = {
  validationRules: {
    validator: {
      $and: [{ title: { $type: "string" } }, { title: { $ne: "" } }],
    },
  },
};
