const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  } else {
    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    res.json(order);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    let paymentResult;

    switch (order.paymentMethod) {
      case 'Stripe':
        // Create Stripe payment intent
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(order.totalPrice * 100),
          currency: 'bdt',
          payment_method: req.body.paymentMethodId,
          confirmation_method: 'manual',
          confirm: true,
        });

        if (paymentIntent.status === 'succeeded') {
          paymentResult = {
            id: paymentIntent.id,
            status: paymentIntent.status,
            update_time: new Date().toISOString(),
            email_address: req.user.email,
            payment_method: 'Stripe',
          };
        } else {
          res.status(400);
          throw new Error('Payment failed');
        }
        break;

      case 'bKash':
        // Verify bKash payment
        const { transactionId, phoneNumber } = req.body;
        
        // TODO: Implement actual bKash payment verification
        // This is a placeholder for demonstration
        if (transactionId && phoneNumber) {
          paymentResult = {
            id: transactionId,
            status: 'COMPLETED',
            update_time: new Date().toISOString(),
            phone_number: phoneNumber,
            transaction_id: transactionId,
            payment_method: 'bKash',
          };
        } else {
          res.status(400);
          throw new Error('Invalid bKash payment information');
        }
        break;

      case 'Nagad':
        // Verify Nagad payment
        const { nagadTransactionId, nagadPhoneNumber } = req.body;
        
        // TODO: Implement actual Nagad payment verification
        // This is a placeholder for demonstration
        if (nagadTransactionId && nagadPhoneNumber) {
          paymentResult = {
            id: nagadTransactionId,
            status: 'COMPLETED',
            update_time: new Date().toISOString(),
            phone_number: nagadPhoneNumber,
            transaction_id: nagadTransactionId,
            payment_method: 'Nagad',
          };
        } else {
          res.status(400);
          throw new Error('Invalid Nagad payment information');
        }
        break;

      default:
        res.status(400);
        throw new Error('Invalid payment method');
    }

    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = paymentResult;

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name');
  res.json(orders);
});

module.exports = {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
}; 