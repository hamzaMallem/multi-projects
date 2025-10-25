'use client';

import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  Pinterest,
  Phone,
  Email,
  LocationOn,
  Send,
} from '@mui/icons-material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#1a1a2e', color: 'white', pt: 8, pb: 3 }}>
      <Container>
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              About MedShop
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.8 }}>
              Your trusted online medical and healthcare store. We provide quality medical supplies,
              equipment, and wellness products.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'primary.main' }} href="#">
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'primary.main' }} href="#">
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'primary.main' }} href="#">
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'primary.main' }} href="#">
                <Pinterest fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Home
                </Typography>
              </Link>
              <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  About Us
                </Typography>
              </Link>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Shop
                </Typography>
              </Link>
              <Link href="/blog" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Blog
                </Typography>
              </Link>
              <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Contact
                </Typography>
              </Link>
            </Box>
          </Grid>

          {/* Shop Categories */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Categories
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Medical Equipment
                </Typography>
              </Link>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Wellness Products
                </Typography>
              </Link>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  First Aid
                </Typography>
              </Link>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Personal Care
                </Typography>
              </Link>
              <Link href="/shop" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Vitamins & Supplements
                </Typography>
              </Link>
            </Box>
          </Grid>

          {/* Customer Service */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Customer Service
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/account" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  My Account
                </Typography>
              </Link>
              <Link href="/cart" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Shopping Cart
                </Typography>
              </Link>
              <Link href="/faq" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  FAQ
                </Typography>
              </Link>
              <Link href="/testimonials" style={{ color: 'white', textDecoration: 'none' }}>
                <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                  Testimonials
                </Typography>
              </Link>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Contact Info
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'start' }}>
                <LocationOn sx={{ fontSize: 20, mt: 0.5 }} />
                <Typography variant="body2">
                  2464 Royal Ln. Mesa,<br />New Jersey 45463
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Email sx={{ fontSize: 20 }} />
                <Typography variant="body2">
                  <Link href="mailto:needhelp@company.com" style={{ color: 'white', textDecoration: 'none' }}>
                    needhelp@company.com
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Phone sx={{ fontSize: 20 }} />
                <Typography variant="body2">
                  <Link href="tel:+18004567890" style={{ color: 'white', textDecoration: 'none' }}>
                    +1 800 456 7890
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Newsletter */}
        <Box sx={{ mt: 6, mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Subscribe to Newsletter
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Get the latest updates and offers
              </Typography>
            </Grid>
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  placeholder="Enter your email"
                  variant="outlined"
                  size="small"
                  sx={{
                    bgcolor: 'white',
                    borderRadius: 1,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: 'transparent',
                      },
                    },
                  }}
                />
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={<Send />}
                  sx={{ px: 3, whiteSpace: 'nowrap' }}
                >
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

        {/* Copyright */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            © {new Date().getFullYear()} MedShop. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
              <Typography variant="body2">Privacy Policy</Typography>
            </Link>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
              <Typography variant="body2">Terms & Conditions</Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
