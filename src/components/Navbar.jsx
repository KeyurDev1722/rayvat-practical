import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Badge,
  Box
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const count = useSelector((s) => s.cart.items.length);

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/login"
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: "#fff", textDecoration: "none" }}
          >
            My Store
          </Typography>

          <Button
            color="inherit"
            component={Link}
            to="/"
          >
            Home
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/cart"
            startIcon={
              <Badge badgeContent={count} color="error">
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Cart
          </Button>
        </Box>

        <Button color="inherit" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
