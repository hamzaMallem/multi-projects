'use client';

import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Breadcrumbs,
} from '@mui/material';
import Link from 'next/link';
import { LocalShipping, Security, Support, Verified } from '@mui/icons-material';

export default function AboutPage() {
  const team = [
    { name: 'Dr. Sarah Johnson', role: 'Chief Medical Officer', avatar: '' },
    { name: 'Dr. Michael Chen', role: 'Head of Operations', avatar: '' },
    { name: 'Emily Davis', role: 'Customer Care Director', avatar: '' },
    { name: 'John Smith', role: 'Quality Assurance Lead', avatar: '' },
  ];

  return (
    <>
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Breadcrumbs>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
            <Typography color="text.primary">About Us</Typography>
          </Breadcrumbs>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
            About MedShop
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            Your trusted partner in health and wellness since 2010
          </Typography>
        </Box>

        <Grid container spacing={6} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Our Mission
            </Typography>
            <Typography variant="body1" paragraph color="text.secondary">
              At MedShop, we are committed to making quality medical supplies and healthcare products
              accessible to everyone. We believe that everyone deserves access to reliable medical equipment
              and wellness products that support their health journey.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Our team of healthcare professionals carefully curates every product to ensure it meets our
              high standards of quality, safety, and effectiveness.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                height: 400,
                bgcolor: 'grey.100',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h5" color="text.secondary">
                About Us Image
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 8 }}>
          {[
            { icon: <Verified />, title: 'Quality Assured', desc: 'All products are certified and tested' },
            { icon: <LocalShipping />, title: 'Fast Delivery', desc: 'Quick and reliable shipping' },
            { icon: <Security />, title: 'Secure Shopping', desc: '100% secure payment' },
            { icon: <Support />, title: '24/7 Support', desc: 'Always here to help you' },
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ textAlign: 'center', p: 3, height: '100%' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {item.icon}
                </Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Our Team
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Meet the experts behind MedShop
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {team.map((member, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <Avatar
                  sx={{ width: 120, height: 120, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}
                >
                  {member.name.charAt(0)}
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {member.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {member.role}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
