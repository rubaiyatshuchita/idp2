import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import {
  Grid,
  Typography,
  Container,
  makeStyles,
  TextField,
  InputAdornment,
} from '@material-ui/core';
import { Search } from '@material-ui/icons';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import Message from '../components/Message';
import { fetchProducts } from '../slices/productSlice';

const useStyles = makeStyles((theme) => ({
  title: {
    marginBottom: theme.spacing(4),
  },
  searchField: {
    marginBottom: theme.spacing(4),
  },
  productGrid: {
    marginBottom: theme.spacing(4),
  },
}));

const HomeScreen = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get('keyword') || '';

  const { products, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts({ keyword }));
  }, [dispatch, keyword]);

  return (
    <Container>
      <Typography variant="h4" component="h1" className={classes.title}>
        Latest Products
      </Typography>

      <TextField
        className={classes.searchField}
        variant="outlined"
        fullWidth
        placeholder="Search products..."
        value={keyword}
        onChange={(e) => {
          const searchParams = new URLSearchParams(location.search);
          if (e.target.value) {
            searchParams.set('keyword', e.target.value);
          } else {
            searchParams.delete('keyword');
          }
          window.history.pushState(
            {},
            '',
            `${location.pathname}?${searchParams.toString()}`
          );
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />

      {loading ? (
        <Loading />
      ) : error ? (
        <Message severity="error">{error}</Message>
      ) : (
        <Grid container spacing={3} className={classes.productGrid}>
          {products.map((product) => (
            <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default HomeScreen; 