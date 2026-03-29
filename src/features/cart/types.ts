export interface CartItem {
  cartItemId: string;
  courseId: string;
  title: string;
  slug: string;
  originalPrice: number;
  price: number;
  thumbnailUrl: string;
  teacherName: string;
}

export interface CartResponse {
  success: boolean;
  message?: string;
  data: {
    items: CartItem[];
    totalItems: number;
    totalOriginalPrice: number;
    totalPrice: number;
    savings: number;
  };
}

export interface CartCheckoutResponse {
  success: boolean;
  message: string;
  data: {
    paymentUrl: string;
    transactionId: string;
    amount: number;
    currency: string;
  };
}
