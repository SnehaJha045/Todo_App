
import List from "../models/listModel.js";

// GET: Get logged-in user's lists
export const getLists = async (req, res) => {
    try {
        const lists = await List.find({
            userId: req.userId
        }).sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            lists
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// POST: Create a new list
export const createList = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "List name is required"
            });
        }

        const existingList = await List.findOne({
            name: name.trim(),
            userId: req.userId
        });

        if (existingList) {
            return res.status(400).json({
                success: false,
                message: "List already exists"
            });
        }

        const list = await List.create({
            name: name.trim(),
            userId: req.userId
        });

        res.status(201).json({
            success: true,
            message: "List created successfully",
            list
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Delete one of the logged-in user's lists
export const deleteList = async (req, res) => {
    try {
        const list = await List.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!list) {
            return res.status(404).json({
                success: false,
                message: "List not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "List deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
