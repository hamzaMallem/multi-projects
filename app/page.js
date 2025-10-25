'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Rating,
  Chip,
  Avatar,
  Stack,
  alpha,
  useTheme,
  Snackbar,
  Alert,
  IconButton as MuiIconButton,
} from '@mui/material';
import {
  LocalShipping,
  Security,
  Loop,
  Support,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  TrendingUp,
  Star,
  ArrowForward,
  CheckCircle,
} from '@mui/icons-material';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const scaleHover = {
  scale: 1.05,
  transition: { duration: 0.3, ease: 'easeOut' },
};

export default function Home() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { t } = useLanguage();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleAddToCart = (product) => {
    addToCart(product);
    setSnackbar({
      open: true,
      message: `${product.name} ${t('addedToCart')}`,
      severity: 'success',
    });
  };

  const handleToggleWishlist = (product) => {
    toggleWishlist(product);
    const inWishlist = isInWishlist(product.id);
    setSnackbar({
      open: true,
      message: inWishlist
        ? `${product.name} ${t('removedFromWishlist')}`
        : `${product.name} ${t('addedToWishlist')}`,
      severity: 'info',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const features = [
    {
      icon: <LocalShipping sx={{ fontSize: 48 }} />,
      title: 'Free Shipping',
      description: 'On orders over $50',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      image: '/images/features-v1-img1.png',
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: 'Secure Payment',
      description: '100% protected',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      image: '/images/features-v1-img2.png',
    },
    {
      icon: <Loop sx={{ fontSize: 48 }} />,
      title: 'Easy Returns',
      description: '30-day guarantee',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      image: '/images/features-v1-img3.png',
    },
    {
      icon: <Support sx={{ fontSize: 48 }} />,
      title: '24/7 Support',
      description: 'Always here for you',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      image: '/images/features-v2-img1.png',
    },
  ];

  const products = [
    {
      id: 1,
      name: 'Hand Sanitizer',
      price: 29.99,
      oldPrice: 39.99,
      rating: 4.5,
      reviews: 127,
      badge: 'Sale',
      badgeColor: 'error',
      trending: true,
      image: '/images/best-selling-product-1.jpg',
    },
    {
      id: 2,
      name: 'Body Wash',
      price: 79.99,
      rating: 4.8,
      reviews: 203,
      badge: 'New',
      badgeColor: 'success',
      trending: true,
      image: '/images/best-selling-product-2.jpg',
    },
    {
      id: 3,
      name: 'Medical Equipment',
      price: 49.99,
      rating: 4.6,
      reviews: 156,
      trending: false,
      image: '/images/best-selling-product-3.jpg',
    },
    {
      id: 4,
      name: 'Hand Sanitizer Gel',
      price: 34.99,
      oldPrice: 44.99,
      rating: 4.7,
      reviews: 189,
      badge: 'Sale',
      badgeColor: 'error',
      trending: true,
      image: '/images/best-selling-product-4.jpg',
    },
  ];

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '1000+', label: 'Products' },
    { value: '4.9', label: 'Average Rating' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section with Gradient */}
      <Box
        sx={{
          position: 'relative',
          background: isDark
            ? 'linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 10, md: 16 },
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            opacity: 0.1,
          },
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Chip
                    label={t('newCollection')}
                    sx={{
                      mb: 3,
                      bgcolor: alpha('#fff', 0.2),
                      color: 'white',
                      backdropFilter: 'blur(10px)',
                      fontWeight: 600,
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h1"
                    sx={{
                      fontWeight: 800,
                      mb: 3,
                      color: 'white',
                    }}
                  >
                    {t('heroTitle')}
                  </Typography>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Typography variant="h5" sx={{ mb: 4, color: 'rgba(255,255,255,0.95)', fontWeight: 400 }}>
                    {t('heroSubtitle')}
                  </Typography>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                    <motion.div whileHover={scaleHover}>
                      <Button
                        component={Link}
                        href="/shop"
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForward />}
                        sx={{
                          bgcolor: 'white',
                          color: '#1E293B',
                          px: 4,
                          py: 1.8,
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          boxShadow: isDark
                            ? '0 8px 24px rgba(255,255,255,0.1)'
                            : '0 8px 24px rgba(0,0,0,0.15)',
                          '&:hover': {
                            bgcolor: 'rgba(255,255,255,0.95)',
                            color: '#1E293B',
                            boxShadow: isDark
                              ? '0 12px 32px rgba(255,255,255,0.15)'
                              : '0 12px 32px rgba(0,0,0,0.2)',
                          },
                        }}
                      >
                        {t('shopNow')}
                      </Button>
                    </motion.div>

                    <motion.div whileHover={scaleHover}>
                      <Button
                        component={Link}
                        href="/about"
                        variant="outlined"
                        size="large"
                        sx={{
                          borderColor: 'rgba(255,255,255,0.95)',
                          color: 'white',
                          borderWidth: 2,
                          px: 4,
                          py: 1.8,
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          '&:hover': {
                            borderColor: 'white',
                            bgcolor: 'rgba(255,255,255,0.15)',
                            borderWidth: 2,
                          },
                        }}
                      >
                        {t('learnMore')}
                      </Button>
                    </motion.div>
                  </Stack>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Stack direction="row" spacing={4}>
                    {stats.slice(0, 3).map((stat, index) => (
                      <Box key={index}>
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, color: 'white' }}>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                          {stat.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </motion.div>
              </Grid>

              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      height: 500,
                      display: { xs: 'none', md: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Image
                      src="/images/slide-v1-1.png"
                      alt="Medical Equipment"
                      width={500}
                      height={500}
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </Box>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* Features Section with Glassmorphism */}
      <Container maxWidth="lg" sx={{ mt: -6, mb: 12, position: 'relative', zIndex: 10 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }}>
                  <Card
                    sx={{
                      height: '100%',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 1)',
                        transform: 'translateY(-8px)',
                      },
                    }}
                  >
                    <CardContent sx={{ textAlign: 'center', p: 4 }}>
                      <Box
                        sx={{
                          width: 120,
                          height: 120,
                          mx: 'auto',
                          mb: 3,
                          position: 'relative',
                        }}
                      >
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          style={{ objectFit: 'contain' }}
                        />
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Featured Products */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Chip
                icon={<TrendingUp />}
                label={t('trendingNow')}
                color="primary"
                sx={{ mb: 2 }}
              />
              <Typography variant="h2" gutterBottom sx={{ fontWeight: 700 }}>
                {t('featuredProducts')}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                {t('featuredProductsDesc')}
              </Typography>
            </Box>
          </motion.div>

          <Grid container spacing={4}>
            {products.map((product, index) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      overflow: 'visible',
                    }}
                  >
                    {product.badge && (
                      <Chip
                        label={product.badge}
                        color={product.badgeColor}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          zIndex: 1,
                          fontWeight: 700,
                        }}
                      />
                    )}

                    {product.trending && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          zIndex: 1,
                          bgcolor: 'warning.main',
                          color: 'white',
                          borderRadius: 2,
                          px: 1.5,
                          py: 0.5,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        <TrendingUp fontSize="small" />
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          HOT
                        </Typography>
                      </Box>
                    )}

                    <Box
                      sx={{
                        position: 'relative',
                        paddingTop: '100%',
                        bgcolor: alpha('#6366F1', 0.05),
                        overflow: 'hidden',
                      }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    </Box>

                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {product.name}
                      </Typography>

                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                        <Rating value={product.rating} precision={0.5} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary">
                          ({product.reviews})
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={1} alignItems="baseline">
                        <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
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
                      </Stack>
                    </CardContent>

                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<ShoppingCart />}
                        sx={{ mr: 1 }}
                        onClick={() => handleAddToCart(product)}
                      >
                        {t('addToCart')}
                      </Button>
                      <MuiIconButton
                        variant="outlined"
                        color={isInWishlist(product.id) ? 'secondary' : 'default'}
                        sx={{
                          minWidth: 'auto',
                          px: 2,
                          border: '2px solid',
                          borderColor: isInWishlist(product.id) ? 'secondary.main' : 'divider',
                          '&:hover': {
                            borderColor: 'secondary.main',
                            bgcolor: alpha(theme.palette.secondary.main, 0.1),
                          },
                        }}
                        onClick={() => handleToggleWishlist(product)}
                      >
                        {isInWishlist(product.id) ? <Favorite /> : <FavoriteBorder />}
                      </MuiIconButton>
                    </CardActions>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <motion.div variants={itemVariants}>
            <Box sx={{ textAlign: 'center', mt: 8 }}>
              <Button
                component={Link}
                href="/shop"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{ px: 6 }}
              >
                {t('viewAllProducts')}
              </Button>
            </Box>
          </motion.div>
        </motion.div>
      </Container>

      {/* CTA Section with Gradient */}
      <Box
        sx={{
          background: isDark
            ? 'linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 12,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h2" gutterBottom sx={{ fontWeight: 700, mb: 3, color: 'white' }}>
                {t('ctaTitle')}
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, color: 'rgba(255,255,255,0.95)' }}>
                {t('ctaSubtitle')}
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ maxWidth: 500, mx: 'auto' }}>
                <Button
                  component={Link}
                  href="/shop"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    flex: 1,
                    bgcolor: 'white',
                    color: '#1E293B',
                    fontWeight: 700,
                    py: 2,
                    fontSize: '1.1rem',
                    boxShadow: isDark
                      ? '0 8px 24px rgba(255,255,255,0.1)'
                      : '0 8px 24px rgba(0,0,0,0.15)',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.95)',
                      color: '#1E293B',
                      boxShadow: isDark
                        ? '0 12px 32px rgba(255,255,255,0.15)'
                        : '0 12px 32px rgba(0,0,0,0.2)',
                    },
                  }}
                >
                  {t('shopNow')}
                </Button>
              </Stack>

              <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 6 }}>
                {[
                  { icon: <CheckCircle />, text: t('qualityAssured') },
                  { icon: <Security />, text: t('secureShopping') },
                  { icon: <LocalShipping />, text: t('fastDelivery') },
                ].map((item, index) => (
                  <Stack key={index} direction="row" spacing={1} alignItems="center" sx={{ color: 'white' }}>
                    {item.icon}
                    <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
                      {item.text}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
