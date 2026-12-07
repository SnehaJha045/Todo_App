
import Todo from "../models/todoModel.js";

// GET: Display all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Todo.find();

        res.status(200).json({
            success: true,
            tasks: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// POST: Add a new task
export const addTask = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const newTask = await Todo.create({
            title: title
        });

        res.status(201).json({
            success: true,
            message: "Task added successfully",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE: Delete a task
export const deleteTask = async (req, res) => {
    try {
        const id = req.params.id;

        const deletedTask = await Todo.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// PUT: Update a task
export const updateTask = async (req, res) => {
    try {
        const id = req.params.id;
        const { title } = req.body;

        // Check if title is empty
        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        // Update task in database
        const updatedTask = await Todo.findByIdAndUpdate(
            id,
            { title: title },
            { new: true, runValidators: true }
        );

        // Check if task exists
        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};