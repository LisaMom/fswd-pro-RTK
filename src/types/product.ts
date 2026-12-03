
export interface Product {
  uuid: string;
  name: string;
  description: string;
  stockQuantity: number;
  priceOut: number;
  discount: number;
  thumbnail: string;
  warranty: string;
  availability: boolean;

  category: {
    uuid: string;
    name: string;
    description: string;
  };
}

export interface ProductResponse {
  content: Product[];
  totalPages: number;
  totalElements: number;
  numberOfElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}