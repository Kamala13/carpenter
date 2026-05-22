export interface Product {
  id: string;
  shopId: string;
  title: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
}

export interface Carpenter {
  id: string;
  name: string;
  role: string;
  skills: string[];
  experience: string;
  rating: number;
  bio: string;
  avatar: string;
  location: string;
  phone: string;
}

export interface CartItem extends Product {
  quantity: number;
}
