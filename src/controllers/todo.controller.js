import { Todo } from "../models/todo.model.js";

const addTodo = async (req, res) => {
  const { todoName } = req.body;

  if (!todoName) {
    return res.status(400).json({ message: "Todo Name reqired " });
  }

  const existingTodo = await Todo.findOne({ todoName });

  if (existingTodo) {
    return res.status(400).json({
      message: "Todo already exists",
    });
  }

  const createTodo = await Todo.create({ todoName });

  return res.status(201).json({
    message: "create Todo successfully",
    createTodo,
  });
};

const deleteTodo = async (req, res) => {
  const { id } = req.params;

  const deleteTodo = await Todo.findByIdAndDelete(id);

  if (!deleteTodo) {
    return res.status(400).json({
      message: " Wrong User id ",
    });
  }

  return res.status(200).json({
    message: "todo delete successfuly",
  });
};

const getAllTodo = async (req, res) => {
  const { id } = req.params;

  const getAllTodo = await Todo.find();

  return res.status(200).json({
    message: "All Todo fetch successfully",
    length: getAllTodo.length,
    getAllTodo,
  });
};

const UpdateTodo = async (req, res) => {
  const { id } = req.params;
  const { todoName } = req.body;

  if (!todoName) {
    return res.status(400).json({
      message: "todoName required",
    });
  }
  const updateTodo = await Todo.findByIdAndUpdate(
    id,
    { todoName },
    { new: true },
  );

  if (!updateTodo) {
    return res.status(409).json({ message: "Todo not found " });
  }

  return res.status(201).json({
    message: "Todo Update successfully",
    updateTodo,
  });
};

export { addTodo, deleteTodo, getAllTodo, UpdateTodo };