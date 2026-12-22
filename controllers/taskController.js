const mongoose = require("mongoose");
const Task = require("../models/taskModel");

// 1. Create a new task
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 2. Get all tasks with search, filter, sort and pagination
const getAllTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort, page = 1, limit = 10 } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        const sortOptions = {
            latest: { createdAt: -1 },
            oldest: { createdAt: 1 },
            dueDate: { dueDate: 1 }
        };

        const sortBy = sortOptions[sort] || { createdAt: -1 };

        const currentPage = Math.max(1, Number(page));
        const pageLimit = Math.min(100, Math.max(1, Number(limit)));
        const skip = (currentPage - 1) * pageLimit;

        const totalTasks = await Task.countDocuments(filter);

        const tasks = await Task.find(filter)
            .sort(sortBy)
            .skip(skip)
            .limit(pageLimit);

        res.status(200).json({
            success: true,
            totalTasks,
            currentPage,
            totalPages: Math.ceil(totalTasks / pageLimit),
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// 3. Get a single task by ID
const getTaskById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 4. Update a task
const updateTask = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }

        if (typeof updates.title === "string") {
            updates.title = updates.title.trim();

            if (!updates.title) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot be empty"
                });
            }
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 5. Delete a task
const deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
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
        next(error);
    }
};

// 6. Get task statistics
const getTaskStats = async (req, res, next) => {
    try {
        const totalTasks = await Task.countDocuments();
        const pending = await Task.countDocuments({ status: "Pending" });
        const inProgress = await Task.countDocuments({ status: "In Progress" });
        const completed = await Task.countDocuments({ status: "Completed" });

        res.status(200).json({
            success: true,
            statistics: {
                totalTasks,
                pending,
                inProgress,
                completed
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};
