
import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        listId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "List",
            default: null
        },
        dueDate: {
            type: Date,
            default: null
        },
        timeFrom: {
        type: String,
        default: ""
        },

        timeUntil: {
        type: String,
        default: ""
        },

        isCompleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;

