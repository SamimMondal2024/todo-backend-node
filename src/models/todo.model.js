import { model, Schema } from "mongoose";

const todoSchema = new Schema(
  {
    todoName: {
      type: String,
      require: true,
    },
    isCompleted: {
      type: Boolean,
    },
  },
  { timestamps: true },
);

const Todo = model("Todo", todoSchema);

export { Todo };