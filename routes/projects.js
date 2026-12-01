import { Router } from "express";
import Project from "../models/Project.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();
router.param("id", validateId);

// GET /api/projects: ყველა პროექტი
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.status(200).json(projects);
});

// GET /api/projects/:id: ერთი პროექტი
router.get("/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });
  res.status(200).json(project);
});

// POST /api/projects: ახალი პროექტის დამატება
router.post("/", async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
});

// PUT /api/projects/:id: პროექტის რედაქტირება
router.put("/:id", async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });
  res.status(200).json(project);
});

// DELETE /api/projects/:id: პროექტის წაშლა
router.delete("/:id", async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });
  res.status(200).json({ message: "პროექტი წაიშალა", deleted: project });
});

export default router;
