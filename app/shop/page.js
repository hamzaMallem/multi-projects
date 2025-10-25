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
  CardActions,
  Button,
  Rating,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Pagination,
  Breadcrumbs,
} from '@mui/material';
import { ShoppingCart, Favorite, ViewList, ViewModule } from '@mui/icons-material';

export default function ShopPage() {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 500]);

  const products = [
    {
      id: 1,
      name: 'Digital Thermometer',
      price: 29.99,
      oldPrice: 39.99,
      rating: 4.5,
      reviews: 127,
      category: 'Medical Devices',
      badge: 'Sale',
    },
    {
      id: 2,
      name: 'Blood Pressure Monitor',
      price: 79.99,
      rating: 4.8,
      reviews: 203,
      category: 'Medical Devices',
      badge: 'New',
    },
    {
      id: 3,
      name: 'First Aid Kit',
      price: 49.99,
      rating: 4.6,
      reviews: 156,
      category: 'First Aid',
    },
    {
      id: 4,
      name: 'Pulse Oximeter',
      price: 34.99,
      oldPrice: 44.99,
      rating: 4.7,
      reviews: 189,
      category: 'Medical Devices',
      badge: 'Sale',
    },
    {
      id: 5,
      name: 'Vitamin D Supplements',
      price: 19.99,
      rating: 4.4,
      reviews: 312,
      category: 'Supplements',
    },
    {
      id: 6,
      name: 'N95 Face Masks (50 Pack)',
      price: 39.99,
      rating: 4.6,
      reviews: 445,
      category: 'Personal Protection',
    },
    {
      id: 7,
      name: 'Hand Sanitizer 16oz',
      price: 12.99,
      rating: 4.5,
      reviews: 523,
      category: 'Personal Care',
    },
    {
      id: 8,
      name: 'Glucose Monitor Kit',
      price: 89.99,
      rating: 4.9,
      reviews: 178,
      category: 'Medical Devices',
      badge: 'New',
    },
  ];

  const categories = [
    { name: 'Medical Devices', count: 45 },
    { name: 'First Aid', count: 23 },
    { name: 'Supplements', count: 67 },
    { name: 'Personal Protection', count: 34 },
    { name: 'Personal Care', count: 56 },
    { name: 'Wellness', count: 42 },
  ];

  return (
    <>
      {/* Breadcrumbs */}
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Breadcrumbs>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
            <Typography color="text.primary">Shop</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Medical Products
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Categories */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Categories
                  </Typography>
                  <FormGroup>
                    {categories.map((category) => (
                      <FormControlLabel
                        key={category.name}
                        control={<Checkbox />}
                        label={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <Typography variant="body2">{category.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              ({category.count})
                            </Typography>
                          </Box>
                        }
                      />
                    ))}
                  </FormGroup>
                </CardContent>
              </Card>

              {/* Price Range */}
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Price Range
                  </Typography>
                  <Slider
                    value={priceRange}
                    onChange={(e, newValue) => setPriceRange(newValue)}
                    valueLabelDisplay="auto"
                    min={0}
                    max={500}
                    sx={{ mt: 2 }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography variant="body2">${priceRange[0]}</Typography>
                    <Typography variant="body2">${priceRange[1]}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Grid>

          {/* Products */}
          <Grid item xs={12} md={9}>
            {/* Toolbar */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
                flexWrap: 'wrap',
                gap: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Showing {products.length} products
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Sort By</InputLabel>
                  <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} label="Sort By">
                    <MenuItem value="featured">Featured</MenuItem>
                    <MenuItem value="price-low">Price: Low to High</MenuItem>
                    <MenuItem value="price-high">Price: High to Low</MenuItem>
                    <MenuItem value="rating">Highest Rated</MenuItem>
                    <MenuItem value="newest">Newest</MenuItem>
                  </Select>
                </FormControl>

                <Box>
                  <Button
                    variant={viewMode === 'grid' ? 'contained' : 'outlined'}
                    onClick={() => setViewMode('grid')}
                    sx={{ minWidth: 'auto', p: 1 }}
                  >
                    <ViewModule />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'contained' : 'outlined'}
                    onClick={() => setViewMode('list')}
                    sx={{ minWidth: 'auto', p: 1, ml: 1 }}
                  >
                    <ViewList />
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Product Grid */}
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      transition: 'transform 0.3s, box-shadow 0.3s',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: 4,
                      },
                    }}
                  >
                    {product.badge && (
                      <Chip
                        label={product.badge}
                        color={product.badge === 'Sale' ? 'error' : 'success'}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 10,
                          right: 10,
                          zIndex: 1,
                        }}
                      />
                    )}

                    <Box
                      sx={{
                        position: 'relative',
                        paddingTop: '100%',
                        bgcolor: 'grey.100',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Product Image
                        </Typography>
                      </Box>
                    </Box>

                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                        {product.category}
                      </Typography>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {product.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Rating value={product.rating} precision={0.5} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          ({product.reviews})
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
                          ${product.price}
                        </Typography>
                        {product.oldPrice && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ textDecoration: 'line-through' }}
                          >
                            ${product.oldPrice}
                          </Typography>
                        )}
                      </Box>
                    </CardContent>

                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<ShoppingCart />}
                        sx={{ mr: 1 }}
                      >
                        Add to Cart
                      </Button>
                      <Button variant="outlined" sx={{ minWidth: 'auto', px: 1.5 }}>
                        <Favorite />
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
              <Pagination count={3} color="primary" size="large" />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
