const router = require('express').Router();

const taskCtrl = require('controllers/taskCtrl.js');

router.post('/task',taskCtrl.createTask)
router.get('/task/:id', taskCtrl.getTask);
router.patch("/task", taskCtrl.updateTask);
router.delete("/delete/:id" , taskCtrl.deleteTask)
module.exports = router;