const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const tdata = require("./db/taskschema");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));
app.use(methodOverride("_method"));

async function connectdb() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/taskdb");
        console.log("Connected to db");
    } catch (err) {
        console.log("Database Error:");
        console.log(err);
    }
}

connectdb();

app.get("/", async (req, res) => {
    const tasks = await tdata.find();
    res.render("index", { tasks });
});

app.post("/addtask", async (req, res) => {
    const { newtask, priority } = req.body;

    await tdata.create({
        task: newtask,
        tid: uuidv4(),
        priority: priority,
        completed: false
    });

    console.log("Task Added");
    res.redirect("/");
});

app.delete("/:id", async (req, res) => {
    const { id } = req.params;

    await tdata.findByIdAndDelete(id);

    res.redirect("/");
});

app.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { task, priority } = req.body;

    await tdata.findByIdAndUpdate(
        id,
        {
            task,
            priority
        },
        { new: true }
    );

    res.redirect("/");
});

app.listen(3001, () => {
    console.log("To-Do List App is running on port 3001");
});