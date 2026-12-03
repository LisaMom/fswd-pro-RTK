export interface ComputerSpec {
  processor: string;
  ram: string;
  storage: string;
  gpu: string;
  os: string;
  screenSize: string;
  battery: string;
}

export interface ProductColor {
  color: string;
  images: string[];
}

export interface ProductCategory {
  uuid: string;
  name: string;
  description: string;
  media: string | null;
}

export interface ProductSupplierAddress {
  uuid: string;
  addressLine1: string;
  addressLine2: string;
  road: string;
  linkAddress: string;
}

export interface ProductSupplier {
  uuid: string;
  name: string;
  email: string;
  phone: string;
  address: ProductSupplierAddress | null;
}

export interface ProductBrand {
  uuid: string;
  name: string;
  description: string;
  brandLogo: string | null;
}

export interface Product {
  uuid: string;
  name: string;
  description: string;
  computerSpec: ComputerSpec | null;
  stockQuantity: number;
  priceOut: number;
  discount: number;
  color: ProductColor[];
  thumbnail: string | null;
  images: string[];
  filteredImage: string | null;
  warranty: string | null;
  availability: boolean;
  category: ProductCategory | null;
  supplier: ProductSupplier | null;
  brand: ProductBrand | null;
}

export interface SortMeta {
  sorted: boolean;
  unsorted: boolean;
  empty: boolean;
}

export interface PageableMeta {
  pageNumber: number;
  pageSize: number;
  sort: SortMeta;
  offset: number;
  unpaged: boolean;
  paged: boolean;
}

export interface ProductsResponse {
  content: Product[];
  pageable: PageableMeta;
  totalPages: number;
  totalElements: number;
  last: boolean;
  numberOfElements: number;
  first: boolean;
  size: number;
  number: number;
  sort: SortMeta;
  empty: boolean;
}

export interface GetAllProductsParams {
  page?: number;
  size?: number;
}
