import mongoose from "mongoose";

// router.param-ით მუშაობს: ამოწმებს, რომ :id MongoDB-ის სწორი ID-ია
export function validateId(req, res, next, id) {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "არასწორი ID ფორმატი" });
  }
  next();
}
