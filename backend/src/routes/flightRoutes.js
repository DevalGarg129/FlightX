import express from 'express';
import {
    addFlight,
    getAllFlights,
    searchFlights
} from '../controllers/flightController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { adminOnly } from '../middlewares/adminMiddleware.js';
import client from '../utils/redis.client.js';

const router = express.Router();

router.post("/add", addFlight);
router.get('/flights', async (req, res) => {
    try {
        const cacheKey = "flights";

        const cachedData = await client.get(cacheKey);
        if (cachedData) {
            console.log("Cache HIT");
            return res.json(JSON.parse(cachedData));
        }

        console.log("CACHE MISS");

        const flights = await getAllFlights();
        await client.setEx(cacheKey, 60 * 60, JSON.stringify(flights));
        res.json(flights);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
});
router.get('/search', searchFlights);
router.post('/add', protect, adminOnly, addFlight);
export default router;