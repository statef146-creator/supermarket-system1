export const PRODUCTS = [
  // 🍎 Fruits
  { id: 1, name: 'Fresh Apples', price: 450, category: 'fruits', imageId: 'samples/food/apple', unit: '1 kg' },
  { id: 2, name: 'Bananas (Ndizi)', price: 200, category: 'fruits', imageId: 'samples/food/banana', unit: '1 bunch' },
  { id: 3, name: 'Oranges', price: 500, category: 'fruits', imageId: 'samples/food/orange', unit: '1 kg' },
  { id: 4, name: 'Fresh Strawberries', price: 750, category: 'fruits', imageId: 'samples/food/strawberries', unit: '500g' },
  { id: 5, name: 'Seedless Grapes', price: 600, category: 'fruits', imageId: 'samples/food/grapes', unit: '500g' },
  { id: 6, name: 'Watermelon', price: 350, category: 'fruits', imageId: 'samples/food/watermelon', unit: '1 piece' },
  { id: 7, name: 'Pawpaw', price: 250, category: 'fruits', imageId: 'samples/food/papaya', unit: '1 piece' },
  { id: 8, name: 'Mangoes', price: 300, category: 'fruits', imageId: 'samples/food/mango', unit: '1 kg' },
  
  // 🥦 Vegetables
  { id: 9, name: 'Broccoli', price: 350, category: 'vegetables', imageId: 'samples/food/broccoli', unit: '1 head' },
  { id: 10, name: 'Red Onions (Vitunguu)', price: 250, category: 'vegetables', imageId: 'samples/food/onion', unit: '1 kg' },
  { id: 11, name: 'Carrots (Karoti)', price: 280, category: 'vegetables', imageId: 'samples/food/carrot', unit: '1 kg' },
  { id: 12, name: 'Bell Peppers', price: 400, category: 'vegetables', imageId: 'samples/food/pepper', unit: '3 pack' },
  { id: 13, name: 'Tomatoes (Nyanya)', price: 350, category: 'vegetables', imageId: 'samples/food/tomato', unit: '1 kg' },
  { id: 14, name: 'Sukuma Wiki', price: 100, category: 'vegetables', imageId: 'samples/food/lettuce', unit: '1 bunch' },
  { id: 15, name: 'Spinach', price: 120, category: 'vegetables', imageId: 'samples/food/spinach', unit: '1 bunch' },
  { id: 16, name: 'Cabbage (Kabichi)', price: 150, category: 'vegetables', imageId: 'samples/food/cabbage', unit: '1 head' },
  { id: 17, name: 'Potatoes (Viazi)', price: 200, category: 'vegetables', imageId: 'samples/food/potato', unit: '1 kg' },
  
  // 🥛 Dairy & Eggs
  { id: 18, name: 'Fresh Milk (Brookside)', price: 130, category: 'dairy', imageId: 'samples/food/milk', unit: '500ml' },
  { id: 19, name: 'Fresh Milk (Brookside)', price: 250, category: 'dairy', imageId: 'samples/food/milk', unit: '1 litre' },
  { id: 20, name: 'Cheddar Cheese', price: 700, category: 'dairy', imageId: 'samples/food/cheese', unit: '500g' },
  { id: 21, name: 'Fresh Eggs', price: 600, category: 'dairy', imageId: 'samples/food/egg', unit: '30 pcs' },
  { id: 22, name: 'Greek Yogurt', price: 450, category: 'dairy', imageId: 'samples/food/yogurt', unit: '500g' },
  { id: 23, name: 'Butter (Gold Crown)', price: 550, category: 'dairy', imageId: 'samples/food/butter', unit: '250g' },
  { id: 24, name: 'Yoghurt (Danone)', price: 120, category: 'dairy', imageId: 'samples/food/yogurt', unit: '500ml' },
  
  // 🥩 Meat & Poultry
  { id: 25, name: 'Chicken Breast', price: 1200, category: 'meat', imageId: 'samples/food/chicken', unit: '1 kg' },
  { id: 26, name: 'Whole Chicken (Kienyeji)', price: 1500, category: 'meat', imageId: 'samples/food/chicken', unit: '1 piece' },
  { id: 27, name: 'Ground Beef (Nyama)', price: 1100, category: 'meat', imageId: 'samples/food/meat', unit: '1 kg' },
  { id: 28, name: 'Beef Steaks', price: 1300, category: 'meat', imageId: 'samples/food/meat', unit: '1 kg' },
  { id: 29, name: 'Goat Meat (Mbuzi)', price: 1400, category: 'meat', imageId: 'samples/food/meat', unit: '1 kg' },
  { id: 30, name: 'Fish (Tilapia)', price: 800, category: 'meat', imageId: 'samples/food/fish', unit: '1 piece' },
  { id: 31, name: 'Fish (Omena)', price: 300, category: 'meat', imageId: 'samples/food/fish', unit: '250g' },
  
  // 🍞 Bakery
  { id: 32, name: 'Whole Wheat Bread', price: 180, category: 'bakery', imageId: 'samples/food/bread', unit: '1 loaf' },
  { id: 33, name: 'White Bread (Supa Loaf)', price: 150, category: 'bakery', imageId: 'samples/food/bread', unit: '1 loaf' },
  { id: 34, name: 'Mandazi', price: 50, category: 'bakery', imageId: 'samples/food/bread', unit: '1 piece' },
  { id: 35, name: 'Croissants', price: 150, category: 'bakery', imageId: 'samples/food/croissant', unit: '1 piece' },
  { id: 36, name: 'Dinner Rolls', price: 100, category: 'bakery', imageId: 'samples/food/roll', unit: '6 pack' },
  { id: 37, name: 'Chapati', price: 30, category: 'bakery', imageId: 'samples/food/bread', unit: '1 piece' },
  
  // 🥤 Beverages
  { id: 38, name: 'Soda (Coca Cola)', price: 120, category: 'beverages', imageId: 'samples/drinks/coke', unit: '500ml' },
  { id: 39, name: 'Soda (Fanta)', price: 120, category: 'beverages', imageId: 'samples/drinks/fanta', unit: '500ml' },
  { id: 40, name: 'Water (Kenya Springs)', price: 100, category: 'beverages', imageId: 'samples/drinks/water', unit: '1.5L' },
  { id: 41, name: 'Juice (Del Monte)', price: 250, category: 'beverages', imageId: 'samples/drinks/juice', unit: '1L' },
  { id: 42, name: 'Tea (Chai)', price: 450, category: 'beverages', imageId: 'samples/food/tea', unit: '500g' },
  
  // 🍚 Staples
  { id: 43, name: 'Rice (Pishori)', price: 350, category: 'staples', imageId: 'samples/food/rice', unit: '1 kg' },
  { id: 44, name: 'Rice (Long Grain)', price: 280, category: 'staples', imageId: 'samples/food/rice', unit: '1 kg' },
  { id: 45, name: 'Maize Flour (Unga)', price: 290, category: 'staples', imageId: 'samples/food/flour', unit: '2kg' },
  { id: 46, name: 'Wheat Flour', price: 250, category: 'staples', imageId: 'samples/food/flour', unit: '1kg' },
  { id: 47, name: 'Beans (Maharage)', price: 300, category: 'staples', imageId: 'samples/food/beans', unit: '1 kg' },
  { id: 48, name: 'Green Grams (Ndengu)', price: 350, category: 'staples', imageId: 'samples/food/beans', unit: '1 kg' },
  { id: 49, name: 'Cooking Oil', price: 450, category: 'staples', imageId: 'samples/food/oil', unit: '1L' },
  { id: 50, name: 'Sugar (Sukari)', price: 240, category: 'staples', imageId: 'samples/food/sugar', unit: '1 kg' },
];

export const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: '🛒' },
  { id: 'fruits', name: 'Fruits', icon: '🍎' },
  { id: 'vegetables', name: 'Vegetables', icon: '🥦' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛' },
  { id: 'meat', name: 'Meat & Fish', icon: '🥩' },
  { id: 'bakery', name: 'Bakery', icon: '🍞' },
  { id: 'beverages', name: 'Beverages', icon: '🥤' },
  { id: 'staples', name: 'Staples', icon: '🍚' },
];

export const TIME_SLOTS = [
  { id: 'morning', label: 'Morning (8:00 AM - 12:00 PM)' },
  { id: 'afternoon', label: 'Afternoon (12:00 PM - 4:00 PM)' },
  { id: 'evening', label: 'Evening (4:00 PM - 8:00 PM)' },
];

export const DELIVERY_FEE = 350;