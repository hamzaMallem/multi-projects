'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Badge,
  Typography,
  useScrollTrigger,
  Collapse,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  InputAdornment,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingCart,
  Search,
  Person,
  Facebook,
  Twitter,
  LinkedIn,
  Pinterest,
  Email,
  LocationOn,
  ExpandMore,
  DarkMode,
  LightMode,
  Close,
  Language,
} from '@mui/icons-material';
import { useColorMode } from './ThemeRegistry';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';

function ElevationScroll({ children }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return children;
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopMenuAnchor, setShopMenuAnchor] = useState(null);
  const [pagesMenuAnchor, setPagesMenuAnchor] = useState(null);
  const [blogMenuAnchor, setBlogMenuAnchor] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleColorMode, mode } = useColorMode();
  const { getCartCount } = useCart();
  const { t, toggleLanguage, language } = useLanguage();

  const handleShopMenuClick = (event) => {
    setShopMenuAnchor(event.currentTarget);
  };

  const handlePagesMenuClick = (event) => {
    setPagesMenuAnchor(event.currentTarget);
  };

  const handleBlogMenuClick = (event) => {
    setBlogMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setShopMenuAnchor(null);
    setPagesMenuAnchor(null);
    setBlogMenuAnchor(null);
  };

  const handleSearchOpen = () => {
    setSearchOpen(true);
  };

  const handleSearchClose = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to shop page with search query
    window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
    handleSearchClose();
  };

  return (
    <>
      {/* Top Bar */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 1, display: { xs: 'none', md: 'block' } }}>
        <Container>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" />
                <Typography variant="body2">
                  <Link href="mailto:needhelp@company.com" style={{ color: 'white', textDecoration: 'none' }}>
                    needhelp@company.com
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn fontSize="small" />
                <Typography variant="body2">2464 Royal Ln. Mesa, New Jersey 45463</Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" sx={{ color: 'white' }} href="#">
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }} href="#">
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }} href="#">
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }} href="#">
                <Pinterest fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Main Header */}
      <ElevationScroll>
        <AppBar
          position="sticky"
          sx={{
            bgcolor: 'background.paper',
            color: 'text.primary',
            boxShadow: mode === 'light'
              ? '0 2px 8px rgba(0,0,0,0.08)'
              : '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          <Container>
            <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
              {/* Logo */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Link href="/" passHref>
                  <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <Image
                      src="/images/logo-1.png"
                      alt="MedShop"
                      width={160}
                      height={40}
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </Box>
                </Link>
              </Box>

              {/* Desktop Menu */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
                <Button
                  component={Link}
                  href="/"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('home')}
                </Button>
                <Button
                  component={Link}
                  href="/about"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('aboutUs')}
                </Button>

                {/* Shop Menu */}
                <Button
                  onClick={handleShopMenuClick}
                  endIcon={<ExpandMore />}
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('shop')}
                </Button>
                <Menu
                  anchorEl={shopMenuAnchor}
                  open={Boolean(shopMenuAnchor)}
                  onClose={handleMenuClose}
                >
                  <MenuItem component={Link} href="/shop" onClick={handleMenuClose}>
                    {t('products')}
                  </MenuItem>
                  <MenuItem component={Link} href="/shop/grid" onClick={handleMenuClose}>
                    {t('productGridView')}
                  </MenuItem>
                  <MenuItem component={Link} href="/shop/list" onClick={handleMenuClose}>
                    {t('productListView')}
                  </MenuItem>
                  <MenuItem component={Link} href="/cart" onClick={handleMenuClose}>
                    {t('shoppingCart')}
                  </MenuItem>
                  <MenuItem component={Link} href="/checkout" onClick={handleMenuClose}>
                    {t('checkout')}
                  </MenuItem>
                  <MenuItem component={Link} href="/account" onClick={handleMenuClose}>
                    {t('myAccount')}
                  </MenuItem>
                </Menu>

                {/* Pages Menu */}
                <Button
                  onClick={handlePagesMenuClick}
                  endIcon={<ExpandMore />}
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('pages')}
                </Button>
                <Menu
                  anchorEl={pagesMenuAnchor}
                  open={Boolean(pagesMenuAnchor)}
                  onClose={handleMenuClose}
                >
                  <MenuItem component={Link} href="/testimonials" onClick={handleMenuClose}>
                    {t('testimonials')}
                  </MenuItem>
                  <MenuItem component={Link} href="/faq" onClick={handleMenuClose}>
                    {t('faq')}
                  </MenuItem>
                </Menu>

                {/* Blog Menu */}
                <Button
                  onClick={handleBlogMenuClick}
                  endIcon={<ExpandMore />}
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('blog')}
                </Button>
                <Menu
                  anchorEl={blogMenuAnchor}
                  open={Boolean(blogMenuAnchor)}
                  onClose={handleMenuClose}
                >
                  <MenuItem component={Link} href="/blog" onClick={handleMenuClose}>
                    {t('blog')}
                  </MenuItem>
                  <MenuItem component={Link} href="/blog/1" onClick={handleMenuClose}>
                    {t('blogDetails')}
                  </MenuItem>
                </Menu>

                <Button
                  component={Link}
                  href="/contact"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('contact')}
                </Button>
              </Box>

              {/* Icons */}
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <IconButton color="primary" onClick={handleSearchOpen}>
                  <Search />
                </IconButton>

                {/* Language Toggle - Desktop Only */}
                <Tooltip title={language === 'en' ? 'العربية' : 'English'}>
                  <IconButton onClick={toggleLanguage} color="primary" sx={{ display: { xs: 'none', md: 'inline-flex' } }}>
                    <Language />
                  </IconButton>
                </Tooltip>

                {/* Theme Toggle - Desktop Only */}
                <Tooltip title={mode === 'light' ? t('darkMode') : t('lightMode')}>
                  <IconButton onClick={toggleColorMode} color="primary" sx={{ display: { xs: 'none', md: 'inline-flex' } }}>
                    {mode === 'light' ? <DarkMode /> : <LightMode />}
                  </IconButton>
                </Tooltip>

                <IconButton component={Link} href="/account" color="primary">
                  <Person />
                </IconButton>
                <IconButton component={Link} href="/cart" color="primary">
                  <Badge badgeContent={getCartCount()} color="secondary">
                    <ShoppingCart />
                  </Badge>
                </IconButton>

                {/* Mobile Menu Icon */}
                <IconButton
                  sx={{ display: { md: 'none' } }}
                  onClick={() => setMobileMenuOpen(true)}
                  color="primary"
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: 'background.paper',
          },
        }}
      >
        <Box sx={{ width: 280, pt: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <List sx={{ flexGrow: 1 }}>
            <ListItem
              component={Link}
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Home"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="About Us"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Shop"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Cart"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/checkout"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Checkout"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Blog"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="Contact"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              href="/faq"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemText
                primary="FAQ"
                primaryTypographyProps={{
                  color: 'text.primary',
                  fontWeight: 600,
                }}
              />
            </ListItem>
          </List>

          {/* Mobile Controls at Bottom */}
          <Box
            sx={{
              borderTop: '1px solid',
              borderColor: 'divider',
              p: 2,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            {/* Language Toggle */}
            <Box sx={{ textAlign: 'center' }}>
              <IconButton onClick={toggleLanguage} color="primary" size="large">
                <Language />
              </IconButton>
              <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
                {language === 'en' ? 'العربية' : 'English'}
              </Typography>
            </Box>

            {/* Theme Toggle */}
            <Box sx={{ textAlign: 'center' }}>
              <IconButton onClick={toggleColorMode} color="primary" size="large">
                {mode === 'light' ? <DarkMode /> : <LightMode />}
              </IconButton>
              <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
                {mode === 'light' ? t('darkMode') : t('lightMode')}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Drawer>

      {/* Search Dialog */}
      <Dialog
        open={searchOpen}
        onClose={handleSearchClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: 'background.paper',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">{t('searchProducts')}</Typography>
          <IconButton onClick={handleSearchClose} size="small">
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSearch} sx={{ pt: 2 }}>
            <TextField
              fullWidth
              autoFocus
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              disabled={!searchQuery.trim()}
            >
              {t('search')}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
