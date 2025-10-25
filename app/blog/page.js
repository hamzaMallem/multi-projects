'use client';

import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Avatar,
  Breadcrumbs,
} from '@mui/material';
import { CalendarToday, Person, ArrowForward } from '@mui/icons-material';

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: '10 Essential Health Tips for 2024',
      excerpt: 'Discover the most important health practices to maintain your wellbeing this year.',
      category: 'Health Tips',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      image: '/images/placeholder-blog.jpg',
    },
    {
      id: 2,
      title: 'Understanding Blood Pressure Monitoring',
      excerpt: 'Learn how to properly monitor your blood pressure at home and when to seek medical help.',
      category: 'Medical Devices',
      author: 'Dr. Michael Chen',
      date: '2024-01-12',
      image: '/images/placeholder-blog.jpg',
    },
    {
      id: 3,
      title: 'The Importance of First Aid Knowledge',
      excerpt: 'Why every household should have a first aid kit and basic medical training.',
      category: 'Safety',
      author: 'Dr. Emily Davis',
      date: '2024-01-10',
      image: '/images/placeholder-blog.jpg',
    },
    {
      id: 4,
      title: 'Vitamin Supplements: What You Need to Know',
      excerpt: 'A comprehensive guide to choosing the right vitamin supplements for your needs.',
      category: 'Nutrition',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-08',
      image: '/images/placeholder-blog.jpg',
    },
    {
      id: 5,
      title: 'Managing Diabetes with Technology',
      excerpt: 'How modern medical devices are making diabetes management easier and more effective.',
      category: 'Medical Devices',
      author: 'Dr. Michael Chen',
      date: '2024-01-05',
      image: '/images/placeholder-blog.jpg',
    },
    {
      id: 6,
      title: 'Building a Healthy Home Environment',
      excerpt: 'Tips for creating a clean and healthy living space for you and your family.',
      category: 'Wellness',
      author: 'Dr. Emily Davis',
      date: '2024-01-03',
      image: '/images/placeholder-blog.jpg',
    },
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
            <Typography color="text.primary">Blog</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Health & Wellness Blog
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Expert insights and tips for better health
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {posts.map((post) => (
            <Grid item xs={12} md={6} key={post.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4,
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    paddingTop: '60%',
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
                      Blog Image
                    </Typography>
                  </Box>
                  <Chip
                    label={post.category}
                    color="primary"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                    }}
                  />
                </Box>

                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Person fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {post.author}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarToday fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {new Date(post.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {post.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" paragraph>
                    {post.excerpt}
                  </Typography>

                  <Button
                    component={Link}
                    href={`/blog/${post.id}`}
                    endIcon={<ArrowForward />}
                    sx={{ mt: 'auto' }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
