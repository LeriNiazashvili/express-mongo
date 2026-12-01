import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import usersRouter from "./routes/users.js";
import projectsRouter from "./routes/projects.js";
import tasksRouter from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 3000;

// JSON სხეულის წაკითხვა (POST და PUT მოთხოვნებისთვის)
app.use(express.json());

// მთავარი გვერდი: არსებული რესურსების ჩამონათვალი
app.get("/", (req, res) => {
  res.json({
    message: "Express + MongoDB API მუშაობს",
    resources: ["/api/users", "/api/projects", "/api/tasks"],
  });
});

app.use("/api/users", usersRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/tasks", tasksRouter);

// 404: ამ მისამართზე მარშრუტი არ არსებობს
app.use((req, res) => {
  res.status(404).json({ error: "მარშრუტი ვერ მოიძებნა", path: req.originalUrl });
});

// შეცდომების ერთიანი დამმუშავებელი.
// Express 5-ში async ფუნქციების შეცდომები აქ ავტომატურად მოხვდება.
app.use((err, req, res, next) => {
  // არასწორი JSON მოთხოვნის სხეულში
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "არასწორი JSON ფორმატი" });
  }
  // Mongoose-ის ვალიდაციის შეცდომა (მაგ. აკლია სავალდებულო ველი)
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "ვალიდაციის შეცდომა",
      details: Object.values(err.errors).map((e) => e.message),
    });
  }
  // არასწორი ტიპის მნიშვნელობა (მაგ. done: "abc")
  if (err.name === "CastError") {
    return res.status(400).json({ error: `არასწორი მნიშვნელობა ველისთვის: ${err.path}` });
  }
  // უნიკალური ველის დუბლირება (მაგ. ერთი და იგივე email)
  if (err.code === 11000) {
    return res.status(409).json({
      error: "ასეთი მნიშვნელობა უკვე არსებობს",
      fields: Object.keys(err.keyValue || {}),
    });
  }

  console.error(err);
  res.status(500).json({ error: "სერვერის შიდა შეცდომა" });
});

// სერვერს ვუშვებთ მხოლოდ მას შემდეგ, რაც ბაზასთან კავშირი დამყარდება
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`სერვერი გაშვებულია: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("ბაზასთან დაკავშირება ვერ მოხერხდა:", err.message);
    process.exit(1);
  });
