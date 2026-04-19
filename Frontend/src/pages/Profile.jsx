import { useEffect, useState, useCallback, useRef } from "react";
import axiosInstance from "../api/axiosInstance";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet's default icon paths when bundlers change location
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function Profile() {
  const [user, setUser] = useState(null);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [routeName, setRouteName] = useState("");
  const [routeGeo, setRouteGeo] = useState(null); // geojson coordinates for polyline
  const [steps, setSteps] = useState([]);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const mapRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axiosInstance.get("/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
        // fetch saved routes
        const routesRes = await axiosInstance.get('/auth/routes', { headers: { Authorization: `Bearer ${token}` } });
        setSavedRoutes(routesRes.data.savedRoutes || []);
      } catch (error) {
        console.error("Fetch profile error:", error);
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleShowRoute = async () => {
    if (!origin || !destination) {
      alert("Please enter both origin and destination");
      return;
    }

    // Use Nominatim for geocoding (text -> lat/lon) and OSRM for routing
    try {
      const geocode = async (q) => {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}`;
        const r = await fetch(url, { headers: { 'User-Agent': 'FlightX/1.0 (youremail@example.com)' } });
        const data = await r.json();
        if (!data || data.length === 0) return null;
        return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
      };

      const o = await geocode(origin);
      const d = await geocode(destination);
      if (!o || !d) {
        alert('Could not geocode origin or destination');
        return;
      }

      // OSRM route
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${o.lon},${o.lat};${d.lon},${d.lat}?overview=full&geometries=geojson&steps=true`;
      const rr = await fetch(osrmUrl);
      const routeData = await rr.json();
      if (!routeData || routeData.code !== 'Ok') {
        console.error('OSRM error', routeData);
        alert('Could not fetch route from routing server');
        return;
      }

      const leg = routeData.routes[0].legs[0];
      const coords = routeData.routes[0].geometry.coordinates.map(([lon, lat]) => [lat, lon]);
      setRouteGeo({ coords, bounds: [[o.lat, o.lon], [d.lat, d.lon]] });

      const newSteps = leg.steps.map((s, idx) => ({ id: idx, instruction: s.maneuver.instruction || s.name || '', distance: `${s.distance.toFixed(0)} m`, duration: `${Math.round(s.duration)} s` }));
      setSteps(newSteps);

      // center map
      if (mapRef.current) {
        const map = mapRef.current;
        if (coords.length) {
          map.fitBounds(coords);
        }
      }
    } catch (error) {
      console.error("Fetch route error:", error);
      alert(error?.message || "Could not fetch route");
    }
  };

  const handleSaveRoute = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axiosInstance.post('/auth/routes', { origin, destination, name: routeName }, { headers: { Authorization: `Bearer ${token}` } });
      setSavedRoutes(res.data.savedRoutes || []);
      alert('Route saved');
    } catch (error) {
      console.error('Save route error:', error);
      alert(error?.response?.data?.message || 'Could not save route');
    }
  };

  const handleDeleteRoute = async (id) => {
    const token = localStorage.getItem('token');
    try {
      const res = await axiosInstance.delete(`/auth/routes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setSavedRoutes(res.data.savedRoutes || []);
    } catch (error) {
      console.error('Delete route error:', error);
      alert('Could not delete route');
    }
  };

  const handleLoadSavedRoute = useCallback((route) => {
    setOrigin(route.origin);
    setDestination(route.destination);
    // trigger show route
    setTimeout(() => handleShowRoute(), 100);
  }, [origin, destination, isLoaded]);

  if (!user) return null;

  return (
    <Box sx={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "flex-start", py: 6 }}>
      <Card sx={{ width: 960, borderRadius: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Profile
          </Typography>

          <Typography sx={{ mb: 2 }}>Name: {user.name}</Typography>
          <Typography sx={{ mb: 2 }}>Email: {user.email}</Typography>
          <Typography sx={{ mb: 2 }}>Role: {user.role}</Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" gutterBottom>
            Track a Route
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField
              label="Origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              fullWidth
            />

            <TextField
              label="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              fullWidth
            />

            <Button variant="contained" color="primary" onClick={handleShowRoute}>
              Show Route
            </Button>

            <TextField
              label="Save as (optional)"
              value={routeName}
              onChange={(e) => setRouteName(e.target.value)}
              sx={{ minWidth: 200 }}
            />

            <Button variant="outlined" color="secondary" onClick={handleSaveRoute}>
              Save Route
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 3 }}>
            <Box sx={{ flex: 1 }}>
              <MapContainer whenCreated={(map) => (mapRef.current = map)} style={{ width: '100%', height: '480px' }} center={[20, 0]} zoom={2}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
                {routeGeo && (
                  <>
                    <Polyline positions={routeGeo.coords} color="#1976d2" />
                    <Marker position={routeGeo.coords[0]}>
                      <Popup>Origin</Popup>
                    </Marker>
                    <Marker position={routeGeo.coords[routeGeo.coords.length - 1]}>
                      <Popup>Destination</Popup>
                    </Marker>
                  </>
                )}
              </MapContainer>
            </Box>

            <Box sx={{ width: 360 }}>
              <Typography variant="h6">Steps</Typography>
              <List>
                {steps.map((s) => (
                  <ListItem key={s.id}>
                    <ListItemText primary={<span dangerouslySetInnerHTML={{ __html: s.instruction }} />} secondary={`${s.distance} • ${s.duration}`} />
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6">Saved Routes</Typography>
              <List>
                {savedRoutes.map((r) => (
                  <ListItem key={r._id} secondaryAction={<IconButton edge="end" aria-label="delete" onClick={() => handleDeleteRoute(r._id)}><DeleteIcon/></IconButton>} button onClick={() => handleLoadSavedRoute(r)}>
                    <ListItemText primary={r.name || `${r.origin} → ${r.destination}`} secondary={new Date(r.createdAt).toLocaleString()} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button variant="outlined" color="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Profile;
