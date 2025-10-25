# MedShop - Medical & Healthcare eCommerce

A modern, responsive medical and healthcare e-commerce website built with Next.js, React, and Material-UI.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Material-UI Components**: Beautiful, accessible UI components
- **Multiple Pages**:
  - Home page with hero section and featured products
  - Shop with product listing, filtering, and sorting
  - Product details
  - Shopping cart
  - Checkout with multi-step form
  - Blog listing and details
  - About us
  - Contact
  - FAQ
  - Testimonials
  - User account dashboard
- **Modern Tech Stack**: Next.js 15, React 19, Material-UI 6

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Component Library**: Material-UI 6
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons

## 📁 Project Structure

```
medshop-nextjs/
├── app/
│   ├── layout.js          # Root layout with header and footer
│   ├── page.js            # Home page
│   ├── about/             # About page
│   ├── shop/              # Shop pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── faq/               # FAQ page
│   ├── testimonials/      # Testimonials page
│   └── account/           # User account dashboard
├── components/
│   ├── Header.js          # Header with navigation
│   └── Footer.js          # Footer component
├── styles/
│   └── theme.js           # Material-UI theme configuration
└── public/
    └── images/            # Static images
```

## 🎨 Customization

### Theme

Edit the theme in `styles/theme.js` to customize colors, typography, and component styles.

### Pages

All pages are located in the `app` directory. Each page is a React component that can be customized.

### Components

Reusable components are in the `components` directory. The Header and Footer are automatically included in all pages via the root layout.

## 🚢 Deployment

Build the production version:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Features

### Home Page
- Hero section with call-to-action
- Featured products grid
- Service highlights
- Newsletter subscription

### Shop Page
- Product grid/list view toggle
- Category filtering
- Price range filter
- Product sorting
- Pagination

### Cart & Checkout
- Add/remove items
- Quantity adjustment
- Coupon code support
- Multi-step checkout process
- Multiple payment options

### User Account
- Profile management
- Order history
- Saved addresses
- Security settings

## 📄 License

This project was converted from an HTML template to a modern Next.js application.

## 🤝 Contributing

Feel free to customize and extend this application for your needs!
