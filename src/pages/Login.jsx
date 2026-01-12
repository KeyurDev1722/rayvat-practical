import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/slices/authSlice";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  CircularProgress
} from "@mui/material";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, user, loading } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const submit = () => {
    dispatch(loginUser(form));
  };

  useEffect(() => {
    if (user && localStorage.getItem("token")) {
      window.location.href = "/"
    }
  }, [user, navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f6f8"
      }}
    >
      <Card sx={{ width: 350 }}>
        <CardContent>
          <Typography
            variant="h5"
            fontWeight="bold"
            textAlign="center"
            mb={3}
          >
            Login
          </Typography>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={submit}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>

          {error && (
            <Typography
              color="error"
              variant="body2"
              mt={2}
              textAlign="center"
            >
              {error}
            </Typography>
          )}

          <Typography
            variant="caption"
            display="block"
            textAlign="center"
            mt={3}
            color="text.secondary"
          >
            Test credentials: <b>test / test</b>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
