const express = require("express");
const cors = require("cors")

const app = express();

const { createTodo, updateTodo } = require("./types");
const { parse } = require("zod");
const { todo } = require("./db")

app.use(express.json());
app.use(cors());

const PORT = 5000;
app.listen(PORT, () => {
    console.log("Server listening on Port ", PORT);
});

app.post("/todo", async function (req, res) {
    const createPayload = req.body;

    const parsedPayload = createTodo.safeParse(createPayload);
    if (!parsedPayload.success) {
        res.statusCode(411).json({
            msg: "Incorrect Input! Send the correct input"
        })
        return;
    }

    //put in db
    await todo.create({
        title: createPayload.title,
        description: createPayload.description,
        completed: false
    })
    res.json({
        msg: "Todo created"
    })
})

app.get("/todos", async function (req, res) {
    const todoResponse = await todo.find({});
    if (todoResponse) {
        res.status(200).json({
            todoResponse
        })
    }
})


app.put("/completed", async function (req, res) {
    const updatedPayload = req.body;
    const parsedPayload = updateTodo.safeParse(updatedPayload);

    if (!parsedPayload.success) {
        res.status(411).json({
            msg: "Incorrect Input! Send the correct input"

        })
        return;
    }
    await todo.updateOne({
        _id: req.body._id
    }, {
        completed: true

    })

    res.json({
        msg: "Todo marked as completed"
    })
})

app.delete("/todo/:id", async function (req, res) {
    const todoId = req.params.id;
    try {
        await todo.deleteOne({ _id: todoId });
        res.json({ msg: "Todo deleted successfully" });
    } catch (e) {
        res.status(500).json({ msg: "Error deleting todo" });

    }
})