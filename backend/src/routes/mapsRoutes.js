import express from 'express';
import { getRoute } from '../controllers/mapsController.js';

const router = express.Router();

// GET /api/maps/route?origin=...&destination=...
router.get('/route', getRoute);

export default router;
