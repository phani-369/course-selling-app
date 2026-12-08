import express from "express";
import mongoose from "mongoose";
import authRoutes from "./src/routes/auth.js";
import {reqAuth,reqRole} from "./src/middleware/auth_role.js";

const app = express();
const port = 3000;
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/courses", (req, res) => {
  res.json({ message: "Anyone can view courses" });
});

app.get("/student/mycourses", reqAuth, (req, res) => {
  res.status(200).json({
    message:
      "true now you have reached the end point using middleware of authentication",
  });
});

app.get("/admin/hitapi",reqAuth,reqRole("admin"),(req,res)=>{
  res.status(200).json({
    message:"you have hit the admin api as well"
  })
})

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
} catch (error) {
  console.error("Could not connect to MongoDB:", error);
  process.exit(1);
}
