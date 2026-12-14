
import Todo from "../models/todoModel.js";
import List from "../models/listModel.js";
import mongoose from "mongoose";

// GET: Display logged-in user's tasks
// Optional query: ?listId=...
export const getTasks = async (req, res) => {
    try {
        const { listId } = req.query;

        const filter = {
            userId: req.userId
        };

        // If a listId is provided, show only that list's tasks
        if (listId) {
            if (!mongoose.Types.ObjectId.isValid(listId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid list ID"
                });
            }

            // Check whether the list belongs to this user
            const list = await List.findOne({
                _id: listId,
                userId: req.userId
            });

            if (!list) {
                return res.status(404).json({
                    success: false,
                    message: "List not found"
                });
            }

            filter.listId = listId;
        }

        const tasks = await Todo.find(filter)
            .sort({ dueDate: 1, timeFrom: 1, createdAt: -1 });

        res.status(200).json({
            success: true,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// POST: Add a new task with date and time
export const addTask = async (req, res) => {
    try {
        const {
            title,
            listId,
            dueDate,
            timeFrom,
            timeUntil
        } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        // Validate list only when a listId is provided
        if (listId) {
            if (!mongoose.Types.ObjectId.isValid(listId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid list ID"
                });
            }

            const list = await List.findOne({
                _id: listId,
                userId: req.userId
            });

            if (!list) {
                return res.status(404).json({
                    success: false,
                    message: "List not found"
                });
            }
        }

        // Validate date format
        if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
            return res.status(400).json({
                success: false,
                message: "Invalid date format. Use YYYY-MM-DD"
            });
        }

        // Validate time format
        const validTime = (value) =>
            !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

        if (!validTime(timeFrom) || !validTime(timeUntil)) {
            return res.status(400).json({
                success: false,
                message: "Invalid time format. Use HH:mm"
            });
        }

        // Ensure end time is after start time
        if (timeFrom && timeUntil && timeUntil <= timeFrom) {
            return res.status(400).json({
                success: false,
                message: "End time must be after start time"
            });
        }

        const newTask = await Todo.create({
            title: title.trim(),
            userId: req.userId,
            listId: listId || null,
            dueDate: dueDate || "",
            timeFrom: timeFrom || "",
            timeUntil: timeUntil || ""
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


// DELETE: Delete logged-in user's task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const deletedTask = await Todo.findOneAndDelete({
            _id: id,
            userId: req.userId
        });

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


// PUT: Update task title, list, date, time or completion status
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            listId,
            isCompleted,
            dueDate,
            timeFrom,
            timeUntil
        } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const updateData = {};

        // Update title
        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot be empty"
                });
            }

            updateData.title = title.trim();
        }

        // Update list
        if (listId !== undefined) {
            if (listId === null || listId === "") {
                updateData.listId = null;
            } else {
                if (!mongoose.Types.ObjectId.isValid(listId)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid list ID"
                    });
                }

                const list = await List.findOne({
                    _id: listId,
                    userId: req.userId
                });

                if (!list) {
                    return res.status(404).json({
                        success: false,
                        message: "List not found"
                    });
                }

                updateData.listId = listId;
            }
        }

        // Update completion status
        if (isCompleted !== undefined) {
            updateData.isCompleted = isCompleted;
        }

        // Update date
        if (dueDate !== undefined) {
            if (
                dueDate &&
                !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid date format. Use YYYY-MM-DD"
                });
            }

            updateData.dueDate = dueDate || "";
        }

        // Update start time
        if (timeFrom !== undefined) {
            if (
                timeFrom &&
                !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeFrom)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid start time format"
                });
            }

            updateData.timeFrom = timeFrom || "";
        }

        // Update end time
        if (timeUntil !== undefined) {
            if (
                timeUntil &&
                !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeUntil)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid end time format"
                });
            }

            updateData.timeUntil = timeUntil || "";
        }

        // Check the final time range if either time changes
        if (
            updateData.timeFrom !== undefined ||
            updateData.timeUntil !== undefined
        ) {
            const existingTask = await Todo.findOne({
                _id: id,
                userId: req.userId
            });

            if (!existingTask) {
                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }

            const finalFrom =
                updateData.timeFrom !== undefined
                    ? updateData.timeFrom
                    : existingTask.timeFrom;

            const finalUntil =
                updateData.timeUntil !== undefined
                    ? updateData.timeUntil
                    : existingTask.timeUntil;

            if (finalFrom && finalUntil && finalUntil <= finalFrom) {
                return res.status(400).json({
                    success: false,
                    message: "End time must be after start time"
                });
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No update data provided"
            });
        }

        const updatedTask = await Todo.findOneAndUpdate(
            {
                _id: id,
                userId: req.userId
            },
            {
                $set: updateData
            },
            {
                new: true,
                runValidators: true
            }
        );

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
