'use client';

import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Breadcrumbs,
} from '@mui/material';
import Link from 'next/link';
import { Phone, Email, LocationOn, Send } from '@mui/icons-material';

export default function ContactPage() {
  return (
    <>
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Breadcrumbs>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
            <Typography color="text.primary">Contact</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Contact Us
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Box sx={{ color: 'primary.main', mb: 2 }}>
                <Phone sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Phone
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +1 800 456 7890
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Mon-Fri 9am-6pm EST
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Box sx={{ color: 'primary.main', mb: 2 }}>
                <Email sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Email
              </Typography>
              <Typography variant="body2" color="text.secondary">
                needhelp@company.com
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We'll respond within 24 hours
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Box sx={{ color: 'primary.main', mb: 2 }}>
                <LocationOn sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Address
              </Typography>
              <Typography variant="body2" color="text.secondary">
                2464 Royal Ln. Mesa,
              </Typography>
              <Typography variant="body2" color="text.secondary">
                New Jersey 45463
              </Typography>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ mt: 6 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              Send Us a Message
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Your Name" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Your Email" type="email" required />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Subject" required />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={6}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<Send />}
                  sx={{ px: 4 }}
                >
                  Send Message
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
