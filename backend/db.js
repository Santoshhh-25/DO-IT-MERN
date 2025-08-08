require('dotenv').config();
const mongoose = require("mongoose");
const { string, boolean } = require("zod");

mongoose.connect(process.env.MONGO_URI);

const todoSchema = mongoose.Schema({
    title: string,
    description: string,
    completed: boolean
})

const todo = mongoose.model('todos', todoSchema);

module.exports = {
    todo
}