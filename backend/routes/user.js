const express = require('express');
const { updateCaloriesGoal, changePassword, deleteAccount } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth'); 

const router = express.Router();

router.put('/update-calories-goal', authMiddleware, updateCaloriesGoal);
router.put('/change-password', authMiddleware, changePassword);
router.delete('/delete-account', authMiddleware, deleteAccount); 

module.exports = router;


