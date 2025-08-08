const mongoose = require("mongoose");
const { string, boolean } = require("zod");

mongoose.connect("mongodb+srv://SantoshDh:Santosh25@course-selling-app.xxf62ht.mongodb.net/Todo-app")

const todoSchema = mongoose.Schema({
    title: string,
    description: string,
    completed: boolean
})

const todo = mongoose.model('todos', todoSchema);

module.exports = {
    todo
}