import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Grid,
  Card,
  CardMedia,
  Typography,
  Button,
  FormControl,
  Select,
  MenuItem,
  makeStyles,
  Container,
  Divider,
} from '@material-ui/core';
import { AddShoppingCart } from '@material-ui/icons';
import { fetchProductDetails } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import Loading from '../components/Loading';
import Message from '../components/Message';

const useStyles = makeStyles((theme) => ({
  root: {
    marginTop: theme.spacing(4),
  },
  media: {
    height: 400,
    backgroundSize: 'contain',
  },
  price: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    fontSize: '1.5rem',
    marginBottom: theme.spacing(2),
  },
  divider: {
    margin: theme.spacing(2, 0),
  },
  stockSelect: {
    minWidth: 100,
    marginRight: theme.spacing(2),
  },
  addToCartButton: {
    marginTop: theme.spacing(2),
  },
  description: {
    marginTop: theme.spacing(2),
  },
}));

const ProductScreen = () => {
  const classes = useStyles();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);

  const { product, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  if (loading) return <Loading />;
  if (error) return <Message severity="error">{error}</Message>;
  if (!product) return null;

  return (
    <Container>
      <Grid container spacing={4} className={classes.root}>
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              className={classes.media}
              image={product.image}
              title={product.name}
            />
          </Card>
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {product.name}
          </Typography>

          <Typography className={classes.price}>
            ${product.price.toFixed(2)}
          </Typography>

          <Divider className={classes.divider} />

          <Typography variant="body1" className={classes.description}>
            {product.description}
          </Typography>

          <Divider className={classes.divider} />

          {/* Stock and Add to Cart */}
          {product.countInStock > 0 ? (
            <>
              <Grid container alignItems="center">
                <Grid item>
                  <FormControl variant="outlined" className={classes.stockSelect}>
                    <Select
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                    >
                      {[...Array(product.countInStock).keys()].map((x) => (
                        <MenuItem key={x + 1} value={x + 1}>
                          {x + 1}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    startIcon={<AddShoppingCart />}
                    onClick={handleAddToCart}
                    className={classes.addToCartButton}
                  >
                    Add to Cart
                  </Button>
                </Grid>
              </Grid>
              <Typography variant="body2" color="textSecondary">
                {product.countInStock} items in stock
              </Typography>
            </>
          ) : (
            <Message severity="error">Out of Stock</Message>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductScreen; 