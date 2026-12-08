export const products = [
  {
    id: '1',
    name: 'MacBook Pro 16"',
    category: 'Laptop',
    brand: 'Apple',
    price: '$2,499',
    rating: 4.9,
    description: 'High-performance laptop engineered for developers, designers, and creators with extreme battery life and stunning Liquid Retina XDR display.',
    specs: ['Apple M3 Max chip', '36GB Unified Memory', '1TB NVMe SSD', '16.2" Liquid Retina XDR', 'Up to 22h Battery'],
    reviews: [
      { id: 101, author: 'David K.', rating: 5, comment: 'Best developer laptop ever made. Compiles large codebases instantly.' },
      { id: 102, author: 'Rachel M.', rating: 5, comment: 'The display and speaker quality are unmatched in the industry.' },
      { id: 103, author: 'Carlos S.', rating: 4.5, comment: 'Heavy, but the performance and battery life make it completely worth it.' }
    ]
  },
  {
    id: '2',
    name: 'iPhone 16 Pro',
    category: 'Mobile',
    brand: 'Apple',
    price: '$999',
    rating: 4.8,
    description: 'Next-generation flagship smartphone built with grade 5 titanium, 48MP fusion camera system, and ultra-fast A18 Pro processing power.',
    specs: ['A18 Pro Bionic chip', '6.3" Super Retina XDR OLED', '48MP Pro Camera System', 'USB-C Thunderbolt', '5G Ultra Wideband'],
    reviews: [
      { id: 201, author: 'Sophia L.', rating: 5, comment: 'Camera control button is fantastic and low-light photos are incredible.' },
      { id: 202, author: 'Amit P.', rating: 4.5, comment: 'Battery lasts all day easily. The titanium finish feels premium.' }
    ]
  },
  {
    id: '3',
    name: 'Dell XPS 15',
    category: 'Laptop',
    brand: 'Dell',
    price: '$1,899',
    rating: 4.7,
    description: 'Precision-crafted Windows workstation with an infinity-edge OLED display and dedicated NVIDIA GeForce RTX graphics.',
    specs: ['Intel Core i9-13900H', '32GB DDR5 RAM', '1TB PCIe SSD', 'NVIDIA GeForce RTX 4060', '15.6" 3.5K OLED Touch'],
    reviews: [
      { id: 301, author: 'Marcus B.', rating: 4.5, comment: 'The OLED panel is breathtaking for 3D modeling and video editing.' },
      { id: 302, author: 'Sarah W.', rating: 4.5, comment: 'Runs a bit warm under heavy gaming, but stellar build quality.' }
    ]
  },
  {
    id: '4',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Mobile',
    brand: 'Samsung',
    price: '$1,199',
    rating: 4.8,
    description: 'Titanium-shielded Android smartphone featuring Galaxy AI, built-in S-Pen, quad telephoto zoom, and unmatched multitasking capabilities.',
    specs: ['Snapdragon 8 Gen 3', '12GB LPDDR5X RAM', '200MP Quad Camera System', '6.8" Dynamic AMOLED 2X', 'Built-in S-Pen'],
    reviews: [
      { id: 401, author: 'Kevin H.', rating: 5, comment: 'Galaxy AI circle-to-search and live translate are genuinely useful daily tools.' },
      { id: 402, author: 'Jessica T.', rating: 4.5, comment: 'The anti-reflective flat screen is the best display on any phone today.' }
    ]
  },
  {
    id: '5',
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    brand: 'Sony',
    price: '$399',
    rating: 4.9,
    description: 'Industry-leading noise-canceling wireless headphones with dual processors and auto-optimizing sound for pure acoustic immersion.',
    specs: ['Integrated Processor V1', 'Auto NC Optimizer', '30-Hour Battery Life', 'Multipoint Bluetooth 5.2', 'Hi-Res Audio Wireless'],
    reviews: [
      { id: 501, author: 'Brian F.', rating: 5, comment: 'Blocks out airplane and coffee shop noise completely. Super lightweight.' },
      { id: 502, author: 'Chloe N.', rating: 5, comment: 'Microphone clarity on Zoom calls is leagues ahead of the XM4.' }
    ]
  }
]
