export interface Product {
  id: string;
  name: string;
  category: 'dolls' | 'paintings' | 'brass' | 'temple' | 'handloom';
  price: number;
  rating: number;
  description: string;
  image: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  colorFinish?: string;
}

export interface Session {
  id: string;
  date: string;
  month: string;
  time: string;
  location: string;
  title: string;
  description: string;
  instructorName: string;
  instructorExp: string;
  instructorImage: string;
  price: number;
  spotsLeft?: number;
  tags: string[];
}

export interface CustomBooking {
  fullName: string;
  phoneNumber: string;
  email: string;
  dollType: string;
  size: string;
  quantity: number;
  colorFinish: string;
  designInstructions: string;
  occasion: string;
  deliveryDate: string;
  address: string;
  paymentMethod: 'razorpay' | 'upi' | 'cod';
}

export interface FAQ {
  question: string;
  answer: string;
}
