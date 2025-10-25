'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Breadcrumbs,
} from '@mui/material';
import Link from 'next/link';
import { ExpandMore } from '@mui/icons-material';

export default function FAQPage() {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Browse our products, add items to your cart, and proceed to checkout. Fill in your shipping information and payment details to complete your order.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, bank transfers, and cash on delivery.',
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-5 business days. Express shipping is available and takes 1-2 business days. Free shipping is available on orders over $50.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy on most products. Items must be unused and in original packaging. Medical devices and certain personal care items may not be returnable for hygiene reasons.',
    },
    {
      question: 'Are your products authentic?',
      answer: 'Yes, all our products are 100% authentic and sourced directly from manufacturers or authorized distributors. We ensure quality and authenticity.',
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we only ship within the United States. We are working on expanding our shipping to international locations.',
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order ships, you will receive a tracking number via email. You can also track your order from your account dashboard.',
    },
    {
      question: 'What if I receive a damaged product?',
      answer: 'If you receive a damaged product, please contact us within 48 hours with photos. We will arrange for a replacement or refund immediately.',
    },
    {
      question: 'Do you have a loyalty program?',
      answer: 'Yes! Join our rewards program to earn points on every purchase. Points can be redeemed for discounts on future orders.',
    },
    {
      question: 'How do I cancel my order?',
      answer: 'Orders can be cancelled within 2 hours of placement. After that, please contact our customer service team for assistance.',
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
            <Typography color="text.primary">FAQ</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 2 }}>
            Frequently Asked Questions
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8, maxWidth: 'md' }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Have a question? We're here to help!
        </Typography>

        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            expanded={expanded === `panel${index}`}
            onChange={handleChange(`panel${index}`)}
            sx={{ mb: 2 }}
          >
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 500 }}>
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body1" color="text.secondary">
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        <Box sx={{ mt: 6, textAlign: 'center', bgcolor: 'primary.light', p: 4, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Still have questions?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Our customer support team is here to help
          </Typography>
          <Button component={Link} href="/contact" variant="contained" size="large">
            Contact Us
          </Button>
        </Box>
      </Container>
    </>
  );
}
