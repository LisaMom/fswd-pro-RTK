
export interface cartInfer  {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string
}

export const mockCartItems: cartInfer[] = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    price: 129.99,
    description: "Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery life.",
    category: "electronics",
    image: "https://m.media-amazon.com/images/I/51NuwUlApRL.jpg",
  },
  {
    id: 2,
    title: "Classic Cotton T-Shirt",
    price: 19.5,
    description: "Soft, breathable crew-neck t-shirt made from 100% organic cotton.",
    category: "men's clothing",
    image: "https://www.careofcarl.com/bilder/artiklar/zoom/30490511r_1.jpg?m=1769602163",
  },
  {
    id: 3,
    title: "Stainless Steel Water Bottle",
    price: 24.0,
    description: "Double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12.",
    category: "home & kitchen",
    image: "https://annamsshop.com/cdn/shop/files/premium-water-bottle-stainless-steel-2.png?v=1793456611&width=1445",
  },
  {
    id: 4,
    title: "Women's Running Sneakers",
    price: 74.95,
    description: "Lightweight, cushioned running shoes with breathable mesh upper and durable grip sole.",
    category: "women's clothing",
    image: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/product-images/4a3851d6-ccdd-472e-b922-356329076766/e0474a85-58bc-428c-9888-89c575f05d17.jpg?crop=0.919xw:0.919xh;0.048xw,0.018xh&resize=980:*",
  },
  {
    id: 5,
    title: "Mechanical Gaming Keyboard",
    price: 89.0,
    description: "RGB backlit mechanical keyboard with hot-swappable switches and aluminum frame.",
    category: "electronics",
    image: "https://rkgamingstore.com/cdn/shop/files/RK87WirelessTKLMechanicalKeyboard_4.png?v=1748594547&width=1946",
  },
  {
    id: 6,
    title: "Silver Pendant Necklace",
    price: 59.99,
    description: "Elegant sterling silver necklace with a minimalist geometric pendant.",
    category: "jewelery",
    image: "https://cdn.eternz.com/thumbnails/products/image_3_5d68f157_thumbnail_1024.jpg",
  },
  {
    id: 7,
    title: "Ceramic Pour-Over Coffee Set",
    price: 42.75,
    description: "Handcrafted ceramic dripper and server set for brewing smooth, flavorful coffee.",
    category: "home & kitchen",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCoapzlRy-tSYTtro8pzwA_IhTapYsPeRp7ydo53CTNA8wT3mSVb1-1B5p&s=10",
  },
  {
    id: 8,
    title: "Canvas Backpack",
    price: 54.0,
    description: "Durable waxed-canvas backpack with padded laptop sleeve and multiple pockets.",
    category: "accessories",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcmE6qZY3de-6OhEPh4DtEFOWBxkoIST5lkH2BzKLC70ckWJckC1h9omo&s=10",
  },
];
