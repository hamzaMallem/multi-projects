'use client';

import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Rating,
  Breadcrumbs,
} from '@mui/material';
import Link from 'next/link';
import { FormatQuote } from '@mui/icons-material';

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: 'Jennifer Martinez',
      role: 'Customer',
      rating: 5,
      text: 'MedShop has been a lifesaver! Their products are high quality and always arrive on time. The customer service is exceptional.',
      avatar: '',
    },
    {
      name: 'Robert Johnson',
      role: 'Healthcare Professional',
      rating: 5,
      text: 'I recommend MedShop to all my patients. They offer reliable medical equipment at competitive prices.',
      avatar: '',
    },
    {
      name: 'Lisa Anderson',
      role: 'Customer',
      rating: 5,
      text: 'Great selection of wellness products! I've been ordering from MedShop for years and never been disappointed.',
      avatar: '',
    },
    {
      name: 'David Chen',
      role: 'Customer',
      rating: 4,
      text: 'Fast shipping and excellent packaging. The blood pressure monitor I bought works perfectly.',
      avatar: '',
    },
    {
      name: 'Maria Garcia',
      role: 'Customer',
      rating: 5,
      text: 'Best online medical supply store! Their website is easy to navigate and checkout is smooth.',
      avatar: '',
    },
    {
      name: 'James Wilson',
      role: 'Customer',
      rating: 5,
      text: 'Outstanding service! They helped me find exactly what I needed for my elderly parents.',
      avatar: '',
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
            <Typography color="text.primary">Testimonials</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Customer Testimonials
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            See what our customers are saying about us
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  p: 3,
                }}
              >
                <FormatQuote
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    fontSize: 48,
                    color: 'primary.light',
                    opacity: 0.3,
                  }}
                />

                <Rating value={testimonial.rating} readOnly sx={{ mb: 2 }} />

                <Typography variant="body1" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                  "{testimonial.text}"
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                    {testimonial.name.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {testimonial.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {testimonial.role}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 8, textAlign: 'center', bgcolor: 'primary.main', color: 'white', p: 6, borderRadius: 2 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Join Thousands of Satisfied Customers
          </Typography>
          <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
            Experience quality healthcare products with exceptional service
          </Typography>
          <Button
            component={Link}
            href="/shop"
            variant="contained"
            size="large"
            sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
          >
            Shop Now
          </Button>
        </Box>
      </Container>
    </>
  );
}
