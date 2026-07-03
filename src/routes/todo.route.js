import { Router } from "express";
import {
  addTodo,
  deleteTodo,
  getAllTodo,
  UpdateTodo,
} from "../controllers/todo.controller.js";

const router = Router();

router.route("/add-todo").post(addTodo);
router.route("/delete-todo/:id").post(deleteTodo);
router.route("/get-all-todo").get(getAllTodo);
router.route("/update-todo/:id").patch(UpdateTodo);

export default router;  