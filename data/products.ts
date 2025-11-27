
import { Product, Shape, VariationOption } from '../types';

// Helper to determine shape cost
// Round, Rectangle, Square -> +400
// Others -> +1000
export const getShapeCost = (shape: Shape) => {
  if ([Shape.RECTANGLE, Shape.SQUARE, Shape.ROUND].includes(shape)) {
    return 400;
  }
  return 1000;
};

export const products: Product[] = [
  // 1. 3D & 2D Crystal (Updated with Variants)
  {
    id: '1001',
    code: '1001',
    name: '3D Crystal Portrait',
    category: '3D & 2D Crystal',
    pdfPrice: 700,
    shape: Shape.RECTANGLE,
    size: 'Varies',
    image: 'https://picsum.photos/400/400?random=1001',
    description: 'High-quality 3D laser engraved crystal. Perfect for single portraits. Choose your size below.',
    allowsExtraHeads: true,
    stock: 50,
    sku: 'CRY-1001',
    status: 'Active',
    variations: [
        {
            id: 'size-var',
            name: 'Size',
            options: [
                { id: 's', label: 'Small', description: '5x5x5 cm', priceAdjustment: 0 },
                { id: 'm', label: 'Medium', description: '6x6x10 cm', priceAdjustment: 800 },
                { id: 'l', label: 'Large', description: '7x7x7 cm', priceAdjustment: 1950 }
            ]
        }
    ]
  },
  // 2. Color 3D Crystals
  {
    id: '1033',
    code: '1033',
    name: 'Color 3D Printing with Base',
    category: 'Color 3D Crystals',
    pdfPrice: 2000,
    shape: Shape.RECTANGLE,
    size: '9x14.5 cm',
    image: 'https://picsum.photos/400/400?random=1033',
    description: 'Vibrant full-color 3D printed crystal photo block with base.',
    stock: 30,
    sku: 'COL-1033',
    status: 'Active'
  },
  // 5. Wood Engraving (Updated with Shape Variants)
  {
    id: '1074',
    code: '1074',
    name: 'Wood Engraving Gift',
    category: 'Wood Engraving',
    pdfPrice: 1000,
    shape: Shape.OTHER, // Base shape
    size: 'Varies',
    image: 'https://picsum.photos/400/400?random=1074',
    description: 'Beautifully engraved wooden table top gift. Select your preferred shape.',
    stock: 100,
    sku: 'WD-1074',
    status: 'Active',
    variations: [
        {
            id: 'shape-var',
            name: 'Shape',
            options: [
                { id: 'heart', label: 'Small Heart', description: '7x6 in', priceAdjustment: 0, image: 'https://picsum.photos/400/400?random=1074' },
                { id: 'bigheart', label: 'Big Heart', description: '10x8 in', priceAdjustment: 550, image: 'https://picsum.photos/400/400?random=1075' },
                { id: 'guitar', label: 'Guitar Shape', description: '16x7 in', priceAdjustment: 800, image: 'https://picsum.photos/400/400?random=1083' }
            ]
        }
    ]
  },
  // ... (Keeping other representative products for brevity, the logic applies to all)
  // 6. Wallets
  {
    id: '1122',
    code: '1122',
    name: 'Mens Personalized Wallet',
    category: 'Wallets',
    pdfPrice: 550,
    shape: Shape.RECTANGLE,
    size: 'Standard',
    image: 'https://picsum.photos/400/400?random=1122',
    description: 'Synthetic leather wallet with customized name and charm.',
    stock: 200,
    sku: 'WAL-1122',
    status: 'Active',
    variations: [
        {
            id: 'color',
            name: 'Color',
            options: [
                { id: 'tan', label: 'Tan', priceAdjustment: 0 },
                { id: 'brown', label: 'Dark Brown', priceAdjustment: 0 },
                { id: 'black', label: 'Black', priceAdjustment: 0 }
            ]
        }
    ]
  },
  // 18. T-Shirts
  {
    id: '1335',
    code: '1335',
    name: 'Personalized Round Neck T-Shirt',
    category: 'T-Shirts',
    pdfPrice: 800,
    shape: Shape.OTHER,
    size: 'Select Size',
    image: 'https://picsum.photos/400/400?random=1335',
    description: 'Cotton t-shirt with custom photo or text print.',
    stock: 100,
    sku: 'TSH-1335',
    status: 'Active',
    variations: [
        {
            id: 'size',
            name: 'Size',
            options: [
                { id: 's', label: 'Small', priceAdjustment: 0 },
                { id: 'm', label: 'Medium', priceAdjustment: 0 },
                { id: 'l', label: 'Large', priceAdjustment: 0 },
                { id: 'xl', label: 'XL', priceAdjustment: 50 },
                { id: 'xxl', label: 'XXL', priceAdjustment: 100 }
            ]
        }
    ]
  },
  // 3. 2D Crystal Glass Lighting Gifts
  {
    id: '1053',
    code: '1053',
    name: 'Apple Shape Crystal Light',
    category: '2D Crystal Lighting',
    pdfPrice: 2200,
    shape: Shape.OTHER,
    size: '5x6.5 in',
    image: 'https://picsum.photos/400/400?random=1053',
    description: 'Illuminated 2D crystal in a stylish apple shape with base.',
    stock: 25,
    sku: 'LGT-1053',
    status: 'Active'
  },
  // 4. Glass Crystal Engraving Frame
  {
    id: '1071',
    code: '1071',
    name: 'Glass Crystal Engraving Frame',
    category: 'Glass Frame',
    pdfPrice: 3600,
    shape: Shape.RECTANGLE,
    size: '13x9.7 in',
    image: 'https://picsum.photos/400/400?random=1071',
    description: 'Large glass crystal engraving frame with lighting option.',
    stock: 15,
    sku: 'FRM-1071',
    status: 'Active'
  },
  // 7. Wall Clocks
  {
    id: '1135',
    code: '1135',
    name: 'Acrylic Photo Wall Clock',
    category: 'Wall Clocks',
    pdfPrice: 1100,
    shape: Shape.ROUND,
    size: '12 in',
    image: 'https://picsum.photos/400/400?random=1135',
    description: 'Customized acrylic wall clock with your photo.',
    stock: 40,
    sku: 'CLK-1135',
    status: 'Active'
  },
  // 8. Acrylic Cut Out
  {
    id: '1153',
    code: '1153',
    name: 'Acrylic Photo Cutout',
    category: 'Acrylic Cut Out',
    pdfPrice: 1300,
    shape: Shape.OTHER,
    size: '12x8 in',
    image: 'https://picsum.photos/400/400?random=1153',
    description: 'Full body photo cutout stand made of high quality acrylic.',
    stock: 60,
    sku: 'CUT-1153',
    status: 'Active'
  },
  // 9. Acrylic Photo Frames
  {
    id: '1157',
    code: '1157',
    name: 'Frameless Acrylic Print',
    category: 'Acrylic Frames',
    pdfPrice: 400,
    shape: Shape.RECTANGLE,
    size: '6x4 in',
    image: 'https://picsum.photos/400/400?random=1157',
    description: 'Glossy frameless acrylic print with stud mount.',
    stock: 150,
    sku: 'ACR-1157',
    status: 'Active'
  },
  // 10. Neon Light Gifts
  {
    id: '1172',
    code: '1172',
    name: 'Neon Light Heart Table Top',
    category: 'Neon Gifts',
    pdfPrice: 1500,
    shape: Shape.HEART,
    size: '8 in height',
    image: 'https://picsum.photos/400/400?random=1172',
    description: 'Neon LED glow lamp with photo insert.',
    stock: 20,
    sku: 'NEO-1172',
    status: 'Active'
  },
  // 11. Acrylic Lamp Gifts Engraving & Color
  {
    id: '1200',
    code: '1200',
    name: 'Acrylic Love Lamp',
    category: 'Acrylic Lamp',
    pdfPrice: 1200,
    shape: Shape.HEART,
    size: '8 in height',
    image: 'https://picsum.photos/400/400?random=1200',
    description: 'Engraved acrylic lamp with warm light base.',
    stock: 45,
    sku: 'LMP-1200',
    status: 'Active'
  },
  // 12. Caricature
  {
    id: '1219',
    code: '1219',
    name: 'Couple Bike Caricature',
    category: 'Caricature',
    pdfPrice: 700,
    shape: Shape.OTHER,
    size: '6.7x7.6 in',
    image: 'https://picsum.photos/400/400?random=1219',
    description: 'Fun caricature cutout stand for couples on a bike.',
    stock: 60,
    sku: 'CAR-1219',
    status: 'Active'
  },
  // 13. Moon Lamp
  {
    id: '1262',
    code: '1262',
    name: 'Photo Moon Lamp (Rechargeable)',
    category: 'Moon Lamp',
    pdfPrice: 1750,
    shape: Shape.ROUND,
    size: '15x15 cm',
    image: 'https://picsum.photos/400/400?random=1262',
    description: '3D printed moon lamp with your photo texture. Touch control.',
    stock: 35,
    sku: 'MUN-1262',
    status: 'Active'
  },
  // 14. Fridge Magnet
  {
    id: '1264',
    code: '1264',
    name: 'Acrylic Fridge Magnet',
    category: 'Fridge Magnet',
    pdfPrice: 350,
    shape: Shape.ROUND,
    size: '3.5x3.5 in',
    image: 'https://picsum.photos/400/400?random=1264',
    description: 'Glossy acrylic photo magnet for your fridge.',
    stock: 300,
    sku: 'MAG-1264',
    status: 'Active'
  },
  // 15. Plug Night Lamp
  {
    id: '1275',
    code: '1275',
    name: 'Plug Night Lamp (Engraving)',
    category: 'Night Lamp',
    pdfPrice: 600,
    shape: Shape.RECTANGLE,
    size: '10x10 cm',
    image: 'https://picsum.photos/400/400?random=1275',
    description: 'Direct plug-in night lamp with engraved photo.',
    stock: 80,
    sku: 'PLG-1275',
    status: 'Active'
  },
  // 16. Pillows
  {
    id: '1289',
    code: '1289',
    name: 'Emoji Fur Pillow',
    category: 'Pillows',
    pdfPrice: 680,
    shape: Shape.ROUND,
    size: '15x15 in',
    image: 'https://picsum.photos/400/400?random=1289',
    description: 'Soft fur pillow with emoji design and photo print.',
    stock: 45,
    sku: 'PIL-1289',
    status: 'Active'
  },
  // 17. Mugs
  {
    id: '1312',
    code: '1312',
    name: 'Full Color Mug',
    category: 'Mugs',
    pdfPrice: 500,
    shape: Shape.ROUND,
    size: '350 ml',
    image: 'https://picsum.photos/400/400?random=1312',
    description: 'Ceramic mug with edge-to-edge color printing.',
    stock: 500,
    sku: 'MUG-1312',
    status: 'Active'
  },
  // 19. MDF Table Frames
  {
    id: '1340',
    code: '1340',
    name: 'MDF Photo Table Stand',
    category: 'MDF Frames',
    pdfPrice: 600,
    shape: Shape.RECTANGLE,
    size: '8x6 in',
    image: 'https://picsum.photos/400/400?random=1340',
    description: 'Wooden MDF frame stand with photo collage.',
    stock: 70,
    sku: 'MDF-1340',
    status: 'Active'
  },
  // 20. MDF Wall Frames
  {
    id: '1377',
    code: '1377',
    name: 'MDF Wall Collage Frame',
    category: 'MDF Frames',
    pdfPrice: 1400,
    shape: Shape.ROUND,
    size: '14 in',
    image: 'https://picsum.photos/400/400?random=1377',
    description: 'Large wall hanging MDF frame with multiple photo slots.',
    stock: 40,
    sku: 'MDF-1377',
    status: 'Active'
  },
  // 21. MDF Shadow Wall Frame
  {
    id: '1406',
    code: '1406',
    name: 'Shadow Name Wall Frame',
    category: 'Shadow Frame',
    pdfPrice: 1300,
    shape: Shape.HEART,
    size: '12 in',
    image: 'https://picsum.photos/400/400?random=1406',
    description: 'Wall frame with backlit shadow effect for names.',
    stock: 30,
    sku: 'SHD-1406',
    status: 'Active'
  },
  // 22. Car Idol
  {
    id: '1412',
    code: '1412',
    name: '3D Crystal Car Idol',
    category: 'Car Idol',
    pdfPrice: 1900,
    shape: Shape.RECTANGLE,
    size: 'Standard',
    image: 'https://picsum.photos/400/400?random=1412',
    description: 'Divine 3D crystal idol for car dashboard with light.',
    stock: 50,
    sku: 'IDL-1412',
    status: 'Active'
  },
  // 23. Pen Gift
  {
    id: '1436',
    code: '1436',
    name: 'Metal Ballpoint Pen',
    category: 'Pens',
    pdfPrice: 140,
    shape: Shape.OTHER,
    size: 'Standard',
    image: 'https://picsum.photos/400/400?random=1436',
    description: 'Engraved metal pen, a classic corporate gift.',
    stock: 500,
    sku: 'PEN-1436',
    status: 'Active'
  },
  // 24. Water Bottle
  {
    id: '1441',
    code: '1441',
    name: 'Stainless Steel Water Bottle',
    category: 'Water Bottle',
    pdfPrice: 750,
    shape: Shape.ROUND,
    size: '1000 ml',
    image: 'https://picsum.photos/400/400?random=1441',
    description: 'Custom printed stainless steel bottle.',
    stock: 100,
    sku: 'BOT-1441',
    status: 'Active'
  },
  // 25. Canvas Photo Frames
  {
    id: '1445',
    code: '1445',
    name: 'Canvas Photo Print',
    category: 'Canvas',
    pdfPrice: 1250,
    shape: Shape.RECTANGLE,
    size: '12x8 in',
    image: 'https://picsum.photos/400/400?random=1445',
    description: 'High quality canvas print with box frame.',
    stock: 60,
    sku: 'CNV-1445',
    status: 'Active'
  },
  // 26. Lighting Wall Photo Frames
  {
    id: '1460',
    code: '1460',
    name: 'MDF Lighting Wall Frame',
    category: 'Lighting Frame',
    pdfPrice: 900,
    shape: Shape.RECTANGLE,
    size: 'A4',
    image: 'https://picsum.photos/400/400?random=1460',
    description: 'Backlit MDF frame for wall mounting.',
    stock: 40,
    sku: 'LFR-1460',
    status: 'Active'
  },
  // 27. Key Chains
  {
    id: '1492',
    code: '1492',
    name: '2D Crystal Keychain',
    category: 'Key Chains',
    pdfPrice: 400,
    shape: Shape.RECTANGLE,
    size: '3x3 cm',
    image: 'https://picsum.photos/400/400?random=1492',
    description: 'Crystal block keychain with laser engraving.',
    stock: 300,
    sku: 'KEY-1492',
    status: 'Active'
  },
  // 28. Acrylic Light Box
  {
    id: '1524',
    code: '1524',
    name: 'Acrylic Rotating Light Box',
    category: 'Light Box',
    pdfPrice: 880,
    shape: Shape.SQUARE,
    size: '3x3 in',
    image: 'https://picsum.photos/400/400?random=1524',
    description: 'Rotating cubic light box with 4 images.',
    stock: 25,
    sku: 'BOX-1524',
    status: 'Active'
  },
  // 29. Cake Topper
  {
    id: '1531',
    code: '1531',
    name: 'Custom Cake Topper',
    category: 'Cake Topper',
    pdfPrice: 600,
    shape: Shape.OTHER,
    size: 'Standard',
    image: 'https://picsum.photos/400/400?random=1531',
    description: 'Acrylic cut out topper for birthday cakes.',
    stock: 100,
    sku: 'TOP-1531',
    status: 'Active'
  },
  // 30. Table Top Calendar
  {
    id: '1537',
    code: '1537',
    name: 'Photo Table Calendar',
    category: 'Calendar',
    pdfPrice: 860,
    shape: Shape.RECTANGLE,
    size: '6x8 in',
    image: 'https://picsum.photos/400/400?random=1537',
    description: '12-sheet personalized monthly calendar.',
    stock: 50,
    sku: 'CAL-1537',
    status: 'Active'
  },
  // 31. Crystal and Glass Trophy
  {
    id: '1538',
    code: '1538',
    name: 'Glass Trophy Award',
    category: 'Trophies',
    pdfPrice: 1600,
    shape: Shape.OTHER,
    size: '7.5 in',
    image: 'https://picsum.photos/400/400?random=1538',
    description: 'Elegant glass trophy for corporate events.',
    stock: 30,
    sku: 'TRP-1538',
    status: 'Active'
  },
  // 32. Acrylic Trophy
  {
    id: '1554',
    code: '1554',
    name: 'Acrylic Star Trophy',
    category: 'Trophies',
    pdfPrice: 1100,
    shape: Shape.OTHER,
    size: '7.5 in',
    image: 'https://picsum.photos/400/400?random=1554',
    description: 'Durable acrylic trophy with star design.',
    stock: 40,
    sku: 'TRP-1554',
    status: 'Active'
  },
  // 33. MDF Trophy
  {
    id: '1571',
    code: '1571',
    name: 'MDF Memento',
    category: 'Trophies',
    pdfPrice: 1000,
    shape: Shape.RECTANGLE,
    size: '7.25x10.5 in',
    image: 'https://picsum.photos/400/400?random=1571',
    description: 'Wooden MDF plaque/memento.',
    stock: 60,
    sku: 'TRP-1571',
    status: 'Active'
  },
  // 34. Mobile Case
  {
    id: '1584',
    code: '1584',
    name: 'Custom Mobile Case',
    category: 'Mobile Case',
    pdfPrice: 300,
    shape: Shape.RECTANGLE,
    size: 'Various Models',
    image: 'https://picsum.photos/400/400?random=1584',
    description: 'Hard plastic mobile cover with photo print.',
    stock: 500,
    sku: 'MOB-1584',
    status: 'Active'
  },
  // 35. 5 God Pooja Room Gift
  {
    id: '1586',
    code: '1586',
    name: '5 God Crystal (Multicolor)',
    category: 'Pooja Gift',
    pdfPrice: 1795,
    shape: Shape.RECTANGLE,
    size: '6.75x3 in',
    image: 'https://picsum.photos/400/400?random=1586',
    description: 'Laser engraved gods in crystal with multicolor light base.',
    stock: 20,
    sku: 'GOD-1586',
    status: 'Active'
  },
  // 36. Resin Art Gift
  {
    id: '1588',
    code: '1588',
    name: 'Resin Heart Frame',
    category: 'Resin Art',
    pdfPrice: 1300,
    shape: Shape.HEART,
    size: '6x6 in',
    image: 'https://picsum.photos/400/400?random=1588',
    description: 'Handmade resin art frame with preserved flowers.',
    stock: 15,
    sku: 'RES-1588',
    status: 'Active'
  },
  // 37. Couple Thump Impression Gift
  {
    id: '1592',
    code: '1592',
    name: 'Thumb Impression Frame',
    category: 'Thumb Impression',
    pdfPrice: 1300,
    shape: Shape.RECTANGLE,
    size: '12x8 in',
    image: 'https://picsum.photos/400/400?random=1592',
    description: 'Frame for couple thumb impressions.',
    stock: 20,
    sku: 'THM-1592',
    status: 'Active'
  },
  // 38. New Wooden Table Top Engraving
  {
    id: '1594',
    code: '1594',
    name: 'Bark Wood Engraving',
    category: 'Wood Engraving',
    pdfPrice: 1200,
    shape: Shape.HEART,
    size: '5x5 in',
    image: 'https://picsum.photos/400/400?random=1594',
    description: 'Natural wood bark slice with laser engraving.',
    stock: 35,
    sku: 'WD-1594',
    status: 'Active'
  },
  // 39. Acrylic Illusion Gods
  {
    id: '1606',
    code: '1606',
    name: 'Acrylic God Illusion Lamp',
    category: 'God Illusion',
    pdfPrice: 1000,
    shape: Shape.OTHER,
    size: '5 in',
    image: 'https://picsum.photos/400/400?random=1606',
    description: 'Line art acrylic lamp of deities.',
    stock: 50,
    sku: 'GOD-1606',
    status: 'Active'
  },
  // 40. Door Glass Engraving (Extra requested "Glass Art Product")
  {
    id: 'glass-engraving',
    code: 'GLS-ART',
    name: 'Custom Door Glass Engraving',
    category: 'Glass Art',
    pdfPrice: 2500, // Estimated base
    shape: Shape.CUSTOM,
    customShapeName: 'Door Panel',
    customShapeCost: 1500,
    size: 'Custom',
    image: 'https://picsum.photos/400/600?random=glass',
    description: 'Laser engraving service for door glass panels. Contact for size.',
    stock: 10,
    sku: 'GLS-DOOR',
    status: 'Active'
  },
  // 41. CNC Jally Work
  {
    id: 'cnc-jally',
    code: 'CNC-001',
    name: 'CNC Jali Work Panel',
    category: 'Interior Decor',
    pdfPrice: 1800,
    shape: Shape.RECTANGLE,
    size: 'sq ft basis',
    image: 'https://picsum.photos/400/400?random=cnc',
    description: 'Intricate CNC cut designs for interiors.',
    stock: 100,
    sku: 'CNC-JALI',
    status: 'Active'
  },
  // 42. Sign Board
  {
    id: 'sign-board',
    code: 'SGN-001',
    name: 'LED Acrylic Sign Board',
    category: 'Sign Board',
    pdfPrice: 3000,
    shape: Shape.RECTANGLE,
    size: 'Custom',
    image: 'https://picsum.photos/400/200?random=sign',
    description: 'Professional LED signage for shops and offices.',
    stock: 50,
    sku: 'SGN-LED',
    status: 'Active'
  },
  // 43. Wooden Door Engraving
  {
    id: 'wood-door',
    code: 'WD-DOOR',
    name: 'Wooden Door Carving',
    category: 'Wood Carving',
    pdfPrice: 5000,
    shape: Shape.RECTANGLE,
    size: 'Door Size',
    image: 'https://picsum.photos/400/600?random=door',
    description: 'Traditional wood carving for main doors.',
    stock: 5,
    sku: 'WD-DOOR-01',
    status: 'Active'
  }
];

