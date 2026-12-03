// ====== CineBites: cinema ki settings (shows, slots, menu) ======
// Ye file firebase-config.js ke BAAD load hoti hai, isliye yahan ki values jeet jaati hain.
// Firebase keys yahan nahi, firebase-config.js me rahengi.

window.CINEMA = {
  name: "CineBites",
  upiId: "dmiayush@fam",
  payeeName: "CineBites",

  screens: ["Screen 1", "Screen 2", "Screen 3", "Screen 4"],

  // Cinema apni movies/timings yahan badle
  shows: [
    { movie: "Movie 1", screen: "Screen 1", times: ["9:30 AM", "12:00 PM", "2:30 PM", "5:00 PM", "7:30 PM", "10:00 PM"] },
    { movie: "Movie 2", screen: "Screen 2", times: ["10:00 AM", "12:45 PM", "3:30 PM", "6:15 PM", "9:00 PM", "11:30 PM"] },
    { movie: "Movie 3", screen: "Screen 3", times: ["10:30 AM", "1:15 PM", "4:00 PM", "6:45 PM", "9:30 PM"] },
    { movie: "Movie 4", screen: "Screen 4", times: ["11:00 AM", "2:00 PM", "5:00 PM", "8:00 PM", "10:45 PM"] }
  ],

  // Delivery ke saare slots
  slots: [
    "Jaldi se jaldi",
    "Show shuru hone se 15 min pehle",
    "Trailers ke time",
    "Show shuru hone ke 10 min baad",
    "Interval me",
    "Interval ke baad"
  ],

  tips: [0, 10, 20, 30, 50],
  coupons: { WELCOME10: 10, MOVIE20: 20, COMBO15: 15 }
};

// Menu (jab tak staff page se menu na bane, ye dikhega. Staff page ka "Sample menu load karo" bhi yehi daalta hai)
window.DEFAULT_MENU = [
  // Popcorn
  { emoji: "🍿", name: "Salted Popcorn (Regular)", price: 150, category: "Popcorn", veg: true },
  { emoji: "🍿", name: "Salted Popcorn (Large)", price: 220, category: "Popcorn", veg: true },
  { emoji: "🍿", name: "Caramel Popcorn (Regular)", price: 190, category: "Popcorn", veg: true },
  { emoji: "🍿", name: "Caramel Popcorn (Large)", price: 260, category: "Popcorn", veg: true },
  { emoji: "🧀", name: "Cheese Popcorn (Regular)", price: 200, category: "Popcorn", veg: true },
  { emoji: "🌶️", name: "Peri Peri Popcorn", price: 200, category: "Popcorn", veg: true },
  // Snacks
  { emoji: "🍔", name: "Veg Burger", price: 140, category: "Snacks", veg: true },
  { emoji: "🍔", name: "Cheese Burger", price: 170, category: "Snacks", veg: true },
  { emoji: "🍟", name: "French Fries", price: 120, category: "Snacks", veg: true },
  { emoji: "🧀", name: "Cheesy Fries", price: 160, category: "Snacks", veg: true },
  { emoji: "🌮", name: "Veg Nachos with Cheese", price: 170, category: "Snacks", veg: true },
  { emoji: "🥪", name: "Veg Club Sandwich", price: 150, category: "Snacks", veg: true },
  { emoji: "🌭", name: "Veg Hot Dog", price: 130, category: "Snacks", veg: true },
  { emoji: "🥟", name: "Samosa (2 pcs)", price: 60, category: "Snacks", veg: true },
  { emoji: "🍕", name: "Veg Pizza Slice", price: 120, category: "Snacks", veg: true },
  { emoji: "🍗", name: "Chicken Nuggets (6 pcs)", price: 180, category: "Snacks", veg: false },
  { emoji: "🍗", name: "Chicken Burger", price: 190, category: "Snacks", veg: false },
  // Drinks
  { emoji: "🥤", name: "Coca-Cola (500ml)", price: 100, category: "Drinks", veg: true },
  { emoji: "🥤", name: "Sprite (500ml)", price: 100, category: "Drinks", veg: true },
  { emoji: "🧃", name: "Fresh Lime Soda", price: 90, category: "Drinks", veg: true },
  { emoji: "🧊", name: "Iced Tea", price: 110, category: "Drinks", veg: true },
  { emoji: "☕", name: "Cold Coffee", price: 130, category: "Drinks", veg: true },
  { emoji: "☕", name: "Hot Coffee", price: 80, category: "Drinks", veg: true },
  { emoji: "🍵", name: "Masala Chai", price: 50, category: "Drinks", veg: true },
  { emoji: "💧", name: "Water Bottle (1L)", price: 30, category: "Drinks", veg: true },
  // Desserts
  { emoji: "🍦", name: "Vanilla Ice Cream Cup", price: 80, category: "Desserts", veg: true },
  { emoji: "🍫", name: "Chocolate Brownie", price: 110, category: "Desserts", veg: true },
  { emoji: "🍩", name: "Donut", price: 70, category: "Desserts", veg: true },
  // Combos
  { emoji: "🎬", name: "Combo 1: Popcorn (R) + Coke", price: 230, category: "Combos", veg: true },
  { emoji: "🎬", name: "Combo 2: Popcorn (L) + 2 Coke", price: 340, category: "Combos", veg: true },
  { emoji: "🎬", name: "Combo 3: Burger + Fries + Coke", price: 330, category: "Combos", veg: true },
  { emoji: "👫", name: "Couple Combo: Popcorn (L) + Nachos + 2 Coke", price: 480, category: "Combos", veg: true }
];
