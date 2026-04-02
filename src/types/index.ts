export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  itemCount: number;
  color: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  rating: number;
  avatar: string;
}

export interface CartItem extends Product {
  quantity: number;
}
