import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/productSlice";
import {
  addToCart,
  increment,
  decrement,
} from "../store/slices/cartSlice";

import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

export default function Home() {
  const dispatch = useDispatch();
  const products = useSelector((s) => s.products.list);
  const cartItems = useSelector((s) => s.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const getQuantity = (productId) => {
    const item = cartItems.find((i) => i.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: 3,
        p: 3,
      }}
    >
      {products.map((p) => {
        const quantity = getQuantity(p.id);
        return (
          <Card key={p.id} sx={{ display: "flex", flexDirection: "column" }}>
            <CardMedia
              component="img"
              image={p.thumbnail}
              alt={p.title}
              sx={{ height: 160, objectFit: "cover" }}
            />

            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6">{p.title}</Typography>
              <Typography variant="body1" color="text.secondary">
                ₹{p.price}
              </Typography>

              {quantity === 0 ? (
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => dispatch(addToCart(p))}
                >
                  Add to Cart
                </Button>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mt: 2,
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={() => dispatch(decrement(p.id))}
                  >
                    <RemoveIcon />
                  </IconButton>

                  <Typography>{quantity}</Typography>

                  <IconButton
                    size="small"
                    onClick={() => dispatch(increment(p.id))}
                  >
                    <AddIcon />
                  </IconButton>
                </Box>
              )}
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
}
