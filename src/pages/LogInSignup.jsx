import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";

export default function LoginSignup() {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });

  const handleLogin = () => {
    console.log("Login:", loginData);
  };

  const handleSignup = () => {
    console.log("Signup:", signupData);
  };

  return (
    <Container id="loginsignup" maxWidth="lg" sx={{ mt: 5 , height: '80vh', display: 'flex', alignItems: 'center' }}>
      <Box
        sx={{
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Login Form */}
        <Paper sx={{ p: 4, flex: 1, minWidth: 300 }} elevation={6}>
          <Typography variant="h5" gutterBottom>
            Log In
          </Typography>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          />
          <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
            Log In
          </Button>
        </Paper>

        {/* Signup Form */}
        <Paper sx={{ p: 4, flex: 1, minWidth: 300 }} elevation={6}>
          <Typography variant="h5" gutterBottom>
            Sign Up
          </Typography>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={signupData.name}
            onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
          />
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={signupData.email}
            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={signupData.password}
            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
          />
          <Button variant="contained" color="secondary" fullWidth sx={{ mt: 2 }} onClick={handleSignup}>
            Sign Up
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}
