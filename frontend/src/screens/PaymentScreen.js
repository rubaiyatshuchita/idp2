import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Paper,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  makeStyles,
  TextField,
  Collapse,
} from '@material-ui/core';
import { savePaymentMethod } from '../slices/cartSlice';

const useStyles = makeStyles((theme) => ({
  paper: {
    marginTop: theme.spacing(4),
    padding: theme.spacing(4),
    maxWidth: 600,
    margin: '0 auto',
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(2),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  radioGroup: {
    marginTop: theme.spacing(2),
  },
  paymentDetails: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(2),
    backgroundColor: theme.palette.grey[50],
  },
}));

const PaymentScreen = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');

  useEffect(() => {
    if (!shippingAddress) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    
    // Save additional payment details if using mobile payment
    if (paymentMethod === 'bKash' || paymentMethod === 'Nagad') {
      localStorage.setItem(
        'mobilePaymentDetails',
        JSON.stringify({ phoneNumber, transactionId })
      );
    }
    
    navigate('/placeorder');
  };

  return (
    <Container>
      <Paper className={classes.paper} elevation={3}>
        <Typography component="h1" variant="h5" align="center" gutterBottom>
          Payment Method
        </Typography>

        <form className={classes.form} onSubmit={handleSubmit}>
          <RadioGroup
            className={classes.radioGroup}
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel
              value="Stripe"
              control={<Radio color="primary" />}
              label="Credit/Debit Card (Stripe)"
            />
            <FormControlLabel
              value="bKash"
              control={<Radio color="primary" />}
              label="bKash"
            />
            <FormControlLabel
              value="Nagad"
              control={<Radio color="primary" />}
              label="Nagad"
            />
          </RadioGroup>

          <Collapse in={paymentMethod === 'bKash' || paymentMethod === 'Nagad'}>
            <div className={classes.paymentDetails}>
              <Typography variant="subtitle2" gutterBottom>
                {paymentMethod === 'bKash' ? 'bKash' : 'Nagad'} Payment Details
              </Typography>
              <TextField
                variant="outlined"
                margin="normal"
                required={paymentMethod !== 'Stripe'}
                fullWidth
                label="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                helperText={`Enter your ${
                  paymentMethod === 'bKash' ? 'bKash' : 'Nagad'
                } account number`}
              />
              <TextField
                variant="outlined"
                margin="normal"
                required={paymentMethod !== 'Stripe'}
                fullWidth
                label="Transaction ID"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                helperText={`Enter your ${
                  paymentMethod === 'bKash' ? 'bKash' : 'Nagad'
                } transaction ID`}
              />
            </div>
          </Collapse>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            className={classes.submit}
          >
            Continue
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default PaymentScreen; 