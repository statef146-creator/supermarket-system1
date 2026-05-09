// Format price to Kenyan Shillings
export const formatPrice = (price) => {
  return `KSh ${price.toLocaleString('en-KE')}`;
};

// Generate unique order number
export const generateOrderNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `KE-${timestamp}-${random}`;
};

// Calculate cart total
export const getCartTotal = (cart) => {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

// Calculate cart item count
export const getCartCount = (cart) => {
  return cart.reduce((count, item) => count + item.quantity, 0);
};

// Format date in Kenyan format
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-KE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};