export const calculatePrice = (
  product: Product, 
  extraHeads: number = 0,
  selectedVariations: Record<string, VariationOption> = {}
) => {
  // Logic: 
  // 1. Add Shape Cost (400 for Round/Rect/Square, 1000 for others, or Custom Cost)
  // 2. Add Variation Adjustments to the Base PDF Price
  // 3. Add Base PDF Price
  // 4. Multiply by 2
  // 5. Apply 35% Discount
  // 6. Add Extra Heads cost (flat fee after discount)

  let shapeCost = 0;
  
  if (product.shape === Shape.CUSTOM) {
      shapeCost = product.customShapeCost || 0;
  } else {
      shapeCost = getShapeCost(product.shape);
  }
  
  // Calculate total price adjustment from selected variations
  const variationCost = Object.values(selectedVariations).reduce((acc, option) => acc + option.priceAdjustment, 0);
  
  // New Base = PDF Price + Variation Costs
  const adjustedBasePrice = product.pdfPrice + variationCost;

  const baseTotal = adjustedBasePrice + shapeCost;
  
  const doubledPrice = baseTotal * 2;
  
  // Use product specific discount if available, else 35% (0.65 factor)
  const discountPercent = product.discount !== undefined ? product.discount : 35;
  const discountFactor = (100 - discountPercent) / 100;
  
  const discountPrice = doubledPrice * discountFactor;
  
  const headCost = extraHeads * 100;
  
  const finalPrice = Math.round(discountPrice + headCost);

  return {
    original: Math.round(doubledPrice),
    final: finalPrice,
    breakdown: {
      base: product.pdfPrice,
      shape: shapeCost,
      variations: variationCost,
      heads: headCost
    }
  };
};
