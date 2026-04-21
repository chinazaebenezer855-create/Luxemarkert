// ===== LUXE MARKET - PRODUCT DATABASE =====
const STORE_NAME = "LuxeMarket";
const CURRENCY = "₦";

const CATEGORIES = [
  { id: "all", name: "All Products", icon: "✦", count: 0 },
  { id: "electronics", name: "Electronics", icon: "⚡", count: 0 },
  { id: "fashion", name: "Fashion", icon: "◈", count: 0 },
  { id: "beauty", name: "Beauty", icon: "❋", count: 0 },
  { id: "home", name: "Home & Living", icon: "⌂", count: 0 },
  { id: "sports", name: "Sports", icon: "◉", count: 0 },
  { id: "food", name: "Food & Drinks", icon: "✵", count: 0 },
  { id: "books", name: "Books", icon: "▣", count: 0 },
  { id: "toys", name: "Toys & Kids", icon: "◆", count: 0 },
  { id: "automotive", name: "Automotive", icon: "⊕", count: 0 },
];

const PRODUCTS = [
  // ===== ELECTRONICS =====
  { id: 1, name: "iPhone 15 Pro Max 256GB", category: "electronics", price: 1250000, original: 1400000, emoji: "📱", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80", rating: 4.8, reviews: 342, badge: "hot", description: "Latest Apple flagship with titanium frame." },
  { id: 2, name: "Samsung Galaxy S24 Ultra", category: "electronics", price: 1100000, original: null, emoji: "📲", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80", rating: 4.7, reviews: 215, badge: null, description: "Android powerhouse with S-Pen." },
  { id: 3, name: 'MacBook Pro 14" M3', category: "electronics", price: 2100000, original: 2400000, emoji: "💻", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", rating: 4.9, reviews: 189, badge: "sale", description: "Apple Silicon blazing performance." },
  { id: 4, name: "Sony WH-1000XM5 Headphones", category: "electronics", price: 185000, original: 220000, emoji: "🎧", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80", rating: 4.8, reviews: 567, badge: "sale", description: "Industry-leading noise cancellation." },
  { id: 5, name: 'Samsung 65" 4K OLED TV', category: "electronics", price: 980000, original: null, emoji: "📺", image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80", rating: 4.7, reviews: 98, badge: null, description: "Stunning OLED display technology." },
  { id: 6, name: "PlayStation 5 Console", category: "electronics", price: 450000, original: 520000, emoji: "🎮", image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&q=80", rating: 4.9, reviews: 723, badge: "hot", description: "Next-gen gaming at its finest." },
  { id: 7, name: 'iPad Pro 12.9" M2', category: "electronics", price: 780000, original: null, emoji: "📟", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", rating: 4.8, reviews: 234, badge: null, description: "Professional tablet powerhouse." },
  { id: 8, name: "AirPods Pro 2nd Gen", category: "electronics", price: 145000, original: 165000, emoji: "🎵", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80", rating: 4.7, reviews: 891, badge: "sale", description: "Active noise cancellation earbuds." },
  { id: 9, name: "Canon EOS R6 Mark II", category: "electronics", price: 1350000, original: null, emoji: "📷", image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600&q=80", rating: 4.8, reviews: 145, badge: "new", description: "Full-frame mirrorless camera." },
  { id: 10, name: "Dell XPS 15 Laptop", category: "electronics", price: 1450000, original: 1600000, emoji: "🖥️", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80", rating: 4.6, reviews: 178, badge: "sale", description: "Premium Windows ultrabook." },
  { id: 11, name: "Apple Watch Ultra 2", category: "electronics", price: 380000, original: null, emoji: "⌚", image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&q=80", rating: 4.7, reviews: 312, badge: null, description: "Ultimate adventure smartwatch." },
  { id: 12, name: "Bose SoundLink Max Speaker", category: "electronics", price: 92000, original: 115000, emoji: "🔊", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80", rating: 4.6, reviews: 456, badge: "sale", description: "Premium portable Bluetooth speaker." },
  { id: 13, name: "Nintendo Switch OLED", category: "electronics", price: 290000, original: null, emoji: "🕹️", image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=80", rating: 4.8, reviews: 634, badge: "hot", description: "Hybrid gaming console." },
  { id: 14, name: "DJI Mini 4 Pro Drone", category: "electronics", price: 520000, original: 580000, emoji: "🚁", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80", rating: 4.7, reviews: 89, badge: "new", description: "Compact aerial photography drone." },
  { id: 15, name: "Google Pixel 8 Pro", category: "electronics", price: 850000, original: null, emoji: "📱", image: "https://images.unsplash.com/photo-1598327105026-2b67bfde2965?w=600&q=80", rating: 4.6, reviews: 267, badge: null, description: "AI-powered Android flagship." },

  // ===== FASHION =====
  { id: 16, name: "Nike Air Force 1 '07", category: "fashion", price: 65000, original: 85000, emoji: "👟", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", rating: 4.8, reviews: 1243, badge: "hot", description: "Iconic white leather sneakers." },
  { id: 17, name: "Adidas Yeezy Boost 350", category: "fashion", price: 180000, original: null, emoji: "👠", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80", rating: 4.5, reviews: 567, badge: "new", description: "Kanye's legendary collaboration." },
  { id: 18, name: "Ralph Lauren Polo Shirt", category: "fashion", price: 28000, original: 35000, emoji: "👕", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80", rating: 4.7, reviews: 892, badge: null, description: "Classic pique cotton polo." },
  { id: 19, name: "Levi's 501 Original Jeans", category: "fashion", price: 32000, original: null, emoji: "👖", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80", rating: 4.6, reviews: 1456, badge: null, description: "The original straight-fit jean." },
  { id: 20, name: "Louis Vuitton Neverfull MM", category: "fashion", price: 1250000, original: null, emoji: "👜", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", rating: 4.9, reviews: 234, badge: "luxury", description: "Iconic monogram canvas tote." },
  { id: 21, name: "Rolex Submariner Watch", category: "fashion", price: 8500000, original: null, emoji: "⌚", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80", rating: 5.0, reviews: 78, badge: "luxury", description: "The ultimate dive watch." },
  { id: 22, name: "Gucci GG Canvas Belt", category: "fashion", price: 185000, original: null, emoji: "🎀", image: "https://images.unsplash.com/photo-1611010344445-5f0b6b6e2b4a?w=600&q=80", rating: 4.7, reviews: 345, badge: null, description: "Signature double G buckle belt." },
  { id: 23, name: "Canada Goose Parka", category: "fashion", price: 520000, original: 620000, emoji: "🧥", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80", rating: 4.8, reviews: 198, badge: "sale", description: "Premium arctic-grade down jacket." },
  { id: 24, name: "Jordan Retro 4 'Red Thunder'", category: "fashion", price: 120000, original: null, emoji: "👟", image: "https://images.unsplash.com/photo-1584735175315-9d5df23be4e6?w=600&q=80", rating: 4.9, reviews: 678, badge: "hot", description: "Iconic basketball sneakers." },
  { id: 25, name: "Hermès Silk Scarf", category: "fashion", price: 480000, original: null, emoji: "🧣", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80", rating: 4.9, reviews: 145, badge: "luxury", description: "Hand-printed 90cm silk carré." },
  { id: 26, name: "Ray-Ban Aviator Classic", category: "fashion", price: 45000, original: 58000, emoji: "🕶️", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", rating: 4.7, reviews: 2341, badge: "sale", description: "Timeless gold aviator frames." },
  { id: 27, name: "Off-White Hoodie", category: "fashion", price: 195000, original: null, emoji: "🧤", image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80", rating: 4.5, reviews: 312, badge: "new", description: "Streetwear diagonal arrows design." },
  { id: 28, name: "New Balance 990v6", category: "fashion", price: 88000, original: null, emoji: "👟", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80", rating: 4.7, reviews: 456, badge: null, description: "Made in USA premium running shoe." },
  { id: 29, name: "Burberry Trench Coat", category: "fashion", price: 680000, original: 780000, emoji: "🧥", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80", rating: 4.8, reviews: 167, badge: "sale", description: "Iconic British heritage trench." },
  { id: 30, name: "Versace Medusa Chain Necklace", category: "fashion", price: 245000, original: null, emoji: "💍", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", rating: 4.8, reviews: 234, badge: "new", description: "Bold gold-tone medusa pendant." },

  // ===== BEAUTY =====
  { id: 31, name: "Charlotte Tilbury Pillow Talk Lipstick", category: "beauty", price: 18500, original: null, emoji: "💄", image: "https://images.unsplash.com/photo-1586495777744-4e6232bf8fce?w=600&q=80", rating: 4.9, reviews: 3421, badge: "hot", description: "The ultimate nude-pink lip color." },
  { id: 32, name: "La Mer Moisturizing Cream 60ml", category: "beauty", price: 145000, original: null, emoji: "🧴", image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80", rating: 4.7, reviews: 567, badge: null, description: "Ultra-luxury facial moisturizer." },
  { id: 33, name: "Dyson Airwrap Complete", category: "beauty", price: 265000, original: 310000, emoji: "💇", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80", rating: 4.7, reviews: 1234, badge: "sale", description: "Multi-styler and dryer." },
  { id: 34, name: "NARS Radiant Creamy Concealer", category: "beauty", price: 14500, original: null, emoji: "✨", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80", rating: 4.8, reviews: 2876, badge: null, description: "Full-coverage buildable concealer." },
  { id: 35, name: "Chanel No. 5 Eau de Parfum", category: "beauty", price: 78000, original: null, emoji: "🌸", image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80", rating: 4.9, reviews: 891, badge: "luxury", description: "The world's most iconic fragrance." },
  { id: 36, name: "SK-II Facial Treatment Essence", category: "beauty", price: 65000, original: 72000, emoji: "💧", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80", rating: 4.8, reviews: 734, badge: "sale", description: "Legendary pitera essence." },
  { id: 37, name: "Fenty Beauty Pro Filt'r Foundation", category: "beauty", price: 22000, original: null, emoji: "🎨", image: "https://images.unsplash.com/photo-1631214524020-3c69bfa58a65?w=600&q=80", rating: 4.7, reviews: 1567, badge: null, description: "50-shade inclusive foundation." },
  { id: 38, name: "Dior Sauvage Eau de Toilette", category: "beauty", price: 68000, original: 75000, emoji: "🧴", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80", rating: 4.8, reviews: 1123, badge: "sale", description: "Wild at heart masculine fragrance." },
  { id: 39, name: "Urban Decay Naked Palette", category: "beauty", price: 35000, original: null, emoji: "🎭", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80", rating: 4.7, reviews: 2345, badge: null, description: "12 neutral eyeshadow shades." },
  { id: 40, name: "Tatcha The Water Cream", category: "beauty", price: 52000, original: null, emoji: "💎", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80", rating: 4.8, reviews: 678, badge: "new", description: "Oil-free pore-minimizing moisturizer." },
  { id: 41, name: "MAC Studio Fix Powder", category: "beauty", price: 16500, original: null, emoji: "✨", image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&q=80", rating: 4.6, reviews: 3456, badge: null, description: "Foundation + powder in one." },
  { id: 42, name: "Olaplex No.3 Hair Perfector", category: "beauty", price: 28000, original: 34000, emoji: "💆", image: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&q=80", rating: 4.8, reviews: 2134, badge: "sale", description: "Bond building hair treatment." },

  // ===== HOME & LIVING =====
  { id: 43, name: "Dyson V15 Detect Vacuum", category: "home", price: 385000, original: 440000, emoji: "🏠", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", rating: 4.8, reviews: 567, badge: "sale", description: "Most powerful cordless vacuum." },
  { id: 44, name: "Nespresso Vertuo Next Coffee Machine", category: "home", price: 82000, original: null, emoji: "☕", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", rating: 4.7, reviews: 1234, badge: null, description: "Capsule coffee at home." },
  { id: 45, name: "Le Creuset Cast Iron Dutch Oven", category: "home", price: 145000, original: null, emoji: "🫕", image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80", rating: 4.9, reviews: 678, badge: "new", description: "5.5-quart signature cast iron." },
  { id: 46, name: "Samsung Smart Refrigerator 680L", category: "home", price: 1250000, original: 1400000, emoji: "🧊", image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80", rating: 4.7, reviews: 234, badge: "sale", description: "Family Hub smart refrigerator." },
  { id: 47, name: "Tempur-Pedic ProAdapt Mattress Queen", category: "home", price: 680000, original: null, emoji: "🛏️", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", rating: 4.8, reviews: 345, badge: null, description: "Original TEMPUR material comfort." },
  { id: 48, name: "KitchenAid Artisan Stand Mixer", category: "home", price: 175000, original: 210000, emoji: "🥣", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", rating: 4.9, reviews: 892, badge: "sale", description: "10-speed professional stand mixer." },
  { id: 49, name: "Roomba j9+ Self-Emptying Robot", category: "home", price: 420000, original: null, emoji: "🤖", image: "https://images.unsplash.com/photo-1518644730709-0835105d9daa?w=600&q=80", rating: 4.7, reviews: 456, badge: "hot", description: "AI-powered robotic vacuum." },
  { id: 50, name: "Instant Pot Duo 7-in-1", category: "home", price: 52000, original: 65000, emoji: "🍲", image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&q=80", rating: 4.8, reviews: 2341, badge: "sale", description: "Multi-use pressure cooker." },
  { id: 51, name: "Philips Hue Starter Kit", category: "home", price: 68000, original: null, emoji: "💡", image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80", rating: 4.6, reviews: 789, badge: "new", description: "Smart LED lighting system." },
  { id: 52, name: "Weber Genesis E-325s Grill", category: "home", price: 485000, original: 560000, emoji: "🔥", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80", rating: 4.8, reviews: 312, badge: "sale", description: "3-burner gas grill." },
  { id: 53, name: "Vitamix 5200 Blender", category: "home", price: 195000, original: null, emoji: "🥤", image: "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=600&q=80", rating: 4.9, reviews: 567, badge: null, description: "Professional-grade high-power blender." },
  { id: 54, name: "Casper Original Foam Pillow", category: "home", price: 22000, original: 28000, emoji: "😴", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80", rating: 4.6, reviews: 1234, badge: "sale", description: "Adaptive foam pillow." },

  // ===== SPORTS =====
  { id: 55, name: "Peloton Bike+ Smart Exercise Bike", category: "sports", price: 1850000, original: null, emoji: "🚴", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", rating: 4.8, reviews: 345, badge: "hot", description: "Connected fitness cycling experience." },
  { id: 56, name: "Wilson Pro Staff Tennis Racket", category: "sports", price: 85000, original: 95000, emoji: "🎾", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80", rating: 4.7, reviews: 234, badge: "sale", description: "Roger Federer's signature racket." },
  { id: 57, name: "Nike React Infinity Run 4", category: "sports", price: 58000, original: null, emoji: "🏃", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", rating: 4.7, reviews: 678, badge: null, description: "Injury-reduction running shoe." },
  { id: 58, name: "Adidas Predator Elite FG", category: "sports", price: 78000, original: 92000, emoji: "⚽", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80", rating: 4.8, reviews: 345, badge: "sale", description: "Pro-level football boots." },
  { id: 59, name: "Garmin Forerunner 965", category: "sports", price: 285000, original: null, emoji: "⏱️", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80", rating: 4.7, reviews: 456, badge: "new", description: "Premium GPS running smartwatch." },
  { id: 60, name: "Callaway Rogue ST Max Driver", category: "sports", price: 145000, original: 175000, emoji: "⛳", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80", rating: 4.7, reviews: 189, badge: "sale", description: "AI-designed golf driver." },
  { id: 61, name: "Yonex Nanoflare 1000 Badminton Racket", category: "sports", price: 45000, original: null, emoji: "🏸", image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80", rating: 4.8, reviews: 312, badge: null, description: "World-class badminton racket." },
  { id: 62, name: "Rogue Echo Bike", category: "sports", price: 380000, original: null, emoji: "💪", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", rating: 4.9, reviews: 234, badge: "hot", description: "Commercial-grade air assault bike." },
  { id: 63, name: "Speedo Fastskin LZR Swimsuit", category: "sports", price: 65000, original: 78000, emoji: "🏊", image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80", rating: 4.8, reviews: 167, badge: "sale", description: "Olympic-level competition swimwear." },
  { id: 64, name: "PowerBlock Elite Dumbbell Set", category: "sports", price: 185000, original: null, emoji: "🏋️", image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=80", rating: 4.8, reviews: 456, badge: "new", description: "Adjustable 2.5-50 lbs dumbbells." },
  { id: 65, name: "Trek Domane AL 5 Road Bike", category: "sports", price: 780000, original: null, emoji: "🚵", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80", rating: 4.8, reviews: 123, badge: null, description: "Endurance road cycling bike." },

  // ===== FOOD & DRINKS =====
  { id: 66, name: "Wagyu A5 Steak 500g", category: "food", price: 75000, original: null, emoji: "🥩", image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80", rating: 4.9, reviews: 234, badge: "luxury", description: "Japanese A5 Wagyu beef." },
  { id: 67, name: "Moët & Chandon Champagne", category: "food", price: 48000, original: null, emoji: "🍾", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80", rating: 4.8, reviews: 567, badge: null, description: "Impérial brut champagne 750ml." },
  { id: 68, name: "Nespresso Coffee Pods Bundle x60", category: "food", price: 22000, original: 28000, emoji: "☕", image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&q=80", rating: 4.7, reviews: 1234, badge: "sale", description: "Assorted intensity coffee pods." },
  { id: 69, name: "Valrhona Chocolate Collection", category: "food", price: 35000, original: null, emoji: "🍫", image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80", rating: 4.9, reviews: 345, badge: "new", description: "Premium French chocolate assortment." },
  { id: 70, name: "Manuka Honey 500g UMF 20+", category: "food", price: 42000, original: 50000, emoji: "🍯", image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=80", rating: 4.8, reviews: 789, badge: "sale", description: "Certified New Zealand Manuka honey." },
  { id: 71, name: "Starbucks Reserve Rwanda Whole Bean", category: "food", price: 18500, original: null, emoji: "☕", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80", rating: 4.7, reviews: 456, badge: null, description: "Single origin reserve coffee 250g." },
  { id: 72, name: "Penfolds Bin 407 Cabernet Sauvignon", category: "food", price: 68000, original: null, emoji: "🍷", image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80", rating: 4.8, reviews: 234, badge: "luxury", description: "Classic Australian red wine." },
  { id: 73, name: "Himalayan Pink Salt Gourmet Set", category: "food", price: 8500, original: 12000, emoji: "🧂", image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&q=80", rating: 4.6, reviews: 678, badge: "sale", description: "Crystal salt cooking set." },
  { id: 74, name: "Caviar Selection 50g Set", category: "food", price: 185000, original: null, emoji: "🐟", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", rating: 4.9, reviews: 89, badge: "luxury", description: "Beluga & Oscietra caviar tin." },
  { id: 75, name: "Davidoff Instant Coffee 100g", category: "food", price: 6500, original: null, emoji: "☕", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", rating: 4.5, reviews: 2345, badge: "hot", description: "Rich roast premium instant coffee." },

  // ===== BOOKS =====
  { id: 76, name: "Atomic Habits - James Clear", category: "books", price: 4500, original: null, emoji: "📗", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&q=80", rating: 4.9, reviews: 5678, badge: "bestseller", description: "Tiny changes, remarkable results." },
  { id: 77, name: "The Psychology of Money", category: "books", price: 4200, original: null, emoji: "📘", image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600&q=80", rating: 4.8, reviews: 3456, badge: null, description: "Morgan Housel on wealth & greed." },
  { id: 78, name: "Thinking, Fast and Slow", category: "books", price: 5800, original: null, emoji: "📙", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80", rating: 4.7, reviews: 2345, badge: null, description: "Daniel Kahneman on decision making." },
  { id: 79, name: "The Lean Startup", category: "books", price: 4800, original: 5500, emoji: "📕", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&q=80", rating: 4.7, reviews: 1789, badge: "sale", description: "Eric Ries on modern entrepreneurship." },
  { id: 80, name: "Zero to One - Peter Thiel", category: "books", price: 4200, original: null, emoji: "📗", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80", rating: 4.8, reviews: 2134, badge: null, description: "Notes on startups and the future." },
  { id: 81, name: "Sapiens: A Brief History of Humankind", category: "books", price: 5200, original: null, emoji: "📘", image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=600&q=80", rating: 4.8, reviews: 4567, badge: "bestseller", description: "Yuval Noah Harari's masterpiece." },
  { id: 82, name: "The 48 Laws of Power", category: "books", price: 6500, original: 7800, emoji: "📙", image: "https://images.unsplash.com/photo-1476275466078-4cdc8dfc4991?w=600&q=80", rating: 4.6, reviews: 3456, badge: "sale", description: "Robert Greene on power dynamics." },
  { id: 83, name: "Meditations - Marcus Aurelius", category: "books", price: 3800, original: null, emoji: "📕", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", rating: 4.9, reviews: 2789, badge: null, description: "Stoic philosophy timeless classic." },
  { id: 84, name: "Rich Dad Poor Dad", category: "books", price: 4000, original: null, emoji: "📗", image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&q=80", rating: 4.7, reviews: 5234, badge: "bestseller", description: "Kiyosaki on financial literacy." },
  { id: 85, name: "Start with Why - Simon Sinek", category: "books", price: 4500, original: null, emoji: "📘", image: "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=600&q=80", rating: 4.7, reviews: 1890, badge: null, description: "Inspire others through purpose." },

  // ===== TOYS & KIDS =====
  { id: 86, name: "LEGO Technic Ferrari Daytona SP3", category: "toys", price: 185000, original: 220000, emoji: "🏎️", image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=600&q=80", rating: 4.9, reviews: 456, badge: "sale", description: "3778-piece supercar set." },
  { id: 87, name: "Barbie Dreamhouse 2024", category: "toys", price: 85000, original: null, emoji: "🏠", image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&q=80", rating: 4.7, reviews: 567, badge: "hot", description: "3-story dream house playset." },
  { id: 88, name: "Hot Wheels Ultimate Garage", category: "toys", price: 45000, original: 55000, emoji: "🚗", image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&q=80", rating: 4.8, reviews: 789, badge: "sale", description: "900+ car capacity mega garage." },
  { id: 89, name: "Minecraft Building Set 1271 Pcs", category: "toys", price: 38000, original: null, emoji: "⛏️", image: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=600&q=80", rating: 4.7, reviews: 234, badge: "new", description: "Build your dream world." },
  { id: 90, name: "Baby Shark Dancing Plush Toy", category: "toys", price: 12000, original: 15000, emoji: "🦈", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", rating: 4.6, reviews: 1234, badge: "sale", description: "Singing interactive plush toy." },
  { id: 91, name: "Razor E325 Electric Scooter", category: "toys", price: 98000, original: null, emoji: "🛴", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80", rating: 4.7, reviews: 345, badge: null, description: "Electric scooter for kids 13+." },
  { id: 92, name: "Play-Doh Kitchen Creations Set", category: "toys", price: 18500, original: 22000, emoji: "🎨", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80", rating: 4.8, reviews: 678, badge: "sale", description: "80-piece kitchen modeling set." },
  { id: 93, name: "VTech Smart Laptop Kids Computer", category: "toys", price: 28000, original: null, emoji: "💻", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80", rating: 4.6, reviews: 456, badge: "new", description: "Educational toy laptop." },
  { id: 94, name: "LOL Surprise! Big Surprise Ball", category: "toys", price: 25000, original: 32000, emoji: "🎉", image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&q=80", rating: 4.5, reviews: 892, badge: "sale", description: "50+ surprises inside!" },
  { id: 95, name: "Nerf Elite 2.0 Commander", category: "toys", price: 15000, original: null, emoji: "🔫", image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&q=80", rating: 4.7, reviews: 1234, badge: "hot", description: "6-dart clip rapid-fire blaster." },

  // ===== AUTOMOTIVE =====
  { id: 96, name: "Michelin Pilot Sport 5 Tires Set", category: "automotive", price: 285000, original: null, emoji: "🚗", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", rating: 4.9, reviews: 234, badge: null, description: "4 x 225/45 R17 performance tires." },
  { id: 97, name: "Thinkware U1000 Dash Cam", category: "automotive", price: 85000, original: 95000, emoji: "📷", image: "https://images.unsplash.com/photo-1621929747188-0b4dc28498d2?w=600&q=80", rating: 4.7, reviews: 345, badge: "sale", description: "4K front + rear dash camera." },
  { id: 98, name: "Hella LED Headlights H11 Pair", category: "automotive", price: 45000, original: null, emoji: "💡", image: "https://images.unsplash.com/photo-1566024164372-0281f1133aa6?w=600&q=80", rating: 4.6, reviews: 567, badge: "new", description: "High-performance LED headlights." },
  { id: 99, name: "NOCO Boost Plus GB40 Jump Starter", category: "automotive", price: 32000, original: 38000, emoji: "🔋", image: "https://images.unsplash.com/photo-1504222490345-c075b7b318dc?w=600&q=80", rating: 4.8, reviews: 789, badge: "sale", description: "Portable 1000A lithium jump starter." },
  { id: 100, name: "Meguiar's Complete Car Care Kit", category: "automotive", price: 22000, original: null, emoji: "✨", image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&q=80", rating: 4.7, reviews: 1234, badge: null, description: "Full detailing kit 10-piece set." },
  { id: 101, name: "Pioneer AVH-Z9350BT Car Stereo", category: "automotive", price: 145000, original: 165000, emoji: "🎵", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&q=80", rating: 4.7, reviews: 234, badge: "sale", description: '7" touchscreen Apple CarPlay receiver.' },
  { id: 102, name: "Garmin DriveSmart 66 GPS", category: "automotive", price: 68000, original: null, emoji: "🗺️", image: "https://images.unsplash.com/photo-1476973422084-e0fa66ff9456?w=600&q=80", rating: 4.6, reviews: 456, badge: null, description: "6-inch GPS navigator with maps." },
  { id: 103, name: "OBD2 Scanner Professional", category: "automotive", price: 28000, original: 35000, emoji: "🔧", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80", rating: 4.7, reviews: 678, badge: "sale", description: "Full-system diagnostic scanner." },
  { id: 104, name: "Armor All Floor Mats Premium Set", category: "automotive", price: 18000, original: null, emoji: "🚘", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80", rating: 4.5, reviews: 892, badge: null, description: "Universal fit 4-piece rubber mats." },
  { id: 105, name: "Chemical Guys Ceramic Coating Kit", category: "automotive", price: 38000, original: null, emoji: "🛡️", image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&q=80", rating: 4.8, reviews: 345, badge: "new", description: "9H professional paint protection." },
  { id: 106, name: "Ring Automotive Tyre Inflator", category: "automotive", price: 25000, original: 30000, emoji: "🔄", image: "https://images.unsplash.com/photo-1504222490345-c075b7b318dc?w=600&q=80", rating: 4.6, reviews: 567, badge: "sale", description: "Digital 12V tyre inflator." },

  // ===== EXTRA PRODUCTS =====
  { id: 107, name: "Hydro Flask 32oz Wide Mouth", category: "sports", price: 24000, original: null, emoji: "🧊", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80", rating: 4.8, reviews: 2345, badge: null, description: "Keeps drinks cold 24 hours." },
  { id: 108, name: "Theragun Pro Massage Device", category: "sports", price: 185000, original: 220000, emoji: "💆", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", rating: 4.8, reviews: 567, badge: "sale", description: "Professional-grade percussion therapy." },
  { id: 109, name: "Kindle Paperwhite 11th Gen", category: "electronics", price: 62000, original: 72000, emoji: "📖", image: "https://images.unsplash.com/photo-1574027542338-98e75acfd385?w=600&q=80", rating: 4.8, reviews: 3456, badge: "sale", description: 'Waterproof 6.8" e-reader.' },
  { id: 110, name: "Oculus Quest 3 VR Headset", category: "electronics", price: 380000, original: null, emoji: "🥽", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&q=80", rating: 4.7, reviews: 678, badge: "new", description: "Next-gen mixed reality headset." },
  { id: 111, name: "Perfume Gift Set Luxury", category: "beauty", price: 85000, original: null, emoji: "🎁", image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&q=80", rating: 4.8, reviews: 234, badge: "hot", description: "5-piece luxury fragrance collection." },
  { id: 112, name: "Silk Pillowcase Mulberry 100%", category: "home", price: 15000, original: 20000, emoji: "😴", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", rating: 4.7, reviews: 1234, badge: "sale", description: "22 momme pure silk pillowcase." },
  { id: 113, name: "Harry Potter Complete Book Series", category: "books", price: 28000, original: null, emoji: "📚", image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=600&q=80", rating: 5.0, reviews: 7890, badge: "bestseller", description: "All 7 books hardcover set." },
  { id: 114, name: "FIFA 25 PS5 Game", category: "electronics", price: 28000, original: null, emoji: "⚽", image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&q=80", rating: 4.5, reviews: 1234, badge: "new", description: "EA Sports FIFA latest edition." },
  { id: 115, name: "Anker PowerBank 26800mAh", category: "electronics", price: 32000, original: 38000, emoji: "🔋", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80", rating: 4.8, reviews: 2341, badge: "sale", description: "Triple USB fast charge power bank." },
  { id: 116, name: "Stanley Quencher 40oz Tumbler", category: "food", price: 18500, original: null, emoji: "🥤", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80", rating: 4.7, reviews: 4567, badge: "hot", description: "H2.0 FlowState tumbler cup." },
  { id: 117, name: "LANEIGE Lip Sleeping Mask", category: "beauty", price: 8500, original: null, emoji: "😊", image: "https://images.unsplash.com/photo-1586495777744-4e6232bf8fce?w=600&q=80", rating: 4.8, reviews: 3456, badge: "hot", description: "Overnight moisturizing lip treatment." },
  { id: 118, name: "Yoga Mat Premium Non-Slip Cork", category: "sports", price: 28000, original: 35000, emoji: "🧘", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80", rating: 4.7, reviews: 789, badge: "sale", description: "Natural cork 6mm yoga mat." },
  { id: 119, name: "Swarovski Crystal Necklace", category: "fashion", price: 48000, original: null, emoji: "💎", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", rating: 4.8, reviews: 567, badge: "new", description: "Iconic crystal pendant necklace." },
  { id: 120, name: "Monopoly Special Gold Edition", category: "toys", price: 22000, original: null, emoji: "🎲", image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=600&q=80", rating: 4.7, reviews: 456, badge: "new", description: "Premium gold-plated classic board game." },
];

// Update category counts
CATEGORIES.forEach(cat => {
  if (cat.id === "all") {
    cat.count = PRODUCTS.length;
  } else {
    cat.count = PRODUCTS.filter(p => p.category === cat.id).length;
  }
});

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem("luxeCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("luxeWishlist") || "[]");

function saveCart() { localStorage.setItem("luxeCart", JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem("luxeWishlist", JSON.stringify(wishlist)); }

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) { existing.qty += qty; } else { cart.push({ ...product, qty }); }
  saveCart(); updateCartUI();
  showToast(`${product.name} added to cart!`, "success");
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart(); updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); }
}

function getCartTotal() { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function getCartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }

function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx === -1) { wishlist.push(productId); showToast("Added to wishlist ❤️", "success"); }
  else { wishlist.splice(idx, 1); showToast("Removed from wishlist", "error"); }
  saveWishlist();
  document.querySelectorAll(`.product-wish[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle("active", wishlist.includes(productId));
  });
}

function formatPrice(p) { return CURRENCY + p.toLocaleString("en-NG"); }

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = "★".repeat(full);
  if (half) s += "½";
  return s;
}

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.querySelector(".toast-msg").textContent = message;
  toast.querySelector(".toast-icon").textContent = type === "success" ? "✦" : "◈";
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function updateCartUI() {
  document.querySelectorAll(".cart-count").forEach(el => {
    const count = getCartCount();
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
  renderCartDrawer();
}

function renderCartDrawer() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingEl = document.getElementById("cartShipping");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">✦</span>
        <p>Your cart is empty</p>
        <p style="font-size:0.8rem;margin-top:8px;color:var(--text-muted)">Discover our premium collection</p>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item" id="cart-item-${item.id}">
        <div class="cart-item-emoji" style="overflow:hidden;border-radius:6px;">
          ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:6px;">` : item.emoji}
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
          </div>
        </div>
      </div>`).join("");
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? (subtotal > 50000 ? 0 : 2500) : 0;
  const total = subtotal + shipping;
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? "FREE" : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function openCart() {
  document.getElementById("cartOverlay")?.classList.add("open");
  document.getElementById("cartDrawer")?.classList.add("open");
  document.body.style.overflow = "hidden";
  renderCartDrawer();
}

function closeCart() {
  document.getElementById("cartOverlay")?.classList.remove("open");
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.body.style.overflow = "";
}

function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => preloader.classList.add("hidden"), 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  updateCartUI();
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current || (current === "" && a.getAttribute("href") === "index.html")) {
      a.classList.add("active");
    }
  });
});
