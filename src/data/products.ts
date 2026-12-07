

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  label?: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 12500,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    label: "Best Seller",
    description: "Comfortable wireless headphones with quality sound.",
  },
  {
    id: 2,
    name: "Classic Wristwatch",
    category: "Accessories",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "A minimalist wristwatch for everyday use.",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    category: "Fashion",
    price: 14500,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    label: "Popular",
    description: "Stylish sneakers designed for everyday comfort.",
  },
  {
    id: 4,
    name: "Minimal Backpack",
    category: "Accessories",
    price: 6500,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "A practical backpack with a clean modern design.",
  },
  {
    id: 5,
    name: "Smartphone",
    category: "Electronics",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    label: "New",
    description: "A modern smartphone for everyday productivity.",
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Fashion",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Classic sunglasses with a contemporary design.",
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 9500,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Portable speaker with rich and clear audio.",
  },
  {
    id: 8,
    name: "Leather Wallet",
    category: "Accessories",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    description: "A compact wallet for carrying everyday essentials.",
  },
];
