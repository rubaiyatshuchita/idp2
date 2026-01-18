import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  makeStyles,
} from '@material-ui/core';
import { AddShoppingCart } from '@material-ui/icons';
import { addToCart } from '../slices/cartSlice';

const useStyles = makeStyles((theme) => ({
  root: {
    maxWidth: 345,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  media: {
    height: 200,
    backgroundSize: 'contain',
  },
  content: {
    flexGrow: 1,
  },
  price: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    fontSize: '1.2rem',
  },
  stock: {
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
  },
}));

const ProductCard = ({ product }) => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        qty: 1,
      })
    );
  };

  return (
    <Card className={classes.root}>
      <CardActionArea component={Link} to={`/product/${product._id}`}>
        <CardMedia
          className={classes.media}
          image={product.image}
          title={product.name}
        />
        <CardContent className={classes.content}>
          <Typography gutterBottom variant="h6" component="h2">
            {product.name}
          </Typography>
          <Typography
            variant="body2"
            color="textSecondary"
            component="p"
            noWrap
          >
            {product.description}
          </Typography>
          <Typography className={classes.price} gutterBottom>
            ${product.price.toFixed(2)}
          </Typography>
          <Typography className={classes.stock}>
            {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button
          size="small"
          color="primary"
          startIcon={<AddShoppingCart />}
          onClick={handleAddToCart}
          disabled={product.countInStock === 0}
          fullWidth
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard; 