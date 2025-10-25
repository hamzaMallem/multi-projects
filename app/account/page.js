'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Breadcrumbs,
} from '@mui/material';
import Link from 'next/link';
import { Person, ShoppingBag, LocationOn, Security } from '@mui/icons-material';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState(0);

  const orders = [
    {
      id: '#12345',
      date: '2024-01-15',
      total: 189.97,
      status: 'Delivered',
      items: 3,
    },
    {
      id: '#12344',
      date: '2024-01-10',
      total: 79.99,
      status: 'Processing',
      items: 1,
    },
    {
      id: '#12343',
      date: '2024-01-05',
      total: 149.98,
      status: 'Delivered',
      items: 2,
    },
  ];

  return (
    <>
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Breadcrumbs>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
            <Typography color="text.primary">My Account</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            My Account
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Box
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 40,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    JD
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    John Doe
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    john.doe@email.com
                  </Typography>
                </Box>

                <Tabs
                  orientation="vertical"
                  value={activeTab}
                  onChange={(e, newValue) => setActiveTab(newValue)}
                  sx={{ borderRight: 1, borderColor: 'divider' }}
                >
                  <Tab icon={<Person />} iconPosition="start" label="Profile" />
                  <Tab icon={<ShoppingBag />} iconPosition="start" label="Orders" />
                  <Tab icon={<LocationOn />} iconPosition="start" label="Addresses" />
                  <Tab icon={<Security />} iconPosition="start" label="Security" />
                </Tabs>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={9}>
            {/* Profile Tab */}
            {activeTab === 0 && (
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Profile Information
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="First Name" defaultValue="John" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Last Name" defaultValue="Doe" />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Email" defaultValue="john.doe@email.com" type="email" />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Phone" defaultValue="+1 555 123 4567" />
                    </Grid>
                    <Grid item xs={12}>
                      <Button variant="contained" size="large" sx={{ px: 4 }}>
                        Save Changes
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}

            {/* Orders Tab */}
            {activeTab === 1 && (
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Order History
                  </Typography>

                  <TableContainer component={Paper} variant="outlined">
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Order ID</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Items</TableCell>
                          <TableCell>Total</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {orders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {order.id}
                              </Typography>
                            </TableCell>
                            <TableCell>{order.date}</TableCell>
                            <TableCell>{order.items}</TableCell>
                            <TableCell>${order.total.toFixed(2)}</TableCell>
                            <TableCell>
                              <Chip
                                label={order.status}
                                color={order.status === 'Delivered' ? 'success' : 'primary'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <Button size="small" variant="outlined">
                                View Details
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            )}

            {/* Addresses Tab */}
            {activeTab === 2 && (
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Saved Addresses
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Chip label="Default" color="primary" size="small" sx={{ mb: 2 }} />
                          <Typography variant="h6" gutterBottom>Home</Typography>
                          <Typography variant="body2" color="text.secondary">
                            John Doe<br />
                            123 Main Street<br />
                            New York, NY 10001<br />
                            Phone: (555) 123-4567
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Card
                        variant="outlined"
                        sx={{
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" color="primary">
                            + Add New Address
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}

            {/* Security Tab */}
            {activeTab === 3 && (
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Security Settings
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Current Password" type="password" />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="New Password" type="password" />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Confirm New Password" type="password" />
                    </Grid>
                    <Grid item xs={12}>
                      <Button variant="contained" size="large" sx={{ px: 4 }}>
                        Update Password
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
