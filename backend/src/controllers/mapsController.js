// Controller to return a Google Maps Embed URL for directions
import dotenv from 'dotenv';
dotenv.config();

export const getRoute = async (req, res) => {
  try {
    const { origin, destination } = req.query;

    if (!origin || !destination) {
      return res.status(400).json({ message: 'origin and destination query parameters are required' });
    }

    const key = process.env.GOOGLE_MAPS_API_KEY;
    if (!key) {
      return res.status(500).json({ message: 'Google Maps API key not configured on server' });
    }

    const embedUrl = `https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(
      key
    )}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&mode=driving`;

    return res.json({ embedUrl });
  } catch (error) {
    console.error('GetRoute Error:', error);
    return res.status(500).json({ message: error.message || 'Server Error' });
  }
};
