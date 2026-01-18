import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Typography, Link, IconButton } from '@material-ui/core';
import { Facebook, Twitter, Instagram } from '@material-ui/icons';

const useStyles = makeStyles((theme) => ({
  footer: {
    backgroundColor: theme.palette.primary.main,
    padding: theme.spacing(6, 0),
    marginTop: 'auto',
    color: 'white',
  },
  socialIcons: {
    marginTop: theme.spacing(2),
    '& > *': {
      margin: theme.spacing(0, 1),
      color: 'white',
    },
  },
}));

const Footer = () => {
  const classes = useStyles();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={classes.footer}>
      <Container maxWidth="lg">
        <Typography variant="h6" align="center" gutterBottom>
          BAIUST E-CAFE
        </Typography>
        <Typography variant="subtitle1" align="center" component="p">
          Your favorite campus cafe, now online!
        </Typography>
        <div className={classes.socialIcons} align="center">
          <IconButton
            component={Link}
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook />
          </IconButton>
          <IconButton
            component={Link}
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Twitter />
          </IconButton>
          <IconButton
            component={Link}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram />
          </IconButton>
        </div>
        <Typography variant="body2" align="center" style={{ marginTop: 16 }}>
          {'Copyright © '}
          <Link color="inherit" href="/">
            BAIUST E-CAFE
          </Link>{' '}
          {currentYear}
          {'.'}
        </Typography>
      </Container>
    </footer>
  );
};

export default Footer; 