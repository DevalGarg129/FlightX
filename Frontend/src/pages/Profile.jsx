import { useEffect, useState, useCallback } from "react";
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
import { useLoadScript, GoogleMap, DirectionsRenderer } from '@react-google-maps/api';

function Profile() {
  const [user, setUser] = useState(null);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [routeName, setRouteName] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [directionsResult, setDirectionsResult] = useState(null);
  const [steps, setSteps] = useState([]);
  const [savedRoutes, setSavedRoutes] = useState([]);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ['places'],
  });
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

    // Use client-side DirectionsService via google maps API
    if (!isLoaded) {
      alert('Maps script not loaded');
      return;
    }

    try {
      const service = new window.google.maps.DirectionsService();
      service.route(
        {
          origin,
          destination,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === 'OK' && result) {
            setDirectionsResult(result);
            const newSteps = result.routes[0].legs[0].steps.map((s, idx) => ({
              id: idx,
              instruction: s.instructions,
              distance: s.distance.text,
              duration: s.duration.text,
            }));
            setSteps(newSteps);
          } else {
            console.error('Directions request failed:', status);
            alert('Could not get directions: ' + status);
          }
        }
      );
    } catch (error) {
      console.error("Fetch route error:", error);
      alert(error?.response?.data?.message || "Could not fetch route");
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
              {isLoaded ? (
                <GoogleMap mapContainerStyle={{ width: '100%', height: '480px' }} center={{ lat: 20, lng: 0 }} zoom={2}>
                  {directionsResult && <DirectionsRenderer directions={directionsResult} />}
                </GoogleMap>
              ) : (
                <Box>Loading map...</Box>
              )}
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
