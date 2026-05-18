const { time } = require("node:console");
const Tasks = require("/home/radhi/workspace/CR/models/taskModel.js");

const taskCtrl = {
      createTask: async (req,res) => {
        const newTask = {
        
        title: req.body.title,
        description: req.body.description,
        status: req.body.status,
        createdAt : time.createdAt
    };
        task.push(newTask);
        res.status(201).json(newTask);
      },
      getTask: async (req, res) => {
        try {
            const user = await Users.findById(req.params.id)
                .select("title");

            if (!task) {
                return res.status(400).json({ msg: "requested task does not exist." });
            }

            res.json({ task });
        } catch (err) {
            return res.status(500).json({ msg: err.message });
        }
    },
    updateTask: async (req, res) => {
        try {
            const { title , description ,status } =
                req.body;
            if (!title) {
                return res.status(400).json({ msg: "Please add title of you task." });
            }

            await Users.findOneAndUpdate(
                { _id: req.task._id },
                { status }
            );

            res.json({ msg: "Task updated successfully." });
        } catch (err) {
            return res.status(500).json({ msg: err.message });
        }
    },
    deleteTask: async (req, res) => {
        const taskIndex = users.findIndex(u => u.id === parseInt(req.params.id));
        if (taskIndex === -1) return res.status(404).json({ message: 'task not found' });

        const deletedTask = tasks.splice(taskIndex, 1);
        res.json(deletedTask[0]);
    },
};
module.exports = taskCtrl;