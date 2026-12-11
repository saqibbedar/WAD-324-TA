import express from "express";
import dotenv from "dotenv/config";
import mongoose from "mongoose";

// instantiate express
const app = express();

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: "",
    trim: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Todo = mongoose.model("Todo", todoSchema);

// config ejs
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", async (req, res) => {
  const todo = {
    title: "Some todo",
    description: "Some description"
  }

  await Todo.create(todo);
  res.json("todo created")
});

const PORT = 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to database");

    app.listen(PORT, () =>
      console.log(`Server is running at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.error(`${e}: error while connecting to database`));
