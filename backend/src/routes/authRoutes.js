import express from 'express';
import { registerUser, loginUser, getProfile, getSavedRoutes, addSavedRoute, deleteSavedRoute } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile route
router.get('/profile', protect, getProfile);
router.get('/routes', protect, getSavedRoutes);
router.post('/routes', protect, addSavedRoute);
router.delete('/routes/:id', protect, deleteSavedRoute);

export default router;