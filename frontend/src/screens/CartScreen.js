import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  IconButton,
  Button,
  FormControl,
  Select,
  MenuItem,
  makeStyles,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
} from '@material-ui/core';
import { Delete } from '@material-ui/icons';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import Message from '../components/Message';

const useStyles = makeStyles((theme) => ({
  root: {
    marginTop: theme.spacing(4),
  },
  media: {
    height: 100,
    backgroundSize: 'contain',
  },
  cartItem: {
    marginBottom: theme.spacing(2),
  },
  qtySelect: {
    minWidth: 60,
  },
  summary: {
    padding: theme.spacing(2),
  },
  summaryTitle: {
    marginBottom: theme.spacing(2),
  },
  checkoutButton: {
    marginTop: theme.spacing(2),
  },
  emptyCart: {
    textAlign: 'center',
    marginTop: theme.spacing(4),
  },
}));

const CartScreen = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const handleQuantityChange = (item, qty) => {
    dispatch(addToCart({ ...item, qty }));
  };

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=shipping');
    } else {
      navigate('/shipping');
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const itemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <Container className={classes.root}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>

      {cartItems.length === 0 ? (
        <div className={classes.emptyCart}>
          <Message severity="info">Your cart is empty</Message>
          <Button
            component={Link}
            to="/"
            variant="contained"
            color="primary"
            style={{ marginTop: 16 }}
          >
            Go Back
          </Button>
        </div>
      ) : (
        <Grid container spacing={4}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <List>
              {cartItems.map((item) => (
                <React.Fragment key={item._id}>
                  <ListItem className={classes.cartItem}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={3} sm={2}>
                        <Card>
                          <CardMedia
                            className={classes.media}
                            image={item.image}
                            title={item.name}
                          />
                        </Card>
                      </Grid>
                      <Grid item xs={9} sm={4}>
                        <ListItemText
                          primary={
                            <Link
                              to={`/product/${item._id}`}
                              style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                              {item.name}
                            </Link>
                          }
                          secondary={`$${item.price.toFixed(2)}`}
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <FormControl variant="outlined" className={classes.qtySelect}>
                          <Select
                            value={item.qty}
                            onChange={(e) =>
                              handleQuantityChange(item, Number(e.target.value))
                            }
                          >
                            {[...Array(item.countInStock).keys()].map((x) => (
                              <MenuItem key={x + 1} value={x + 1}>
                                {x + 1}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <ListItemSecondaryAction>
                          <IconButton
                            edge="end"
                            onClick={() => handleRemoveFromCart(item._id)}
                          >
                            <Delete />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </Grid>
                    </Grid>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
            </List>
          </Grid>

          {/* Cart Summary */}
          <Grid item xs={12} md={4}>
            <Card className={classes.summary}>
              <Typography variant="h6" className={classes.summaryTitle}>
                Order Summary
              </Typography>
              <List>
                <ListItem>
                  <ListItemText primary="Items" />
                  <Typography variant="body2">{itemsCount}</Typography>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Subtotal" />
                  <Typography variant="body2">
                    ${subtotal.toFixed(2)}
                  </Typography>
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText primary="Total" />
                  <Typography variant="h6" color="primary">
                    ${subtotal.toFixed(2)}
                  </Typography>
                </ListItem>
              </List>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                className={classes.checkoutButton}
                disabled={cartItems.length === 0}
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default CartScreen; 