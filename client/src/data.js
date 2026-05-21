
// ─── Data ─────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  { id: 1, name: "Iced Brown Sugar Oat Shaken Espresso", price: 6.45, category: "Cold Coffee", description: "Blonde espresso, brown sugar syrup, oat milk, cinnamon.", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&q=80", badge: "Fan Favorite" },
  { id: 2, name: "Caramel Macchiato", price: 5.95, category: "Hot Coffee", description: "Freshly steamed milk, vanilla-flavored syrup, espresso, caramel drizzle.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80", badge: "Classic" },
  { id: 3, name: "Matcha Latte", price: 5.75, category: "Tea", description: "Ceremonial-grade matcha, steamed oat milk, touch of honey.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80", badge: "New" },
  { id: 4, name: "Dragon Drink", price: 5.45, category: "Refreshers", description: "Mango dragonfruit refresher with coconut milk.", image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=600&q=80", badge: "Popular" },
  { id: 5, name: "Pumpkin Spice Latte", price: 6.25, category: "Hot Coffee", description: "Espresso, pumpkin spice sauce, steamed milk, whipped cream.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80", badge: "Seasonal" },
  { id: 6, name: "Cold Brew", price: 4.95, category: "Cold Coffee", description: "Slow-steeped, ultra-smooth cold brew served over ice.", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80", badge: "" },
  { id: 7, name: "Pink Drink", price: 5.45, category: "Refreshers", description: "Strawberry acai refresher with coconut milk.", image: "https://plus.unsplash.com/premium_photo-1669686982303-7da68cdd4595?w=500&auto", badge: "Popular" },
  { id: 8, name: "Chai Tea Latte", price: 5.25, category: "Tea", description: "Black tea infused with cinnamon, clove, and ginger.", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80", badge: "Classic" },
  { id: 9, name: "Vanilla Sweet Cream Cold Brew", price: 5.95, category: "Cold Coffee", description: "Cold brew topped with house-made vanilla sweet cream.", image: "https://images.unsplash.com/photo-1620360289812-34763d73ce82?w=600&q=80", badge: "Best Seller" },
  { id: 10, name: "Hot Brown Sugar Oat Shaken Espresso", price: 6.45, category: "Hot Coffee", description: "Blonde espresso, brown sugar syrup, oat milk, cinnamon.", image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=600&q=80", badge: "" },
  { id: 11, name: "Iced Caramel Macchiato", price: 6.25, category: "Cold Coffee", description: "Freshly steamed milk, vanilla-flavored syrup, espresso, caramel drizzle over ice.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80", badge: "" },
  { id: 12, name: "Iced Matcha Latte", price: 6.05, category: "Tea", description: "Ceremonial-grade matcha, steamed oat milk, touch of honey over ice.", image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&q=80", badge: "" },
  { id: 13, name: "Mango Dragonfruit Lemonade", price: 5.75, category: "Refreshers", description: "Mango dragonfruit refresher with lemonade.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80", badge: "" },
  { id: 14, name: "Iced Pumpkin Spice Latte", price: 6.55, category: "Cold Coffee", description: "Espresso, pumpkin spice sauce, steamed milk, whipped cream over ice.", image: "https://images.unsplash.com/photo-1724198218218-e75140812dc0?w=500&auto", badge: "" },
  { id: 15, name: "Nitro Cold Brew", price: 5.25, category: "Cold Coffee", description: "Slow-steeped cold brew infused with nitrogen for creamy texture.", image: "https://plus.unsplash.com/premium_photo-1663933534262-5de49eb4f59f?w=500&auto", badge: "New" },
  { id: 16, name: "Strawberry Acai Lemonade", price: 5.75, category: "Refreshers", description: "Strawberry acai refresher with lemonade.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80", badge: "" },
  { id: 17, name: "Iced Chai Tea Latte", price: 5.55, category: "Tea", description: "Black tea infused with cinnamon, clove, and ginger over ice.", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80", badge: "" },
  { id: 18, name: "Sweet Cream Cold Brew", price: 5.65, category: "Cold Coffee", description: "Cold brew topped with house-made sweet cream.", image: "https://images.unsplash.com/photo-1549652127-2e5e59e86a7a?w=500&auto", badge: "" },
];

const CATEGORIES = ["All", "Hot Coffee", "Cold Coffee", "Tea", "Refreshers"];

const REWARDS_TIERS = [
  { stars: 25, reward: "Customization", icon: "AutoAwesome" },
  { stars: 100, reward: "Handcrafted Drink", icon: "LocalCafe" },
  { stars: 200, reward: "Breakfast Item", icon: "BakeryDining" },
  { stars: 400, reward: "Lunch Item", icon: "LunchDining" },
];

export { PRODUCTS, CATEGORIES, REWARDS_TIERS };
