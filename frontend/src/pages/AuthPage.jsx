
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";


import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";

const AuthPage = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/profile";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const { username, email, password } = formData;

    if (!email || !password || (!isLoginMode && !username)) {
      setError("Please fill in all required fields.");
      setIsLoading(false);
      return;
    }

    try {
      if (isLoginMode) {
        await login(email, password);
      } else {
        await register(username, email, password);
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.msg ||
        "An unknown error occurred. Please try again.";
      setError(errorMsg);
      setIsLoading(false);
    }
  };

  
  if (isAuthenticated) {
    return (
      <Container maxWidth="sm" sx={{ textAlign: "center", p: 4 }}>
        <CircularProgress color="success" />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Redirecting...
        </Typography>
      </Container>
    );
  }

  return (
   
    <Container component="main" maxWidth="xs" sx={{ mt: 4, mb: 4 }}>
      
      <Box
        sx={{
          p: 4,
          border: 1,
          borderColor: "grey.300",
          borderRadius: 2,
          boxShadow: 3,
          bgcolor: "background.paper",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h4"
          component="h2"
          sx={{ mb: 4, fontWeight: "bold", color: "success.main" }}
        >
          {isLoginMode ? "Sign In" : "Create Account"}
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ width: "100%", mt: 1 }}
        >
          
          {!isLoginMode && (
            <TextField
              margin="normal"
              required={!isLoginMode}
              fullWidth
              id="username"
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              autoFocus
              color="success"
            />
          )}

          
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            color="success"
          />

          
          <TextField
            margin="normal"
            required
            fullWidth
            id="password"
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            color="success"
          />

          
          {error && (
            <Alert severity="error" sx={{ mt: 2, mb: 1 }}>
              {error}
            </Alert>
          )}

          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="success"
            disabled={isLoading}
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : isLoginMode ? (
              "Login"
            ) : (
              "Register"
            )}
          </Button>
        </Box>

       
        <Typography variant="body2" sx={{ mt: 3, color: "text.secondary" }}>
          {isLoginMode
            ? "Don't have an account? "
            : "Already have an account? "}
          <Button
            onClick={() => {
              setIsLoginMode(!isLoginMode);
              setError("");
              setFormData({ username: "", email: "", password: "" });
            }}
            color="primary"
            size="small"
            sx={{ fontWeight: "bold" }}
          >
            {isLoginMode ? "Register here" : "Login here"}
          </Button>
        </Typography>
      </Box>
    </Container>
  );
};

export default AuthPage;
