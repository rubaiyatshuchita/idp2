import React from 'react';
import { Alert } from '@material-ui/lab';
import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  alert: {
    marginBottom: theme.spacing(2),
  },
}));

const Message = ({ severity = 'info', children }) => {
  const classes = useStyles();

  return (
    <Alert severity={severity} className={classes.alert}>
      {children}
    </Alert>
  );
};

export default Message; 