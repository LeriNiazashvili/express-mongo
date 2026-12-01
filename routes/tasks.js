import { Router } from "express";
import Task from "../models/Task.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();
router.param("id", validateId);

// GET /api/tasks: ყველა დავალება. ფილტრი: /api/tasks?done=true
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.done === "true") filter.done = true;
  if (req.query.done === "false") filter.done = false;

  const tasks = await Task.find(filter);
  res.status(200).json(tasks);
});

// GET /api/tasks/:id: ერთი დავალება
router.get("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });
  res.status(200).json(task);
});

// POST /api/tasks: ახალი დავალების დამატება
router.post("/", async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
});

// PUT /api/tasks/:id: დავალების რედაქტირება
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!task) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });
  res.status(200).json(task);
});

// DELETE /api/tasks/:id: დავალების წაშლა
router.delete("/:id", async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });
  res.status(200).json({ message: "დავალება წაიშალა", deleted: task });
});

export default router;
