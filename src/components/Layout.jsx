import React, { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import WishlistDrawer from './WishlistDrawer';
import ScrollTop from './ScrollTop';

export default function Layout({ children, showFooter = false, minimalNav = false }) {
  const { pathname, search } = useLocation();
  const navigationType = useNavigationType();

  // Start new pages at the top, but let the browser restore the position on Back/Forward
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search, navigationType]);

  return (
    <>
      <Navbar minimal={minimalNav} />
      {children}
      {showFooter && <Footer />}
      <CartDrawer />
      <WishlistDrawer />
      <ScrollTop />
    </>
  );
}
