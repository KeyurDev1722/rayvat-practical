import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Divider
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  increment,
  decrement,
  removeItem
} from "../store/slices/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: "auto" }}>
      <Typography variant="h4" mb={3}>
        Checkout
      </Typography>

      {items.length === 0 && (
        <Typography color="text.secondary">
          Your cart is empty
        </Typography>
      )}

      {items.map((item) => (
        <Card key={item.id} sx={{ mb: 2 }}>
          <CardContent
            sx={{ display: "flex", justifyContent: "space-between" }}
          >
            <Box>
              <Typography variant="h6">{item.title}</Typography>
              <Typography color="text.secondary">
                ₹{item.price} × {item.quantity}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                <IconButton
                  onClick={() => dispatch(decrement(item.id))}
                >
                  <RemoveIcon />
                </IconButton>

                <Typography>{item.quantity}</Typography>

                <IconButton
                  onClick={() => dispatch(increment(item.id))}
                >
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>

            <Box textAlign="right">
              <Typography variant="h6">
                ₹{item.price * item.quantity}
              </Typography>

              <IconButton
                color="error"
                onClick={() => dispatch(removeItem(item.id))}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      ))}

      {items.length > 0 && (
        <>
          <Divider sx={{ my: 2 }} />

          <Typography variant="h5">
            Total: ₹{total}
          </Typography>

          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Place Order
          </Button>
        </>
      )}
    </Box>
  );
}
