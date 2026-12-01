import { Router } from "express";
import User from "../models/User.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();
router.param("id", validateId);

// GET /api/users: ყველა მომხმარებელი
router.get("/", async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});

// GET /api/users/:id: ერთი მომხმარებელი
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });
  res.status(200).json(user);
});

// POST /api/users: ახალი მომხმარებლის დამატება
router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

// PUT /api/users/:id: მომხმარებლის რედაქტირება
router.put("/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // დააბრუნოს განახლებული დოკუმენტი
    runValidators: true, // განახლებისასაც შეამოწმოს წესები
  });
  if (!user) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });
  res.status(200).json(user);
});

// DELETE /api/users/:id: მომხმარებლის წაშლა
router.delete("/:id", async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });
  res.status(200).json({ message: "მომხმარებელი წაიშალა", deleted: user });
});

export default router;
