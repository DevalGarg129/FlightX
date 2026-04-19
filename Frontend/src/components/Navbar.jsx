import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthed(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthed(false);
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "white",
        borderBottom: "1px solid #eee",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* Logo */}
        <Box
          onClick={() => navigate("/")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
          }}
        >
          <FlightTakeoffIcon sx={{ color: "primary.main" }} />
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "primary.main" }}>
            FlightX
          </Typography>
        </Box>

        {/* Nav Links */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button onClick={() => navigate("/flights")}>Flights</Button>
          <Button onClick={() => navigate("/dashboard")}>Dashboard</Button>

          {isAuthed ? (
            <>
              <Button onClick={() => navigate("/profile")}>Profile</Button>
              <Button onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Button onClick={() => navigate("/login")}>Login</Button>
              <Button
                variant="contained"
                onClick={() => navigate("/register")}
              >
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;