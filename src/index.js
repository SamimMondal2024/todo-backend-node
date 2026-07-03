import express, { urlencoded } from "express";
import dotenv from "dotenv";
import dbConnect from "./dbConnect/dbConnect.js";
import todoRoute from "./routes/todo.route.js";
import cors from "cors";
dotenv.config({
  path: "./.env",
});

const app = express();
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      //"https://todo-frontend-two-omega.vercel.app",
    ],
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.get("/", (req, res) => {
  res.send("Todo API is running 🚀");
});

app.use("/api/v1/todo", todoRoute);
const PORT = process.env.PORT || 5000;

dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is runnign on Port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("error while connecting db", error);
  });