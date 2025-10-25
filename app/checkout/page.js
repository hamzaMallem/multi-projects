'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Divider,
  Breadcrumbs,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { CreditCard, AccountBalance, Payment } from '@mui/icons-material';

export default function CheckoutPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const steps = ['Shipping Information', 'Payment Method', 'Review Order'];

  const cartItems = [
    { id: 1, name: 'Digital Thermometer', price: 29.99, quantity: 2 },
    { id: 2, name: 'Blood Pressure Monitor', price: 79.99, quantity: 1 },
    { id: 3, name: 'First Aid Kit', price: 49.99, quantity: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 10.0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  return (
    <>
      {/* Breadcrumbs */}
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Breadcrumbs>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
            <Link href="/cart" style={{ textDecoration: 'none', color: 'inherit' }}>
              Cart
            </Link>
            <Typography color="text.primary">Checkout</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Checkout
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 6 }}>
        {/* Stepper */}
        <Box sx={{ mb: 6 }}>
          <Stepper activeStep={activeStep}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Grid container spacing={4}>
          {/* Checkout Form */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                {/* Step 1: Shipping Information */}
                {activeStep === 0 && (
                  <>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                      Shipping Information
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="First Name" required />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Last Name" required />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField fullWidth label="Email Address" type="email" required />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField fullWidth label="Phone Number" required />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField fullWidth label="Address Line 1" required />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField fullWidth label="Address Line 2" />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="City" required />
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <TextField fullWidth label="State" required />
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <TextField fullWidth label="ZIP Code" required />
                      </Grid>
                    </Grid>
                  </>
                )}

                {/* Step 2: Payment Method */}
                {activeStep === 1 && (
                  <>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                      Payment Method
                    </Typography>

                    <FormControl component="fieldset" fullWidth>
                      <RadioGroup
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <Card
                          sx={{
                            mb: 2,
                            border: 2,
                            borderColor: paymentMethod === 'card' ? 'primary.main' : 'divider',
                          }}
                        >
                          <CardContent>
                            <FormControlLabel
                              value="card"
                              control={<Radio />}
                              label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <CreditCard />
                                  <Typography>Credit / Debit Card</Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>

                        <Card
                          sx={{
                            mb: 2,
                            border: 2,
                            borderColor: paymentMethod === 'bank' ? 'primary.main' : 'divider',
                          }}
                        >
                          <CardContent>
                            <FormControlLabel
                              value="bank"
                              control={<Radio />}
                              label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <AccountBalance />
                                  <Typography>Bank Transfer</Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>

                        <Card
                          sx={{
                            border: 2,
                            borderColor: paymentMethod === 'cod' ? 'primary.main' : 'divider',
                          }}
                        >
                          <CardContent>
                            <FormControlLabel
                              value="cod"
                              control={<Radio />}
                              label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Payment />
                                  <Typography>Cash on Delivery</Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>
                      </RadioGroup>
                    </FormControl>

                    {paymentMethod === 'card' && (
                      <Box sx={{ mt: 3 }}>
                        <Grid container spacing={2}>
                          <Grid item xs={12}>
                            <TextField fullWidth label="Card Number" required />
                          </Grid>
                          <Grid item xs={12}>
                            <TextField fullWidth label="Cardholder Name" required />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Expiry Date (MM/YY)" required />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="CVV" required />
                          </Grid>
                        </Grid>
                      </Box>
                    )}
                  </>
                )}

                {/* Step 3: Review Order */}
                {activeStep === 2 && (
                  <>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                      Review Your Order
                    </Typography>

                    <Box sx={{ mb: 4 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        Shipping Address
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        John Doe<br />
                        123 Main Street<br />
                        New York, NY 10001<br />
                        Phone: (555) 123-4567
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 4 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        Payment Method
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {paymentMethod === 'card' && 'Credit / Debit Card'}
                        {paymentMethod === 'bank' && 'Bank Transfer'}
                        {paymentMethod === 'cod' && 'Cash on Delivery'}
                      </Typography>
                    </Box>

                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Order Items
                    </Typography>
                    {cartItems.map((item) => (
                      <Box
                        key={item.id}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          py: 2,
                          borderBottom: 1,
                          borderColor: 'divider',
                        }}
                      >
                        <Typography variant="body1">
                          {item.name} x {item.quantity}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </Typography>
                      </Box>
                    ))}
                  </>
                )}

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                  <Button
                    variant="outlined"
                    onClick={handleBack}
                    disabled={activeStep === 0}
                    sx={{ flex: 1 }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ flex: 1 }}
                  >
                    {activeStep === steps.length - 1 ? 'Place Order' : 'Continue'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <Card sx={{ position: 'sticky', top: 100 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Order Summary
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">Subtotal:</Typography>
                  <Typography variant="body1">${subtotal.toFixed(2)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">Shipping:</Typography>
                  <Typography variant="body1">${shipping.toFixed(2)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">Tax:</Typography>
                  <Typography variant="body1">${tax.toFixed(2)}</Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Total:
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                    ${total.toFixed(2)}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    bgcolor: 'primary.light',
                    color: 'primary.contrastText',
                    p: 2,
                    borderRadius: 1,
                  }}
                >
                  <Typography variant="body2">
                    🎉 Free shipping on orders over $100!
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
