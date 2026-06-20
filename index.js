import express from "express";
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Changed to 'let' in case you want to use .filter() in the future
let allTodos = [];

// 1. Create a new todo
app.post("/todo", (req, res) => {
  const { title } = req.body;
  
  const newTodo = {
    id: Date.now(), // Generates a numeric timestamp
    title,
  };
  
  allTodos.push(newTodo);

  res.status(201).json({
    message: "New todo created",
    todos: allTodos, // Consistent plural for array
  });
});

// 2. Get all todos
app.get("/todo", (req, res) => {
  res.status(200).json({
    todos: allTodos, // Changed from 'todo' to 'todos' for consistency
  });
});

// 3. Get single todo
app.get("/todo/:id", (req, res) => {
  const { id } = req.params;
  // +id converts string to number
  const todo = allTodos.find((item) => item.id === +id); 

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.status(200).json({
    todo: todo, // Consistent singular key for a single object
  });
});

// 4. Delete todo
app.delete("/todo/:id", (req, res) => {
  const { id } = req.params;
  const index = allTodos.findIndex((item) => item.id === +id);

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  allTodos.splice(index, 1);
  res.status(200).json({
    message: "Todo deleted",
    todos: allTodos,
  });
});

// 5. Edit todo
app.put("/todo/:id", (req, res) => {
  const { id } = req.params;
  const index = allTodos.findIndex((item) => item.id === +id);

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  allTodos[index].title = req.body.title;

  res.status(200).json({
    message: "Todo edited successfully",
    todos: allTodos,
  });
});

// Clickable link setup for your terminal
app.listen(port, () => {
  console.log(`Server is running! Click here: http://localhost:${port}`);
});