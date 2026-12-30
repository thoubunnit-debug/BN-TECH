// =============================================
// NEXTECH STORE - PRODUCT DATA
// =============================================

const PRODUCTS = [
  // LAPTOPS
  {
    id: 1, category: 'laptops', brand: 'Apple',
    name: 'MacBook Pro 16" M3 Max — Space Black',
    price: 3499, oldPrice: 3999, rating: 4.9, reviews: 1204,
    stock: 15, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
    ],
    specs: { CPU: 'M3 Max', RAM: '36GB', Storage: '1TB SSD', Display: '16.2" Retina' },
    desc: 'The most powerful MacBook Pro ever. Featuring the M3 Max chip, up to 22 hours battery life, and a stunning Liquid Retina XDR display.'
  },
  {
    id: 2, category: 'laptops', brand: 'Dell',
    name: 'Dell XPS 15 — Intel Core i9 OLED',
    price: 2199, oldPrice: 2599, rating: 4.7, reviews: 876,
    stock: 8, isNew: false, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80',
    ],
    specs: { CPU: 'Core i9-13900H', RAM: '32GB DDR5', Storage: '1TB NVMe', Display: '15.6" OLED 3.5K' },
    desc: 'Dell\'s flagship with a breathtaking 3.5K OLED display, premium build, and blazing-fast performance for creators and professionals.'
  },
  {
    id: 3, category: 'laptops', brand: 'ASUS',
    name: 'ASUS ROG Zephyrus G16 — Gaming Beast',
    price: 1899, oldPrice: 2299, rating: 4.8, reviews: 543,
    stock: 5, isNew: true, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    ],
    specs: { CPU: 'Ryzen 9 7945HX', GPU: 'RTX 4080', RAM: '32GB', Storage: '2TB SSD' },
    desc: 'Built for elite gamers. The ROG Zephyrus G16 delivers desktop-class performance in a sleek, portable chassis with AniMe Matrix display.'
  },
  {
    id: 4, category: 'laptops', brand: 'Lenovo',
    name: 'ThinkPad X1 Carbon Gen 11',
    price: 1599, oldPrice: null, rating: 4.6, reviews: 392,
    stock: 20, isNew: false, isHot: false,
    badge: null,
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80'],
    specs: { CPU: 'Core i7-1365U', RAM: '16GB LPDDR5', Storage: '512GB SSD', Weight: '1.12kg' },
    desc: 'The legendary business laptop. Ultralight at 1.12kg, MIL-SPEC certified, and built for the modern professional on the go.'
  },
  {
    id: 5, category: 'laptops', brand: 'HP',
    name: 'HP Spectre x360 16 — 2-in-1 OLED',
    price: 1749, oldPrice: 1999, rating: 4.5, reviews: 287,
    stock: 12, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80'],
    specs: { CPU: 'Core i7-13700H', RAM: '16GB', Storage: '1TB', Display: '16" OLED Touch' },
    desc: 'A versatile 2-in-1 laptop with a stunning OLED touchscreen. Perfect for creators who want laptop and tablet in one premium package.'
  },
  // DESKTOPS
  {
    id: 6, category: 'desktops', brand: 'MSI',
    name: 'MSI MEG Aegis Ti5 — RTX 4090 Gaming PC',
    price: 4299, oldPrice: 4999, rating: 4.9, reviews: 156,
    stock: 3, isNew: true, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80'],
    specs: { CPU: 'Core i9-13900K', GPU: 'RTX 4090 24GB', RAM: '64GB DDR5', Storage: '4TB NVMe' },
    desc: 'The ultimate gaming powerhouse. No compromises, no limits. Built for 4K gaming, VR, and content creation at the highest level.'
  },
  {
    id: 7, category: 'desktops', brand: 'Apple',
    name: 'Mac Studio M3 Ultra',
    price: 3999, oldPrice: null, rating: 4.9, reviews: 342,
    stock: 7, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&q=80'],
    specs: { Chip: 'M3 Ultra', RAM: 'Up to 192GB', Storage: 'Up to 8TB', GPU: '76-core' },
    desc: 'Compact powerhouse. M3 Ultra chip with up to 192GB unified memory. Video editors, 3D artists, and developers will love this machine.'
  },
  {
    id: 8, category: 'desktops', brand: 'Dell',
    name: 'Dell Alienware Aurora R16',
    price: 2799, oldPrice: 3199, rating: 4.7, reviews: 218,
    stock: 10, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80'],
    specs: { CPU: 'Core i9-14900KF', GPU: 'RTX 4080 Super', RAM: '32GB DDR5', Storage: '2TB SSD' },
    desc: 'The iconic Alienware design meets next-gen performance. Tool-less chassis, whisper-quiet cooling, and legendary alien aesthetics.'
  },
  // MONITORS
  {
    id: 9, category: 'monitors', brand: 'LG',
    name: 'LG UltraGear 27" 4K 144Hz OLED',
    price: 899, oldPrice: 1099, rating: 4.8, reviews: 673,
    stock: 25, isNew: false, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80'],
    specs: { Panel: 'OLED', Resolution: '4K UHD', Refresh: '144Hz', Response: '0.1ms' },
    desc: 'Pure OLED gaming. Infinite contrast, 0.1ms response time, and 144Hz for ultra-smooth 4K gaming without compromise.'
  },
  {
    id: 10, category: 'monitors', brand: 'Samsung',
    name: 'Samsung Odyssey G9 49" Super Ultra-Wide',
    price: 1299, oldPrice: 1599, rating: 4.7, reviews: 289,
    stock: 6, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
    specs: { Panel: 'VA', Resolution: '5120×1440', Refresh: '240Hz', Curve: '1000R' },
    desc: 'Immerse yourself in 49 inches of curved gaming bliss. The G9 wraps around your field of view for total immersion.'
  },
  {
    id: 11, category: 'monitors', brand: 'Dell',
    name: 'Dell UltraSharp 32" 4K USB-C Hub Monitor',
    price: 799, oldPrice: null, rating: 4.6, reviews: 445,
    stock: 18, isNew: false, isHot: false,
    badge: null,
    img: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&q=80'],
    specs: { Panel: 'IPS', Resolution: '4K UHD', Ports: 'USB-C 90W', Refresh: '60Hz' },
    desc: 'The perfect productivity monitor. Accurate colors, USB-C hub for your laptop, and a beautiful 4K IPS panel.'
  },
  // PERIPHERALS
  {
    id: 12, category: 'peripherals', brand: 'Razer',
    name: 'Razer BlackWidow V4 Pro — Mechanical',
    price: 229, oldPrice: 279, rating: 4.8, reviews: 912,
    stock: 40, isNew: false, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80'],
    specs: { Switch: 'Razer Green', Backlight: 'RGB', Connectivity: 'Wireless 2.4G', Battery: '200hrs' },
    desc: 'The ultimate wireless mechanical keyboard. Razer Green switches, Chroma RGB, and up to 200 hours battery life.'
  },
  {
    id: 13, category: 'peripherals', brand: 'Logitech',
    name: 'Logitech MX Master 3S Mouse',
    price: 99, oldPrice: 119, rating: 4.9, reviews: 2341,
    stock: 60, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80'],
    specs: { DPI: '8000 Max', Scroll: 'MagSpeed', Battery: 'USB-C', Connectivity: 'Bluetooth + Unifying' },
    desc: 'The best productivity mouse. Whisper-quiet clicks, ultra-fast MagSpeed scrolling, and multi-device connectivity.'
  },
  {
    id: 14, category: 'peripherals', brand: 'SteelSeries',
    name: 'SteelSeries Arctis Nova Pro Wireless',
    price: 349, oldPrice: 399, rating: 4.7, reviews: 678,
    stock: 22, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'],
    specs: { Driver: '40mm Hi-Res', ANC: 'Active Noise Cancelling', Battery: 'Dual battery', Mic: 'Retractable' },
    desc: 'Premium wireless gaming headset with active noise cancellation, hi-fi audio, and a dual-battery system for infinite play.'
  },
  // COMPONENTS
  {
    id: 15, category: 'components', brand: 'NVIDIA',
    name: 'NVIDIA GeForce RTX 4090 Founders Edition',
    price: 1599, oldPrice: 1999, rating: 4.9, reviews: 445,
    stock: 4, isNew: false, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80'],
    specs: { VRAM: '24GB GDDR6X', Bus: '384-bit', CUDA: '16384 cores', TDP: '450W' },
    desc: 'The most powerful gaming GPU ever made. RTX 4090 smashes 4K gaming, AI rendering, and professional workflows.'
  },
  {
    id: 16, category: 'components', brand: 'AMD',
    name: 'AMD Ryzen 9 7950X3D Processor',
    price: 699, oldPrice: 799, rating: 4.8, reviews: 334,
    stock: 15, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1600348712270-9e1e4c93c0e7?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1600348712270-9e1e4c93c0e7?w=600&q=80'],
    specs: { Cores: '16 / 32 threads', Cache: '128MB 3D V-Cache', TDP: '120W', Socket: 'AM5' },
    desc: 'The world\'s best gaming processor. AMD 3D V-Cache technology delivers massive gaming performance boosts over traditional CPUs.'
  },
  {
    id: 17, category: 'components', brand: 'Samsung',
    name: 'Samsung 990 Pro 2TB NVMe SSD',
    price: 179, oldPrice: 229, rating: 4.7, reviews: 1123,
    stock: 45, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1624969862644-791f3dc98927?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1624969862644-791f3dc98927?w=600&q=80'],
    specs: { Capacity: '2TB', Read: '7,450 MB/s', Write: '6,900 MB/s', Form: 'M.2 2280 PCIe 4.0' },
    desc: 'Blazing-fast NVMe SSD with sequential read speeds up to 7,450MB/s. Perfect for PS5, gaming PCs, and professional workstations.'
  },
  {
    id: 18, category: 'components', brand: 'Corsair',
    name: 'Corsair Vengeance DDR5 64GB (2x32GB) 6400MHz',
    price: 249, oldPrice: 299, rating: 4.6, reviews: 567,
    stock: 30, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1562976540-1502c2145046?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1562976540-1502c2145046?w=600&q=80'],
    specs: { Capacity: '64GB', Speed: 'DDR5-6400MHz', Latency: 'CL32', Voltage: '1.4V' },
    desc: 'High-performance DDR5 RAM for Intel 13th/14th gen and AMD Ryzen 7000 series. XMP 3.0 ready, with sleek black aluminum heatspreader.'
  },
  // NETWORKING
  {
    id: 19, category: 'networking', brand: 'ASUS',
    name: 'ASUS ROG Rapture GT-BE98 Wi-Fi 7 Router',
    price: 699, oldPrice: 799, rating: 4.8, reviews: 189,
    stock: 8, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
    specs: { Standard: 'Wi-Fi 7 (802.11be)', Speed: '19Gbps', Ports: '4× 10G LAN', Coverage: '300m²' },
    desc: 'The world\'s first Wi-Fi 7 gaming router. Ultra-low latency, multi-link operation, and quad-band technology for every device.'
  },
  // ACCESSORIES
  {
    id: 20, category: 'accessories', brand: 'Apple',
    name: 'Apple AirPods Pro (2nd Gen) USB-C',
    price: 249, oldPrice: null, rating: 4.8, reviews: 4521,
    stock: 100, isNew: false, isHot: true,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=600&q=80'],
    specs: { ANC: 'Adaptive Transparency', Chip: 'H2', Battery: '30hrs total', Case: 'USB-C + MagSafe' },
    desc: 'Next-level audio. AirPods Pro with the H2 chip delivers double the noise cancellation, adaptive audio, and personalized spatial audio.'
  },
  {
    id: 21, category: 'accessories', brand: 'Belkin',
    name: 'Belkin 15-in-1 Thunderbolt 4 Dock Pro',
    price: 329, oldPrice: 399, rating: 4.6, reviews: 234,
    stock: 18, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=80'],
    specs: { Ports: '15 total', 'Thunderbolt': '4 (40Gbps)', Power: '96W PD', Displays: 'Dual 4K' },
    desc: 'One cable. Every connection. 15 ports including Thunderbolt 4, USB-A, SD card, ethernet, and dual 4K display support.'
  },
  {
    id: 22, category: 'accessories', brand: 'Samsung',
    name: 'Samsung T9 2TB Portable SSD',
    price: 169, oldPrice: 199, rating: 4.7, reviews: 789,
    stock: 35, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1624969862644-791f3dc98927?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1624969862644-791f3dc98927?w=600&q=80'],
    specs: { Capacity: '2TB', Speed: '2,000MB/s', Interface: 'USB 3.2 Gen 2×2', Rating: 'IP55' },
    desc: 'Ultra-fast portable SSD with USB 3.2 Gen 2×2 for 2,000MB/s speeds. Rugged IP55-rated design for on-the-go creators.'
  },
  {
    id: 23, category: 'laptops', brand: 'MSI',
    name: 'MSI Stealth 16 Mercedes-AMG Motorsport',
    price: 2999, oldPrice: 3499, rating: 4.5, reviews: 67,
    stock: 2, isNew: true, isHot: false,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80'],
    specs: { CPU: 'Core i9-13980HX', GPU: 'RTX 4080', Display: '16" QHD+ 240Hz', RAM: '64GB DDR5' },
    desc: 'Limited edition gaming laptop in collaboration with Mercedes-AMG. A collector\'s piece with uncompromising performance.'
  },
  {
    id: 24, category: 'components', brand: 'Corsair',
    name: 'Corsair RM1000x Shift 1000W 80+ Gold PSU',
    price: 199, oldPrice: 239, rating: 4.8, reviews: 445,
    stock: 20, isNew: false, isHot: false,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80',
    imgs: ['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80'],
    specs: { Power: '1000W', Efficiency: '80+ Gold', Modular: 'Fully Modular', Warranty: '10 Years' },
    desc: 'Whisper-quiet operation with zero RPM fan mode. Side-mounted connectors for easier cable management in modern builds.'
  }
];

// Flash deal products (subset with extra discount)
const FLASH_DEALS = [2, 9, 13, 17, 15, 12].map(id => {
  const p = PRODUCTS.find(x => x.id === id);
  return { ...p, flashPrice: Math.round(p.price * 0.75) };
});

window.PRODUCTS = PRODUCTS;
window.FLASH_DEALS = FLASH_DEALS;