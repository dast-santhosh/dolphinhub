import { createBrowserRouter, RouterProvider, Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import BookingListPage from './pages/BookingListPage';
import BikeDetailPage from './pages/BikeDetailPage';
import BookingConfirmedPage from './pages/BookingConfirmedPage';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import BlogsListPage from './pages/BlogsListPage';
import BlogPostPage from './pages/BlogPostPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F0F4F8]">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <LandingPage />
      },
      {
        path: "/book",
        element: <BookingListPage />
      },
      {
        path: "/book/:bikeId",
        element: <BikeDetailPage />
      },
      {
        path: "/booking-confirmed",
        element: <BookingConfirmedPage />
      },
      {
        path: "/about",
        element: <AboutPage />
      },
      {
        path: "/services",
        element: <ServicesPage />
      },
      {
        path: "/contact",
        element: <ContactPage />
      },
      {
        path: "/blogs",
        element: <BlogsListPage />
      },
      {
        path: "/blogs/:slug",
        element: <BlogPostPage />
      },
      {
        path: "/manage",
        element: <AdminPage />
      }
    ]
  }
]);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            key="splash"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#F0F4F8] overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* Logo and Text Container */}
            <motion.div 
              className="z-10 flex flex-col items-center relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative flex justify-center items-center mb-6 w-32 h-32">
                {/* The Blue Blob (Only behind logo) */}
                <motion.div 
                  className="absolute bg-[#185FA5] rounded-[40px] z-0"
                  style={{ width: '100%', height: '100%' }}
                  initial={{ scale: 0, borderRadius: "100%" }}
                  animate={{ 
                    scale: [0, 1.2, 1],
                    borderRadius: ["100%", "30%", "40px"] 
                  }}
                  transition={{ 
                    duration: 1.5,
                    times: [0, 0.6, 1],
                    ease: "easeOut"
                  }}
                />
                {/* Logo Image */}
                <img 
                  src="/logo.png" 
                  alt="Dolphin Hub Logo" 
                  className="w-20 h-20 object-contain z-10 filter brightness-0 invert" 
                />
              </div>

              {/* Text - Same color as blob */}
              <span className="text-[#185FA5] text-4xl font-extrabold tracking-widest drop-shadow-sm">DOLPHIN HUB</span>
              <span className="text-[#185FA5]/70 font-bold tracking-[0.3em] mt-2 uppercase text-xs">Rentals</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
