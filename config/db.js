import mongoose from "mongoose";

// მონაცემთა ბაზასთან დაკავშირება. მისამართი იკითხება .env ფაილიდან
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI არ არის მითითებული. შექმენით .env ფაილი (იხილეთ .env.example)");
  }

  await mongoose.connect(uri);
  console.log("MongoDB-სთან კავშირი დამყარებულია");
}
