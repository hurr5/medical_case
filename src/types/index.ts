export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  imageId: string;
  category: string;
  manufacturer: string;
  form: string;
  ingredients: string[];
  indications: string[];
  rating: number;
  tags: string[];
  analogs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}
