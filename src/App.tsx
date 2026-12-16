import React from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { ToastBanner } from './components/ToastBanner';
import { CafeProvider, useCafe } from './context/CafeContext';
import { AdminDashboardScreen } from './screens/AdminDashboardScreen';
import { AdminMenuScreen } from './screens/AdminMenuScreen';
import { AdminOrdersScreen } from './screens/AdminOrdersScreen';
import { AuthScreen } from './screens/AuthScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { HelpSupportScreen } from './screens/HelpSupportScreen';
import { HomeMenuScreen } from './screens/HomeMenuScreen';
import { OrderConfirmationScreen } from './screens/OrderConfirmationScreen';
import { OrderHistoryScreen } from './screens/OrderHistoryScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { RateReviewScreen } from './screens/RateReviewScreen';

function AppShell() {
  const { route } = useCafe();

  const renderScreen = () => {
    switch (route) {
      case 'home-menu':
        return <HomeMenuScreen />;
      case 'cart':
        return <CartScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      case 'order-confirmation':
        return <OrderConfirmationScreen />;
      case 'orders-tracking':
        return <OrderTrackingScreen />;
      case 'order-history':
        return <OrderHistoryScreen />;
      case 'rate-review':
        return <RateReviewScreen />;
      case 'help-support':
        return <HelpSupportScreen />;
      case 'auth':
        return <AuthScreen />;
      case 'admin-dashboard':
        return <AdminDashboardScreen />;
      case 'admin-menu':
        return <AdminMenuScreen />;
      case 'admin-orders':
        return <AdminOrdersScreen />;
      default:
        return <HomeMenuScreen />;
    }
  };

  return (
    <div className="bg-background text-on-surface flex flex-col min-h-screen">
      <Header />
      <ToastBanner />
      <main
        className={`flex-1 flex flex-col relative w-full bg-surface ${
          route === 'auth' ? 'pt-safe pb-safe' : 'pt-16'
        }`}
      >
        {renderScreen()}
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <CafeProvider>
      <AppShell />
    </CafeProvider>
  );
}
