export type CategoryId = "clinica" | "scuola" | "lavoro" | "formazione";

export type ProductFormat =
  | "Cartaceo"
  | "Digitale"
  | "Corso online"
  | "In presenza";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

interface ProductBase {
  id: string;
  name: string;
  author: string;
  category: CategoryId;
  format: ProductFormat;
  description: string;
  priceOriginal: number;
  priceDiscount: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface TestProduct extends ProductBase {
  kind: "test";
  ageRange: string;
}

export interface CourseProduct extends ProductBase {
  kind: "corso";
  startDate: string;
  duration: string;
}

export type Product = TestProduct | CourseProduct;
