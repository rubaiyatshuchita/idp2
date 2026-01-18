import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  makeStyles,
} from '@material-ui/core';
import {
  ShoppingCart,
  AccountCircle,
  ExitToApp,
  Dashboard,
} from '@material-ui/icons';
import { logout } from '../slices/authSlice';

const useStyles = makeStyles((theme) => ({
  grow: {
    flexGrow: 1,
  },
  title: {
    textDecoration: 'none',
    color: 'white',
    marginRight: theme.spacing(2),
  },
  button: {
    color: 'white',
    marginLeft: theme.spacing(2),
  },
}));

const Header = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = React.useState(null);

  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          component={Link}
          to="/"
          variant="h6"
          className={classes.title}
        >
          BAIUST E-CAFE
        </Typography>

        <div className={classes.grow} />

        <Button
          component={Link}
          to="/cart"
          color="inherit"
          className={classes.button}
          startIcon={
            <Badge badgeContent={cartItems.length} color="secondary">
              <ShoppingCart />
            </Badge>
          }
        >
          Cart
        </Button>

        {user ? (
          <>
            <IconButton
              edge="end"
              color="inherit"
              onClick={handleMenuOpen}
              className={classes.button}
            >
              <AccountCircle />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              {user.isAdmin && (
                <MenuItem
                  component={Link}
                  to="/admin/dashboard"
                  onClick={handleMenuClose}
                >
                  <Dashboard fontSize="small" style={{ marginRight: 8 }} />
                  Dashboard
                </MenuItem>
              )}
              <MenuItem
                component={Link}
                to="/profile"
                onClick={handleMenuClose}
              >
                <AccountCircle fontSize="small" style={{ marginRight: 8 }} />
                Profile
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ExitToApp fontSize="small" style={{ marginRight: 8 }} />
                Logout
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Button
            component={Link}
            to="/login"
            color="inherit"
            className={classes.button}
          >
            Sign In
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header; 