export const menuItems = [
  // COFFEE
  {
    id: "c1",
    name: "Double Shot Espresso",
    category: "Coffee",
    price: 140,
    description: "Bold, intense, and full-bodied double shot of espresso made from selected dark roast Arabica beans.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-151097252790b-af4f42d91017?auto=format&fit=crop&q=80&w=600",
    moods: ["Tired"]
  },
  {
    id: "c2",
    name: "Classic Cappuccino",
    category: "Coffee",
    price: 190,
    description: "Balanced double shot of espresso, steamed milk, and a dense layer of micro-foam, dusted with organic cocoa powder.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e13a?auto=format&fit=crop&q=80&w=600",
    moods: ["Date"]
  },
  {
    id: "c3",
    name: "Caramel Macchiato",
    category: "Coffee",
    price: 220,
    description: "Freshly steamed milk with vanilla-flavored syrup, marked with espresso and drizzled with buttery caramel sauce.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=600",
    moods: ["Happy"]
  },
  {
    id: "c4",
    name: "Hazelnut Latte",
    category: "Coffee",
    price: 210,
    description: "Rich espresso combined with hot milk and infused with toasted hazelnut syrup for a nutty, aromatic finish.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600",
    moods: ["Happy", "Stressed"]
  },
  {
    id: "c5",
    name: "Rich Hot Chocolate",
    category: "Coffee",
    price: 180,
    description: "Warm, velvety dark Belgian chocolate melted into creamy whole milk and topped with toasted marshmallows.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600",
    moods: ["Stressed"]
  },
  {
    id: "c6",
    name: "Cold Brew On The Rocks",
    category: "Coffee",
    price: 160,
    description: "Our signature blend slow-steeped in cold water for 18 hours, resulting in an ultra-smooth, low-acid coffee served over ice.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600",
    moods: ["Tired"]
  },

  // SNACKS
  {
    id: "s1",
    name: "Buttery French Croissant",
    category: "Snacks",
    price: 120,
    description: "Flaky, golden-brown pastry layered with fine French butter, baked fresh every morning in-house.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "s2",
    name: "Paneer Tikka Sandwich",
    category: "Snacks",
    price: 180,
    description: "Tandoori spiced paneer cubes layered with fresh onions, capsicum, and mint chutney in toasted artisanal sourdough bread.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "s3",
    name: "Smoked Chicken Club Sandwich",
    category: "Snacks",
    price: 220,
    description: "Triple-layered sourdough sandwich stacked with smoked chicken breast, crispy turkey bacon, lettuce, tomatoes, and a fried egg.",
    isVeg: false,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1567234669013-216f9976378e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "s4",
    name: "Smashed Avocado Sourdough Toast",
    category: "Snacks",
    price: 240,
    description: "Creamy Hass avocados seasoned with lime and sea salt, topped with cherry tomatoes, feta cheese, and red pepper flakes.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "s5",
    name: "Peri-Peri Crispy Fries",
    category: "Snacks",
    price: 130,
    description: "Skin-on thick-cut potatoes tossed in a fiery peri-peri spice blend, served with garlic aioli.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
  },

  // DESSERTS
  {
    id: "d1",
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 160,
    description: "Warm individual-sized chocolate cake with an intensely rich, gooey molten dark chocolate core. Perfect for dates!",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
    moods: ["Date"]
  },
  {
    id: "d2",
    name: "New York Blueberry Cheesecake",
    category: "Desserts",
    price: 210,
    description: "Classic velvety baked cheesecake on a graham cracker crust, topped with a generous swirl of sweet blueberry compote.",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "d3",
    name: "Fudge Brownie with Vanilla Ice Cream",
    category: "Desserts",
    price: 150,
    description: "Chewy, dense chocolate brownie studded with walnuts, served hot with a scoop of premium vanilla bean gelato.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600",
    moods: ["Date"]
  },
  {
    id: "d4",
    name: "Classic Apple Pie",
    category: "Desserts",
    price: 170,
    description: "Spiced cinnamon apples baked inside a flaky, golden double crust, served warm with caramel drizzle.",
    isVeg: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600"
  }
];

export const moods = [
  { name: "Tired", icon: "🥱", prompt: "Feeling sluggish? Let's wake you up with something high-caffeine and intense!" },
  { name: "Happy", icon: "🥳", prompt: "In a celebratory mood? Treat yourself to our sweet, specialty flavors!" },
  { name: "Stressed", icon: "🤯", prompt: "Need to unwind? De-stress with cozy, warm, comforting treats!" },
  { name: "Date", icon: "❤️", prompt: "Creating special memories? Enjoy our romantic dessert & coffee selections!" }
];

export const coupons = [
  { code: "CAFE10", type: "percent", value: 10, minCart: 200, description: "Get 10% OFF on orders above ₹200" },
  { code: "STUDENT20", type: "percent", value: 20, minCart: 300, description: "Student Special: 20% OFF on orders above ₹300 (Show ID on pickup/delivery)" },
  { code: "FIRST50", type: "flat", value: 50, minCart: 150, description: "Flat ₹50 OFF on your first order of ₹150 or more" }
];
