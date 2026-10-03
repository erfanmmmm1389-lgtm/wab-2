import React, { useState, useEffect } from 'react';
import { Product, CartItem, FilterState } from './types';
import { PRODUCTS } from './data/products';
import { calculateVolumePrice } from './utils/formatPrice';
import {
  loadCartFromStorage,
  saveCartToStorage,
  loadFavoritesFromStorage,
  saveFavoritesToStorage,
} from './utils/storage';

// Reusable Components
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchBar } from './components/SearchBar';
import { ToastContainer, ToastMessage } from './components/Toast';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Categories } from './pages/Categories';
import { Favorites } from './pages/Favorites';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>('');
  const [shopFilters, setShopFilters] = useState<Partial<FilterState>>({});

  // Local Storage initialized states
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadCartFromStorage());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadFavoritesFromStorage());

  // UI Drawers & Overlays
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync cart to localStorage
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  // Sync favorites to localStorage
  useEffect(() => {
    saveFavoritesToStorage(favoriteIds);
  }, [favoriteIds]);

  // Toast Helper
  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Navigation Handler
  const handleNavigate = (page: string, params?: Record<string, string>) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (params) {
      if (params.family) {
        setShopFilters({ fragranceFamily: params.family });
      } else if (params.gender) {
        setShopFilters({ gender: params.gender });
      } else if (params.filter === 'bestSeller') {
        setShopFilters({ sortBy: 'bestselling' });
      } else if (params.filter === 'newArrival') {
        setShopFilters({ sortBy: 'newest' });
      }
    } else if (page === 'shop') {
      setShopFilters({});
    }

    setCurrentPage(page);
  };

  const handleSelectProduct = (slug: string) => {
    setSelectedProductSlug(slug);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Favorites handler
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('از لیست علاقه‌مندی‌ها حذف شد', 'info');
        return prev.filter((item) => item !== id);
      } else {
        showToast('به لیست علاقه‌مندی‌ها افزوده شد', 'success');
        return [...prev, id];
      }
    });
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, volumeOrEvent?: number | React.MouseEvent, qty = 1) => {
    let chosenVolume = product.volume;
    let chosenQty = qty;

    if (typeof volumeOrEvent === 'number') {
      chosenVolume = volumeOrEvent;
    } else if (volumeOrEvent && typeof volumeOrEvent === 'object' && 'stopPropagation' in volumeOrEvent) {
      volumeOrEvent.stopPropagation();
    }

    const calculatedPrice = calculateVolumePrice(product.price, product.volume, chosenVolume);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVolume === chosenVolume
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += chosenQty;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedVolume: chosenVolume,
            unitPrice: calculatedPrice,
            quantity: chosenQty,
          },
        ];
      }
    });

    showToast(`«${product.persianName}» به سبد خرید افزوده شد`, 'success');
  };

  const handleBuyNow = (product: Product, volume: number, qty: number) => {
    handleAddToCart(product, volume, qty);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (productId: string, volume: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId, volume);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedVolume === volume
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string, volume: number) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedVolume === volume))
    );
    showToast('کالا از سبد خرید حذف شد', 'info');
  };

  const handleUpdateVolume = (productId: string, oldVolume: number, newVolume: number) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.product.id === productId && item.selectedVolume === oldVolume) {
          const newUnitPrice = calculateVolumePrice(item.product.price, item.product.volume, newVolume);
          return {
            ...item,
            selectedVolume: newVolume,
            unitPrice: newUnitPrice,
          };
        }
        return item;
      });
    });
    showToast('حجم عطر در سبد به‌روزرسانی شد', 'success');
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
  };

  // Search submit handler
  const handleSearchSubmit = (query: string) => {
    setShopFilters({ search: query });
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find active product for details page
  const currentProduct =
    PRODUCTS.find((p) => p.slug === selectedProductSlug) || PRODUCTS[0];

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241B18] font-sans antialiased">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        favoritesCount={favoriteIds.length}
        cartCount={totalCartCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartDrawerOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {currentPage === 'home' && (
          <Home
            products={PRODUCTS}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'shop' && (
          <Shop
            products={PRODUCTS}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            initialFilters={shopFilters}
          />
        )}

        {currentPage === 'product-details' && (
          <ProductDetails
            product={currentProduct}
            allProducts={PRODUCTS}
            isFavorite={favoriteIds.includes(currentProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'categories' && (
          <Categories onNavigate={handleNavigate} />
        )}

        {currentPage === 'favorites' && (
          <Favorites
            products={PRODUCTS}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'cart' && (
          <Cart
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
            onUpdateVolume={handleUpdateVolume}
            onProceedToCheckout={() => handleNavigate('checkout')}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout
            items={cartItems}
            onOrderSuccess={handleOrderSuccess}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <About onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <Contact onNavigate={handleNavigate} />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => {
          setIsCartDrawerOpen(false);
          handleNavigate('checkout');
        }}
        onContinueShopping={() => {
          setIsCartDrawerOpen(false);
          handleNavigate('shop');
        }}
        onSelectProduct={handleSelectProduct}
      />

      {/* Search Overlay */}
      <SearchBar
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={handleSelectProduct}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Mobile Bottom Navigation (Visible only on mobile devices) */}
      <MobileBottomNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        favoritesCount={favoriteIds.length}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartDrawerOpen(true)}
      />
    </div>
  );
}
